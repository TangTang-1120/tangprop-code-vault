#!/usr/bin/env python3
"""把 components.html 的控件样式限定到 .ui-stage 作用域，供模板库复用。"""
import re, sys

SRC = "assets/ui-components.css"
OUT = "assets/ui-scope.css"
SCOPE = ".ui-stage"
KF_PREFIX = "uiKf-"


def split_blocks(css):
    """按顶层 {} 切分，返回 [(prelude, body_or_None)]"""
    out, buf, depth, i = [], "", 0, 0
    while i < len(css):
        ch = css[i]
        if ch == "{":
            depth += 1
            if depth == 1:
                out.append((buf.strip(), True))
                buf = ""
                i += 1
                continue
        elif ch == "}":
            depth -= 1
            if depth == 0:
                out.append((buf, False))
                buf = ""
                i += 1
                continue
        buf += ch
        i += 1
    if buf.strip():
        out.append((buf.strip(), None))
    return out


def prefix_selector(sel):
    sel = sel.strip()
    if not sel:
        return sel
    if sel.startswith(SCOPE):
        return sel
    if sel in (":root", "html", "body"):
        return SCOPE
    if sel.startswith("body "):
        return SCOPE + sel[4:]
    return SCOPE + " " + sel


def prefix_selector_list(prelude):
    parts = re.split(r",(?![^(]*\))", prelude)
    return ",".join(prefix_selector(p) for p in parts if p.strip())


def transform(css, keyframes):
    res = []
    for prelude, has_body in split_blocks(css):
        if prelude is None:
            continue
        if has_body is None:
            res.append(prelude)
            continue
        body = prelude  # 占位，下面用真正的 body 重写
        res.append(None)
        res.pop()
        # split_blocks 结构：(prelude, True) 后跟 (body, False)
        res.append(("BLOCK", body))
    return res


def convert(css, keyframes):
    """逐字符扫描，维护深度；深度 0 的 prelude 若以 @ 开头按 at-rule 处理"""
    out = []
    i, n = 0, len(css)
    while i < n:
        # 读 prelude 直到 { 或 }
        j = i
        while j < n and css[j] not in "{}":
            j += 1
        if j >= n:
            out.append(css[i:])
            break
        prelude = css[i:j]
        if css[j] == "}":
            out.append(prelude + "}")
            i = j + 1
            continue
        # 找到配对的大括号
        depth, k = 0, j
        while k < n:
            if css[k] == "{":
                depth += 1
            elif css[k] == "}":
                depth -= 1
                if depth == 0:
                    break
            k += 1
        body = css[j + 1:k]
        p = prelude.strip()
        if p.startswith("@media") or p.startswith("@supports"):
            out.append(prelude + "{" + convert(body, keyframes) + "}")
        elif p.startswith("@keyframes"):
            name = p.split()[1]
            new = KF_PREFIX + name
            keyframes.append((name, new))
            out.append(prelude.replace(name, new, 1) + "{" + body + "}")
        elif p.startswith("@font-face") or p.startswith("@import") or p.startswith("@charset"):
            out.append(prelude + "{" + body + "}")
        else:
            sels = []
            for s in re.split(r",(?![^(]*\))", p):
                s = s.strip()
                if not s:
                    continue
                sels.append(prefix_selector(s))
            out.append(",".join(sels) + "{" + body + "}")
        i = k + 1
    return "".join(out)


src = open(SRC, encoding="utf-8").read()
raw = src
src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)   # 先去掉注释，避免注释被当成选择器前缀
kf = []
scoped = convert(src, kf)
for old, new in kf:
    scoped = re.sub(r"(animation(?:-name)?\s*:[^;}]*?)\b" + re.escape(old) + r"\b", r"\1" + new, scoped)

header = (
    "/* 自动生成：assets/ui-components.css 的作用域化副本（前缀 .ui-stage）\n"
    "   用途：模板库内嵌 UI 控件预览，避免 components.html 的页面级样式污染模板库。\n"
    "   重新生成：python3 tools/scope-ui-css.py */\n"
    f"/* keyframes 重命名: {kf} */\n\n"
)
open(OUT, "w", encoding="utf-8").write(header + scoped)
print("written", OUT, len(scoped), "chars; keyframes:", kf)

# 同步抽出 an2-* 补充样式，供 components.html（无作用域）单独引用
MARK = "/* ============ 资源导航补充"
EXTRA_OUT = "assets/ui-extra.css"
if MARK in raw:
    extra = raw[raw.index(MARK):]
    extra_head = (
        "/* 自动生成：assets/ui-components.css 中 an2-* 段的副本（不带作用域）\n"
        "   用途：components.html 引用资源导航补充控件的样式。\n"
        "   重新生成：python3 tools/scope-ui-css.py */\n\n"
    )
    open(EXTRA_OUT, "w", encoding="utf-8").write(extra_head + extra)
    print("written", EXTRA_OUT, len(extra), "chars")
