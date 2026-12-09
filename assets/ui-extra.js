/* 资源导航补充包：从 18 家设计系统公开规范提炼的控件，并入 window.UI_COMPONENTS
   依赖：assets/ui-components.js（须先加载）、assets/ui-components.css 中的 .an2-* 样式 */
(function(){
  var EXTRA = [];

  /* ===== A 组：跨系统对照 ===== */
  EXTRA.push({
    id:"cmp-btn",name:"按钮 · 六系统对照",en:"Button · Cross-System",cat:"通用",artboard:"600×260",
    src:"Ant Design 5.x · TDesign 2.x · Arco Design 2.x · Element Plus 2.x · shadcn/ui · Vant 4.x",
    tags:["跨系统","按钮","圆角","尺寸","对齐"],
    desc:"同一颗主按钮在六套设计系统里的实测差异——圆角、高度、字号、主色。做多端一致性或选型评审时，这是最省事的对齐依据。",
    preview:`<div class="an2-xref">
      <div class="an2-xrow"><span class="an2-xsys">Ant Design</span><span><button class="an2-xbtn" style="background:#1677ff;border-radius:6px">主要按钮</button></span><span class="an2-xnum">6 · 32 · 14</span></div>
      <div class="an2-xrow"><span class="an2-xsys">TDesign</span><span><button class="an2-xbtn" style="background:#0052d9;border-radius:6px">主要按钮</button></span><span class="an2-xnum">6 · 32 · 14</span></div>
      <div class="an2-xrow"><span class="an2-xsys">Arco Design</span><span><button class="an2-xbtn" style="background:#165dff;border-radius:2px">主要按钮</button></span><span class="an2-xnum">2 · 32 · 14</span></div>
      <div class="an2-xrow"><span class="an2-xsys">Element Plus</span><span><button class="an2-xbtn" style="background:#409eff;border-radius:4px">主要按钮</button></span><span class="an2-xnum">4 · 32 · 14</span></div>
      <div class="an2-xrow"><span class="an2-xsys">shadcn/ui</span><span><button class="an2-xbtn" style="background:#18181b;border-radius:6px;height:36px;font-size:13px">主要按钮</button></span><span class="an2-xnum">6 · 36 · 13</span></div>
      <div class="an2-xrow"><span class="an2-xsys">Vant</span><span><button class="an2-xbtn" style="background:#1989fa;border-radius:999px;height:44px;padding:0 22px">主要按钮</button></span><span class="an2-xnum">999 · 44 · 14</span></div>
    </div>`,
    specs:[["圆角区间","2px → 999px（圆角差 3 种流派）"],["高度","32 / 36 / 44（桌面 → 移动）"],["主色","#0052d9 → #1677ff"],["字号","13 / 14px"]],
    code:`const systems = [
  { name:'Ant Design',  radius:6,   height:32, color:'#1677ff' },
  { name:'TDesign',     radius:6,   height:32, color:'#0052d9' },
  { name:'Arco Design', radius:2,   height:32, color:'#165dff' },
  { name:'Element Plus',radius:4,   height:32, color:'#409eff' },
  { name:'shadcn/ui',   radius:6,   height:36, color:'#18181b' },
  { name:'Vant',        radius:999, height:44, color:'#1989fa' },
];
export default () => (
  <div style={{display:'grid',gap:1}}>
    {systems.map(s => (
      <button key={s.name} style={{
        height:s.height, background:s.color, color:'#fff',
        borderRadius:s.radius, border:0,
      }}>{s.name}</button>
    ))}
  </div>
);`,
    codeHtml:`/* 六系统按钮 token 对照 */
.btn-ant   { height:32px; border-radius:6px;   background:#1677ff; color:#fff; }
.btn-tdes  { height:32px; border-radius:6px;   background:#0052d9; color:#fff; }
.btn-arco  { height:32px; border-radius:2px;   background:#165dff; color:#fff; }
.btn-eplus { height:32px; border-radius:4px;   background:#409eff; color:#fff; }
.btn-shad  { height:36px; border-radius:6px;   background:#18181b; color:#fff; }
.btn-vant  { height:44px; border-radius:999px; background:#1989fa; color:#fff; }
/* 通用底座：inline-flex / 居中 / 13-14px / 500 字重 / 禁用态统一 40% 透明度 */`
  });

  EXTRA.push({
    id:"cmp-input",name:"输入框 · 五系统对照",en:"Input · Cross-System",cat:"数据录入",artboard:"600×230",
    src:"Ant Design 5.x · Arco Design 2.x · Element Plus 2.x · Semi Design 2.x · USWDS 3.x",
    tags:["跨系统","输入框","边框","高度","聚焦环"],
    desc:"输入框的差异比按钮更细：边框色、圆角、聚焦环强度、内边距。这五项直接决定表单的「手感」，也最容易在自研组件里做歪。",
    preview:`<div class="an2-xref">
      <div class="an2-xrow"><span class="an2-xsys">Ant Design</span><span><input class="an2-xinp" style="border-radius:6px;border-color:#1677ff;box-shadow:0 0 0 2px rgba(22,119,255,.1)" value="聚焦态 · 6px" readonly></span><span class="an2-xnum">#1677ff · 32</span></div>
      <div class="an2-xrow"><span class="an2-xsys">Arco Design</span><span><input class="an2-xinp" style="border-radius:2px;border-color:#165dff" value="聚焦态 · 2px" readonly></span><span class="an2-xnum">#165dff · 32</span></div>
      <div class="an2-xrow"><span class="an2-xsys">Element Plus</span><span><input class="an2-xinp" style="border-radius:4px;border-color:#409eff" value="聚焦态 · 4px" readonly></span><span class="an2-xnum">#409eff · 32</span></div>
      <div class="an2-xrow"><span class="an2-xsys">Semi Design</span><span><input class="an2-xinp" style="border-radius:3px;border-color:#0064fa" value="聚焦态 · 3px" readonly></span><span class="an2-xnum">#0064fa · 32</span></div>
      <div class="an2-xrow"><span class="an2-xsys">USWDS</span><span><input class="an2-xinp" style="border-radius:0;border-color:#005ea2;border-width:2px" value="聚焦态 · 0px" readonly></span><span class="an2-xnum">#005ea2 · 40</span></div>
    </div>`,
    specs:[["圆角","0 / 2 / 3 / 4 / 6px"],["高度","32 / 40px"],["聚焦环","0 0 0 2px · 10% 透明度"],["内边距","左右 10–12px"]],
    code:`const field = (radius, color, extra) => ({
  height:32, padding:'0 11px', fontSize:13, outline:'none',
  borderRadius:radius, border:'1px solid #d9d9d9', background:'#fff',
  ...extra,
});
// 聚焦：border-color 换主色 + box-shadow 0 0 0 2px 主色 10%
const focus = (color) => ({
  borderColor:color,
  boxShadow:\`0 0 0 2px \${color}1a\`,
});`,
    codeHtml:`.inp{height:32px;padding:0 11px;font-size:13px;border:1px solid #d9d9d9;border-radius:6px;background:#fff;outline:none}
.inp:focus{border-color:#1677ff;box-shadow:0 0 0 2px rgba(22,119,255,.1)}
/* 对照：Arco 2px / Element 4px / Semi 3px / USWDS 0px+2px 实线 */`
  });

  /* ===== B 组：补齐缺失控件类型 ===== */
  EXTRA.push({
    id:"transfer",name:"穿梭框",en:"Transfer",cat:"数据录入",artboard:"540×220",
    src:"Ant Design 5.x · Element Plus 2.x",
    tags:["穿梭框","批量选择","权限","双列表"],
    desc:"两栏列表 + 中间搬移按钮，用于批量选择、权限分配、字段映射。左栏勾选后按方向键搬到右栏，支持全选与已选计数。",
    preview:`<div class="an2-transfer">
      <div class="an2-tr-panel">
        <div class="an2-tr-head"><span class="an2-cb on"></span><span>来源 · 2/5</span></div>
        <div class="an2-tr-list">
          <div class="an2-tr-item"><span class="an2-cb on"></span>订单中心</div>
          <div class="an2-tr-item"><span class="an2-cb on"></span>商品管理</div>
          <div class="an2-tr-item"><span class="an2-cb"></span>库存同步</div>
          <div class="an2-tr-item"><span class="an2-cb"></span>财务对账</div>
          <div class="an2-tr-item"><span class="an2-cb"></span>数据报表</div>
        </div>
      </div>
      <div class="an2-tr-mid">
        <button class="an2-tr-btn">›</button>
        <button class="an2-tr-btn off">‹</button>
      </div>
      <div class="an2-tr-panel">
        <div class="an2-tr-head"><span class="an2-cb"></span><span>已选 · 2</span></div>
        <div class="an2-tr-list">
          <div class="an2-tr-item"><span class="an2-cb"></span>客户档案</div>
          <div class="an2-tr-item"><span class="an2-cb"></span>权限设置</div>
          <div class="an2-tr-item dis"><span class="an2-cb"></span>系统日志（只读）</div>
        </div>
      </div>
    </div>`,
    specs:[["面板高度","列表 180–220px 可滚"],["行高","28 / 32px"],["中间按钮","24×24 · 间距 6"],["已选计数","标题右侧 实时"],["禁用项","#f5f5f5 · 文字 40%"]],
    code:`import { Transfer } from 'antd';
const [targetKeys, setTargetKeys] = useState(['c','d']);
export default () => (
  <Transfer
    dataSource={items}
    titles={['来源','已选']}
    showSearch
    targetKeys={targetKeys}
    onChange={setTargetKeys}
    render={i => i.title}
    listStyle={{ width: 220, height: 200 }}
  />
);`,
    codeHtml:`<div class="an2-transfer">
  <div class="an2-tr-panel">
    <div class="an2-tr-head"><span class="an2-cb on"></span>来源 · 2/5</div>
    <div class="an2-tr-list">…</div>
  </div>
  <div class="an2-tr-mid"><button class="an2-tr-btn">›</button></div>
  <div class="an2-tr-panel">…</div>
</div>
<style>
.an2-transfer{display:flex;gap:10px}
.an2-tr-panel{flex:1;border:1px solid #d9d9d9;border-radius:6px;overflow:hidden}
.an2-tr-head{height:34px;background:#fafafa;display:flex;align-items:center;gap:8px;padding:0 10px}
</style>`
  });

  EXTRA.push({
    id:"segmented",name:"分段控制器",en:"Segmented",cat:"导航",artboard:"420×100",
    src:"Ant Design 5.x · TDesign 2.x · shadcn/ui (Tabs)",
    tags:["分段","切换","视图","紧凑"],
    desc:"3–5 个互斥选项的紧凑切换器，替代小尺寸 Tab。滑块式（Ant）与卡片式（TDesign）两种形态，选中项必须与内容区即时联动。",
    preview:`<div style="display:flex;flex-direction:column;gap:14px">
      <div class="an2-seg"><span class="on">日</span><span>周</span><span>月</span><span>年</span></div>
      <div class="an2-seg card"><span>列表</span><span class="on">卡片</span><span>甘特</span></div>
      <div style="font-size:11px;color:#8c8c8c;font-family:var(--mono,ui-monospace,monospace)">上组 · 滑块式（Ant Design）／ 下组 · 卡片式（TDesign）</div>
    </div>`,
    specs:[["选项数","2–5 个（超过改 Tab）"],["高度","26 / 30 / 32px"],["内边距","容器 2px · 项 14px"],["选中态","白底 + 1px 描边假阴影"]],
    code:`import { Segmented } from 'antd';
const [v, setV] = useState('日');
export default () => (
  <Segmented
    value={v}
    onChange={setV}
    options={['日','周','月','年']}
    size="middle"
  />
);`,
    codeHtml:`<div class="an2-seg"><span class="on">日</span><span>周</span><span>月</span><span>年</span></div>
<style>
.an2-seg{display:inline-flex;padding:2px;background:#f5f5f5;border-radius:6px;gap:2px}
.an2-seg>span{height:26px;padding:0 14px;display:inline-flex;align-items:center;
  font-size:12.5px;color:#595959;border-radius:4px}
.an2-seg>span.on{background:#fff;color:#1f1f1f;font-weight:600;
  box-shadow:0 1px 2px rgba(0,0,0,.06),0 0 0 1px rgba(0,0,0,.03)}
</style>`
  });

  EXTRA.push({
    id:"input-status",name:"输入框五态",en:"Input States",cat:"数据录入",artboard:"440×300",
    src:"Ant Design 5.x（status 属性）· Arco Design（validateStatus）",
    tags:["校验","错误","警告","禁用","焦点"],
    desc:"一个输入框必须交代清楚五种状态：默认、聚焦、错误、警告、禁用。缺少警告态是最常见的规范漏洞——用错误色表达「可提交但需确认」会劝退用户。",
    preview:`<div class="an2-fields">
      <div class="an2-field">
        <span class="lb">默认</span>
        <div class="inp">请输入企业名称</div>
        <span class="tip">支持中英文，2–40 字</span>
      </div>
      <div class="an2-field focus">
        <span class="lb">聚焦</span>
        <div class="inp">杭州汤汤设计有限公司</div>
        <span class="tip">正在输入，边框转主色 + 2px 光晕</span>
      </div>
      <div class="an2-field err">
        <span class="lb">错误</span>
        <div class="inp"><span>该名称已被占用</span><span class="an2-ficon" style="color:#ff4d4f">!</span></div>
        <span class="tip">✕ 该企业名称已存在，请更换</span>
      </div>
      <div class="an2-field warn">
        <span class="lb">警告</span>
        <div class="inp"><span>名称含特殊字符</span><span class="an2-ficon" style="color:#faad14">!</span></div>
        <span class="tip">⚠ 可提交，但建议去掉「·」等符号</span>
      </div>
      <div class="an2-field dis">
        <span class="lb">禁用</span>
        <div class="inp">由系统自动生成</div>
        <span class="tip">不可编辑</span>
      </div>
    </div>`,
    specs:[["错误色","#ff4d4f（边框 + 文案同步）"],["警告色","#faad14（仅提醒可提交）"],["成功色","#52c41a"],["聚焦环","0 0 0 2px 主色 10%"],["禁用","#f5f5f5 底 + 40% 文字"]],
    code:`import { Input } from 'antd';
export default () => (
  <>
    <Input placeholder="默认" />
    <Input status="error" defaultValue="名称已被占用" />
    <Input status="warning" defaultValue="名称含特殊字符" />
    <Input disabled defaultValue="由系统生成" />
  </>
);`,
    codeHtml:`<input class="inp">
<input class="inp focus">
<input class="inp err">
<input class="inp warn">
<input class="inp" disabled>
<style>
.inp{height:32px;padding:0 11px;border:1px solid #d9d9d9;border-radius:6px;font-size:13px}
.inp.focus{border-color:#1677ff;box-shadow:0 0 0 2px rgba(22,119,255,.1)}
.inp.err{border-color:#ff4d4f}
.inp.warn{border-color:#faad14}
.inp:disabled{background:#f5f5f5;color:#bfbfbf}
</style>`
  });

  EXTRA.push({
    id:"date-range",name:"日期范围选择",en:"RangePicker",cat:"数据录入",artboard:"460×270",
    src:"Ant Design 5.x · Arco Design 2.x（RangePicker）",
    tags:["日期","范围","筛选","快捷选项"],
    desc:"起止两个日期合并成一个控件，中间用箭头连接。选区内日期用浅色底连成一段，起止点用实色圆角块收口——这是范围选择最关键的视觉语法。",
    preview:`<div class="an2-dr">
      <div class="an2-dr-row">
        <div class="an2-dr-inp"><span>2026-12-01</span><span style="color:#bfbfbf">▾</span></div>
        <span class="an2-dr-sep">→</span>
        <div class="an2-dr-inp act"><span>2026-12-09</span><span style="color:#1677ff">▾</span></div>
        <button class="an2-dr-btn">确定</button>
      </div>
      <div class="an2-dr-cal">
        <span class="dim">24</span><span class="dim">25</span><span class="dim">26</span><span class="dim">27</span><span class="dim">28</span><span class="dim">29</span><span class="dim">30</span>
        <span class="end">1</span><span class="in">2</span><span class="in">3</span><span class="in">4</span><span class="in">5</span><span class="in">6</span><span class="in">7</span>
        <span class="in">8</span><span class="end">9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
        <span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span>
      </div>
    </div>`,
    specs:[["输入框宽度","单侧 ≥ 150px"],["连接符","→ 或 ~ 居中 8px"],["区间底色","主色 8% 透明度"],["起止端点","主色实底 + 3px 圆角"],["快捷项","近 7 天 / 30 天 / 本月"]],
    code:`import { DatePicker } from 'antd';
const { RangePicker } = DatePicker;
export default () => (
  <RangePicker
    value={range}
    onChange={setRange}
    presets={[
      { label:'近 7 天', value:[dayjs().add(-7,'d'), dayjs()] },
      { label:'近 30 天', value:[dayjs().add(-30,'d'), dayjs()] },
    ]}
    format="YYYY-MM-DD"
  />
);`,
    codeHtml:`<div class="an2-dr-row">
  <div class="an2-dr-inp">2026-12-01</div>
  <span>→</span>
  <div class="an2-dr-inp act">2026-12-09</div>
</div>
<style>
.an2-dr-inp{height:32px;border:1px solid #d9d9d9;border-radius:6px;
  display:flex;align-items:center;padding:0 10px;font-size:12.5px}
.an2-dr-inp.act{border-color:#1677ff;box-shadow:0 0 0 2px rgba(22,119,255,.1)}
/* 区间内日期：background #e6f4ff；起止点：#1677ff + color #fff */
</style>`
  });

  EXTRA.push({
    id:"upload-drag",name:"拖拽上传",en:"Upload Dragger",cat:"数据录入",artboard:"460×220",
    src:"Ant Design 5.x（Upload.Dragger）· Element Plus 2.x（el-upload drag）",
    tags:["上传","拖拽","虚线框","进度"],
    desc:"虚线框整块作为投放区，比一个按钮友好得多。要点：虚线框要有 hover 变色、文件进入时整块高亮，上传中用细进度条而不是整块 loading。",
    preview:`<div class="an2-drop">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1677ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0-5 5m5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
      <div class="t">点击或将文件拖到此处<b>上传</b></div>
      <div class="h">支持 PNG / JPG / SVG · 单个 ≤ 10MB · 最多 5 个</div>
      <div class="f"><span style="max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">品牌规范_v3.pdf</span><span class="bar"><i style="width:68%"></i></span><span style="color:#1677ff;font-family:var(--mono,ui-monospace,monospace)">68%</span></div>
    </div>`,
    specs:[["虚线","1px dashed #d9d9d9"],["hover","边框转主色 + 底色 #f0f7ff"],["拖入高亮","整块主色 4% 底"],["圆角","8px · 内边距 22/18"],["进度","3px 细条，不用遮罩"]],
    code:`import { Upload, message } from 'antd';
const { Dragger } = Upload;
export default () => (
  <Dragger
    multiple
    maxCount={5}
    beforeUpload={f => f.size / 1024 / 1024 < 10}
    onChange={({ file }) => {
      if (file.status === 'done') message.success(\`\${file.name} 上传成功\`);
    }}
  >
    <p className="ant-upload-drag-icon"><InboxOutlined /></p>
    <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
    <p className="ant-upload-hint">单个文件 ≤ 10MB，最多 5 个</p>
  </Dragger>
);`,
    codeHtml:`<label class="an2-drop">
  <svg width="30" height="30">…箭头图标…</svg>
  <div>点击或将文件拖到此处<b>上传</b></div>
  <div class="h">支持 PNG / JPG · 单个 ≤ 10MB</div>
  <input type="file" multiple hidden>
</label>
<style>
.an2-drop{border:1px dashed #d9d9d9;border-radius:8px;background:#fafafa;
  padding:22px 18px;display:flex;flex-direction:column;align-items:center;gap:8px}
.an2-drop:hover{border-color:#1677ff;background:#f0f7ff}
</style>`
  });

  EXTRA.push({
    id:"tag-input",name:"标签输入",en:"Tag Input",cat:"数据录入",artboard:"420×130",
    src:"Ant Design 5.x（Select mode=tags）· Semi Design 2.x（TagInput）",
    tags:["标签","输入","回车","去重"],
    desc:"输入即生成标签，回车确认、退格删除末项。容器高度必须随内容自动增长，标签换行后不留孤行——多标签场景最容易崩的就是这里。",
    preview:`<div style="display:flex;flex-direction:column;gap:9px;width:100%;max-width:400px">
      <div class="an2-tagbox">
        <i class="tg">设计<b>×</b></i><i class="tg">前端<b>×</b></i><i class="tg">动效<b>×</b></i>
        <span class="an2-caret"></span><span style="font-size:12.5px;color:#bfbfbf">添加标签…</span>
      </div>
      <div style="font-size:10.5px;color:#8c8c8c;line-height:1.6">回车确认 · 退格删除末项 · 最多 8 个 · 重复自动去重</div>
      <div class="an2-tagbox" style="border-color:#d9d9d9;box-shadow:none">
        <i class="tg">已满 8 个<b>×</b></i><i class="tg">不可再输入<b>×</b></i><i class="tg">禁用态<b>×</b></i>
        <span style="font-size:12.5px;color:#d9d9d9">已达上限</span>
      </div>
    </div>`,
    specs:[["标签高度","22px · 圆角 4"],["标签间距","5px（含换行）"],["最小高度","34px 自动增长"],["删除","× 或退格删末项"],["上限态","容器转默认边框 + 灰字"]],
    code:`import { Select } from 'antd';
const [tags, setTags] = useState(['设计','前端']);
export default () => (
  <Select
    mode="tags"
    value={tags}
    onChange={setTags}
    maxCount={8}
    style={{ width: 360 }}
    placeholder="添加标签…"
    tokenSeparators={[',', ' ']}
  />
);`,
    codeHtml:`<div class="an2-tagbox">
  <i class="tg">设计<b>×</b></i><i class="tg">前端<b>×</b></i>
  <input placeholder="添加标签…">
</div>
<style>
.an2-tagbox{display:flex;flex-wrap:wrap;gap:5px;min-height:34px;padding:4px 7px;
  border:1px solid #1677ff;border-radius:6px;background:#fff}
.an2-tagbox i.tg{display:inline-flex;align-items:center;gap:4px;height:22px;
  padding:0 6px 0 8px;background:#f5f5f5;border-radius:4px;font-size:11.5px}
.an2-tagbox input{border:0;outline:none;flex:1;min-width:70px;font-size:12.5px}
</style>`
  });

  EXTRA.push({
    id:"statistic",name:"统计数值",en:"Statistic",cat:"数据展示",artboard:"460×140",
    src:"Ant Design 5.x（Statistic）· TDesign 2.x",
    tags:["指标","数字","趋势","涨跌"],
    desc:"大号数字 + 单位 + 环比涨跌。数字必须用等宽数字（tabular-nums）否则位数变化会抖动；涨跌色遵循国内习惯：涨红跌绿。",
    preview:`<div style="display:flex;gap:12px;flex-wrap:wrap">
      <div class="an2-kpi">
        <span class="k">本月成交额</span>
        <span class="v"><em>¥</em>128,930<span style="font-size:14px;color:#8c8c8c">.00</span></span>
        <span class="d up">较上月 <b>▲ 12.4%</b></span>
      </div>
      <div class="an2-kpi">
        <span class="k">活跃用户</span>
        <span class="v">8,421</span>
        <span class="d dn">较上月 <b>▼ 3.1%</b></span>
      </div>
    </div>`,
    specs:[["数值字号","26px · 700 · -0.6 字距"],["数字对齐","tabular-nums 等宽"],["前缀单位","15px · #8c8c8c"],["涨","#f5222d（红）"],["跌","#00b42a（绿）"]],
    code:`import { Statistic } from 'antd';
export default () => (
  <Statistic
    title="本月成交额"
    value={128930}
    precision={2}
    prefix="¥"
    valueStyle={{ fontVariantNumeric:'tabular-nums', fontWeight:700 }}
    suffix={<span style={{fontSize:12,color:'#f5222d'}}>▲ 12.4%</span>}
  />
);`,
    codeHtml:`<div class="an2-kpi">
  <span class="k">本月成交额</span>
  <span class="v"><em>¥</em>128,930.00</span>
  <span class="d up">较上月 <b>▲ 12.4%</b></span>
</div>
<style>
.an2-kpi .v{font-size:26px;font-weight:700;letter-spacing:-.6px;
  font-variant-numeric:tabular-nums}
.an2-kpi .up b{color:#f5222d}  /* 涨红 */
.an2-kpi .dn b{color:#00b42a}  /* 跌绿 */
</style>`
  });

  EXTRA.push({
    id:"progress-circle",name:"进度环",en:"Progress Circle",cat:"反馈",artboard:"400×150",
    src:"Ant Design 5.x（Progress type=circle）· MUI CircularProgress",
    tags:["进度","环形","百分比","conic"],
    desc:"环形进度适合卡片里的单指标占用率。环宽固定 8px、缺口从 12 点方向起顺时针，数字居中等宽——三项定死就不会出现大小不一的环。",
    preview:`<div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap">
      <div class="an2-ring" style="background:conic-gradient(#1677ff 0turn .72turn,#f0f0f0 .72turn 1turn)">
        <div class="hole"><span class="pct">72%</span><span class="cap">已完成</span></div>
      </div>
      <div class="an2-ring" style="width:72px;height:72px;background:conic-gradient(#52c41a 0turn .94turn,#f0f0f0 .94turn 1turn)">
        <div class="hole" style="width:60px;height:60px"><span class="pct" style="font-size:13px">94%</span></div>
      </div>
      <div style="font-size:10.5px;color:#8c8c8c;line-height:1.75;font-family:var(--mono,ui-monospace,monospace)">环宽 = (外径 − 内径) / 2<br>默认 8px · 小号 6px<br>起点 12 点顺时针</div>
    </div>`,
    specs:[["环宽","8px（大）· 6px（小）"],["内径","外径 − 16"],["数字","17px · 700 · 等宽"],["轨道色","#f0f0f0"],["起点","12 点方向 · 顺时针"]],
    code:`import { Progress } from 'antd';
export default () => (
  <>
    <Progress type="circle" percent={72} size={96} strokeWidth={8} />
    <Progress type="circle" percent={94} size={72} strokeWidth={6} strokeColor="#52c41a" />
  </>
);`,
    codeHtml:`<div class="an2-ring" style="background:conic-gradient(#1677ff 0turn .72turn,#f0f0f0 .72turn 1turn)">
  <div class="hole"><span class="pct">72%</span><span class="cap">已完成</span></div>
</div>
<style>
.an2-ring{width:96px;height:96px;border-radius:50%;display:flex;
  align-items:center;justify-content:center}
.an2-ring .hole{width:74px;height:74px;border-radius:50%;background:#fff;
  display:flex;flex-direction:column;align-items:center;justify-content:center}
/* 环宽 8px → 内径 = 96 - 8×2 - 6(视觉补偿) */
</style>`
  });

  EXTRA.push({
    id:"image-viewer",name:"图片预览",en:"Image Viewer",cat:"数据展示",artboard:"480×200",
    src:"Arco Design 2.x（Image.Preview）· Element Plus 2.x（el-image-viewer）",
    tags:["图片","预览","缩略图","工具栏"],
    desc:"缩略图列表 + 大图预览 + 悬浮工具栏（缩放 / 1:1 / 全屏 / 旋转）。工具栏默认半透明黑底、只在悬浮时出现，避免长期压住画面。",
    preview:`<div class="an2-viewer">
      <div class="thumbs">
        <div class="th on" style="background:linear-gradient(135deg,#a8d8ff,#4a9eff)"></div>
        <div class="th" style="background:linear-gradient(135deg,#ffd7ba,#ff9a62)"></div>
        <div class="th" style="background:linear-gradient(135deg,#c8f0d0,#5cc98a)"></div>
        <div class="th" style="background:linear-gradient(135deg,#e2d4ff,#9b7cf0)"></div>
      </div>
      <div class="big" style="background:linear-gradient(135deg,#a8d8ff,#4a9eff)">
        <span class="idx">1 / 4</span>
        <div class="tools"><span>−</span><span class="on">1:1</span><span>＋</span><span>⤢</span><span>↻</span></div>
      </div>
    </div>`,
    specs:[["缩略图","42×32 · 圆角 5 · 间距 6"],["选中","主色 1px + 2px 外光晕"],["工具栏","黑 72% 底 · 3px 内边距"],["角标","1 / 4 半透明胶囊"],["大图圆角","8px"]],
    code:`import { Image } from 'antd';
export default () => (
  <Image.PreviewGroup
    items={[img1, img2, img3, img4]}
    preview={{ toolbarRender: (_, { current }) => <Toolbar idx={current} /> }}
  >
    <Image width={42} src={img1} />
    <Image width={42} src={img2} />
  </Image.PreviewGroup>
);`,
    codeHtml:`<div class="an2-viewer">
  <div class="thumbs">
    <div class="th on" style="background:linear-gradient(135deg,#a8d8ff,#4a9eff)"></div>
    <div class="th" style="background:linear-gradient(135deg,#ffd7ba,#ff9a62)"></div>
  </div>
  <div class="big">
    <span class="idx">1 / 4</span>
    <div class="tools"><span>−</span><span class="on">1:1</span><span>＋</span><span>⤢</span></div>
  </div>
</div>
<style>
.an2-viewer .tools{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);
  display:flex;gap:1px;background:rgba(0,0,0,.72);border-radius:6px;padding:3px}
</style>`
  });

  EXTRA.push({
    id:"comment",name:"评论",en:"Comment",cat:"数据展示",artboard:"440×180",
    src:"Ant Design 5.x（Comment）· shadcn/ui（Comment block）",
    tags:["评论","回复","嵌套","时间"],
    desc:"头像 + 姓名 + 时间 + 正文 + 操作行，回复以浅灰块缩进呈现。姓名与时间必须同基线，操作行字号要比正文小 1.5px，否则会抢正文注意力。",
    preview:`<div class="an2-cmt">
      <div class="av" style="background:linear-gradient(135deg,#52b6fb,#2f9bee)">张</div>
      <div class="bd">
        <div class="hd">张明 <em>2 小时前</em></div>
        <div class="tx">这个卡片间距在 1440 下有点挤，建议从 12 调到 16，跟下面列表保持同一节奏。</div>
        <div class="ac"><b>回复</b><span>点赞 6</span><span>举报</span></div>
        <div class="sub"><b style="color:#1f1f1f;font-weight:600">汤汤</b> 回复：已按 16 改，卡片和列表现在同一基线了。</div>
      </div>
    </div>`,
    specs:[["头像","30px 圆形 · 间距 10"],["姓名","11.5px · 600"],["时间","10.5px · #bfbfbf"],["正文","12px · 行高 1.6"],["回复块","#fafafa · 圆角 6 · 上距 6"]],
    code:`import { Comment, Avatar } from 'antd';
export default () => (
  <Comment
    author={<b>张明</b>}
    avatar={<Avatar style={{ background:'#1677ff' }}>张</Avatar>}
    datetime={<span style={{ color:'#bfbfbf' }}>2 小时前</span>}
    content={<p>这个卡片间距在 1440 下有点挤，建议从 12 调到 16。</p>}
    actions={[<span>回复</span>, <span>点赞 6</span>]}
  >
    <Comment author={<b>汤汤</b>} content={<p>已按 16 改。</p>} />
  </Comment>
);`,
    codeHtml:`<div class="an2-cmt">
  <div class="av">张</div>
  <div class="bd">
    <div class="hd">张明 <em>2 小时前</em></div>
    <div class="tx">正文…</div>
    <div class="ac"><b>回复</b><span>点赞 6</span></div>
    <div class="sub"><b>汤汤</b> 回复：…</div>
  </div>
</div>
<style>
.an2-cmt{display:flex;gap:10px}
.an2-cmt .sub{margin-top:6px;padding:7px 9px;background:#fafafa;border-radius:6px}
</style>`
  });

  EXTRA.push({
    id:"avatar-group",name:"头像组",en:"Avatar Group",cat:"数据展示",artboard:"400×120",
    src:"shadcn/ui · Ant Design 5.x（Avatar.Group）",
    tags:["头像","重叠","成员","+N"],
    desc:"成员过多时用重叠头像 + 「+N」收尾。重叠量固定在 8px、每层 2px 白描边做分离，超过 5 个就折叠——再多会让最后一圈糊成一团。",
    preview:`<div style="display:flex;flex-direction:column;gap:13px">
      <div class="an2-avgroup">
        <div class="a" style="background:#1677ff">张</div>
        <div class="a" style="background:#52c41a">李</div>
        <div class="a" style="background:#faad14">王</div>
        <div class="a" style="background:#722ed1">赵</div>
        <div class="a" style="background:#13c2c2">陈</div>
        <div class="a more">+3</div>
      </div>
      <div class="an2-avgroup">
        <div class="a" style="background:#1677ff;width:22px;height:22px;font-size:9px">张</div>
        <div class="a" style="background:#52c41a;width:22px;height:22px;font-size:9px">李</div>
        <div class="a" style="background:#faad14;width:22px;height:22px;font-size:9px">王</div>
      </div>
      <div style="font-size:10.5px;color:#8c8c8c;font-family:var(--mono,ui-monospace,monospace)">重叠 8px · 2px 白描边 · 上限 5 个后折叠 +N</div>
    </div>`,
    specs:[["头像尺寸","30px（默认）· 22px（紧凑）"],["重叠量","-8px margin"],["描边","2px solid #fff"],["上限","5 个后折叠 +N"],["文字","10.5px · 700"]],
    code:`import { Avatar, Tooltip } from 'antd';
const { Group } = Avatar;
export default () => (
  <Group max={{ count: 5 }} size={30}>
    {users.map(u => (
      <Tooltip key={u.id} title={u.name}>
        <Avatar style={{ background: u.color }}>{u.initial}</Avatar>
      </Tooltip>
    ))}
  </Group>
);`,
    codeHtml:`<div class="an2-avgroup">
  <div class="a" style="background:#1677ff">张</div>
  <div class="a" style="background:#52c41a">李</div>
  <div class="a more">+3</div>
</div>
<style>
.an2-avgroup{display:flex;align-items:center}
.an2-avgroup .a{width:30px;height:30px;border-radius:50%;border:2px solid #fff;
  margin-left:-8px;display:flex;align-items:center;justify-content:center;
  color:#fff;font-size:10.5px;font-weight:700}
.an2-avgroup .a:first-child{margin-left:0}
</style>`
  });

  EXTRA.push({
    id:"sidebar",name:"侧边导航",en:"Sidebar Nav",cat:"导航",artboard:"220×300",
    src:"shadcn/ui（Sidebar）· Ant Design 5.x（Layout.Sider + Menu）",
    tags:["侧栏","分组","计数","选中"],
    desc:"左栏固定 200–240px，按业务域分组、每组最多 7 项。选中项用主色 10% 底 + 主色文字，右侧可挂未读计数——比纯色条更轻、更耐看。",
    preview:`<div style="display:flex;gap:14px;align-items:flex-start">
      <div class="an2-side">
        <div class="grp">工作台</div>
        <div class="it on"><i></i>概览</div>
        <div class="it"><i></i>项目<span class="c">12</span></div>
        <div class="it"><i></i>任务<span class="c">38</span></div>
        <div class="grp">设计系统</div>
        <div class="it"><i></i>控件规范</div>
        <div class="it"><i></i>色彩</div>
        <div class="it"><i></i>图标库</div>
      </div>
      <div style="font-size:10.5px;color:#8c8c8c;line-height:1.8;font-family:var(--mono,ui-monospace,monospace);padding-top:4px">宽 178–236px<br>项高 29px · 圆角 6<br>选中：主色 10% 底<br>计数：右侧 #bfbfbf</div>
    </div>`,
    specs:[["宽度","178 / 200 / 236px"],["项高度","29px · 圆角 6"],["分组标题","9.5px · 大写 · 0.9 字距"],["选中","#e6f4ff 底 + 主色 600"],["计数","右侧 · 9.5px"]],
    code:`import { Layout, Menu } from 'antd';
const { Sider } = Layout;
export default () => (
  <Sider width={200} theme="light">
    <Menu
      mode="inline"
      selectedKeys={['overview']}
      items={[
        { key:'g1', type:'group', label:'工作台', children:[
          { key:'overview', label:'概览' },
          { key:'project', label:'项目' },
        ]},
        { key:'g2', type:'group', label:'设计系统', children:[
          { key:'spec', label:'控件规范' },
          { key:'color', label:'色彩' },
        ]},
      ]}
    />
  </Sider>
);`,
    codeHtml:`<nav class="an2-side">
  <div class="grp">工作台</div>
  <div class="it on"><i></i>概览</div>
  <div class="it"><i></i>项目<span class="c">12</span></div>
</nav>
<style>
.an2-side{width:200px;padding:8px 6px;border-radius:8px;border:1px solid #f0f0f0}
.an2-side .it{display:flex;align-items:center;gap:8px;height:29px;
  padding:0 8px;border-radius:6px;font-size:12px;color:#595959}
.an2-side .it.on{background:#e6f4ff;color:#1677ff;font-weight:600}
</style>`
  });

  EXTRA.push({
    id:"dropdown-button",name:"下拉按钮",en:"Dropdown Button",cat:"导航",artboard:"320×200",
    src:"Ant Design 5.x（Dropdown.Button）· Bootstrap 5（btn-group + dropdown）",
    tags:["分裂按钮","下拉","快捷","菜单"],
    desc:"主操作 + 次级变体的分裂按钮。左侧直接执行、右侧展开更多，两者之间用 1px 半透明白线分隔——这条线不能省，否则看起来像一整颗按钮。",
    preview:`<div class="an2-split">
      <div class="grp"><span class="m">保存草稿</span><span class="ar"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></div>
      <div class="menu">
        <span class="on">保存并发布<em>⌘S</em></span>
        <span>另存为副本</span>
        <span>导出 HTML<em>⌘E</em></span>
        <hr>
        <span style="color:#ff4d4f">丢弃更改</span>
      </div>
    </div>`,
    specs:[["主按钮高","32px · 圆角左 6"],["箭头区宽","28px · 圆角右 6"],["分隔线","1px rgba(255,255,255,.28)"],["菜单","圆角 8 · 阴影 0 6 20"],["菜单项高","28px · 圆角 5"]],
    code:`import { Dropdown, Button, Space } from 'antd';
export default () => (
  <Dropdown.Button
    type="primary"
    onClick={saveDraft}
    menu={{
      items: [
        { key:'publish', label:'保存并发布' },
        { key:'copy', label:'另存为副本' },
        { type:'divider' },
        { key:'discard', label:<span style={{color:'#ff4d4f'}}>丢弃更改</span> },
      ],
      onClick: ({ key }) => handle(key),
    }}
  >
    保存草稿
  </Dropdown.Button>
);`,
    codeHtml:`<div class="an2-split">
  <span class="m">保存草稿</span><span class="ar"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
</div>
<style>
.an2-split{display:inline-flex}
.an2-split .m{height:32px;padding:0 13px;background:#1677ff;color:#fff;
  display:inline-flex;align-items:center;border-radius:6px 0 0 6px;font-size:12.5px}
.an2-split .ar{width:28px;height:32px;background:#1677ff;color:#fff;
  display:inline-flex;align-items:center;justify-content:center;
  border-radius:0 6px 6px 0;border-left:1px solid rgba(255,255,255,.28)}
</style>`
  });

  EXTRA.push({
    id:"command",name:"命令面板",en:"Command Palette",cat:"导航",artboard:"400×280",
    src:"shadcn/ui（Command）· Raycast 交互范式",
    tags:["命令","搜索","快捷键","⌘K"],
    desc:"⌘K 唤起的全局搜索+动作面板。分组标题用极淡的大写小字、选中行用中性灰底而非主色——主色会让人误以为已经执行。",
    preview:`<div class="an2-cmd">
      <div class="sr">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8c8c8c" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <span class="q">组件<span class="an2-caret" style="margin-left:1px"></span></span>
        <span class="kbd">ESC</span>
      </div>
      <div class="gl">控件</div>
      <div class="it on"><i></i>组件 · 按钮<em>↵</em></div>
      <div class="it"><i></i>组件 · 表格<em>↵</em></div>
      <div class="it"><i></i>组件 · 穿梭框<em>↵</em></div>
      <div class="gl">动作</div>
      <div class="it"><i></i>导出为 HTML</div>
      <div class="it"><i></i>复制 React 代码</div>
      <div class="ft"><span>↑↓ 选择</span><span>↵ 打开</span><span>ESC 关闭</span></div>
    </div>`,
    specs:[["触发","⌘K / Ctrl+K"],["宽度","360–420px 居中"],["搜索行高","38px"],["选中行","#f5f5f5（不用主色）"],["分组","9.5px 大写 · 0.7 字距"]],
    code:`import { Command, CommandInput, CommandItem, CommandGroup } from 'cmdk';
export default () => (
  <Command
    label="全局命令"
    onClick={() => setOpen(true)}
    className="rounded-xl border shadow-2xl"
  >
    <CommandInput placeholder="搜索控件或动作…" />
    <Command.List>
      <CommandGroup heading="控件">
        <CommandItem onSelect={() => go('button')}>组件 · 按钮</CommandItem>
        <CommandItem onSelect={() => go('table')}>组件 · 表格</CommandItem>
      </CommandGroup>
      <CommandGroup heading="动作">
        <CommandItem onSelect={exportHtml}>导出为 HTML</CommandItem>
      </CommandGroup>
    </Command.List>
  </Command>
);`,
    codeHtml:`<div class="an2-cmd">
  <div class="sr"><span class="q">组件</span><span class="kbd">ESC</span></div>
  <div class="gl">控件</div>
  <div class="it on">组件 · 按钮<em>↵</em></div>
  <div class="it">组件 · 表格<em>↵</em></div>
  <div class="ft">↑↓ 选择 · ↵ 打开</div>
</div>
<style>
.an2-cmd{max-width:380px;background:#fff;border-radius:10px;
  box-shadow:0 10px 34px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05)}
.an2-cmd .it.on{background:#f5f5f5}  /* 中性灰，别用主色 */
</style>`
  });

  EXTRA.push({
    id:"banner",name:"全局横幅",en:"Global Banner",cat:"反馈",artboard:"480×170",
    src:"IBM Carbon 11（Inline Notification）· Shopify Polaris（Banner）",
    tags:["横幅","通告","级别","可关闭"],
    desc:"页面级通告，横跨内容区顶部。四级语义固定：信息蓝 / 成功绿 / 警告黄 / 危险红，底色 8%、边框 40%、文字用深一级同色——这是最稳的一套配色关系。",
    preview:`<div style="display:flex;flex-direction:column;gap:8px;width:100%">
      <div class="an2-banner info"><span class="ic">i</span><div class="bd"><b>新版本已就绪</b>设计系统 v2.3 新增 42 个控件，刷新后即可使用。<span class="go">查看更新</span></div><span class="x">×</span></div>
      <div class="an2-banner ok"><span class="ic">✓</span><div class="bd"><b>发布成功</b>3 个页面已同步至线上环境。</div><span class="x">×</span></div>
      <div class="an2-banner warn"><span class="ic">!</span><div class="bd"><b>配额告警</b>本月导出次数已用 86%，超出后需升级套餐。</div><span class="x">×</span></div>
      <div class="an2-banner err"><span class="ic">!</span><div class="bd"><b>同步失败</b>网络异常，3 个文件待重试。<span class="go">重试</span></div><span class="x">×</span></div>
    </div>`,
    specs:[["底色","语义色 6–8% 不透明"],["边框","语义色 40%（1px）"],["文字","语义色深一档"],["内边距","10px 12px · 圆角 8"],["图标","16px 圆形实底白字"]],
    code:`import { Alert } from 'antd';
export default () => (
  <>
    <Alert banner type="info" message="新版本已就绪" description="v2.3 新增 42 个控件。" action={<a>查看更新</a>} closable />
    <Alert banner type="success" message="发布成功" showIcon />
    <Alert banner type="warning" message="配额告警：已用 86%" showIcon />
    <Alert banner type="error" message="同步失败，3 个文件待重试" showIcon closable />
  </>
);`,
    codeHtml:`<div class="an2-banner info">
  <span class="ic">i</span>
  <div class="bd"><b>新版本已就绪</b>刷新后即可使用。<span class="go">查看更新</span></div>
  <span class="x">×</span>
</div>
<style>
.an2-banner{display:flex;gap:10px;padding:10px 12px;border-radius:8px;
  font-size:12px;line-height:1.55;border:1px solid transparent}
.an2-banner.info { background:#e6f4ff; border-color:#91caff; color:#0958d9; }
.an2-banner.ok   { background:#f6ffed; border-color:#b7eb8f; color:#389e0d; }
.an2-banner.warn { background:#fffbe6; border-color:#ffe58f; color:#ad6800; }
.an2-banner.err  { background:#fff2f0; border-color:#ffccc7; color:#cf1322; }
</style>`
  });

  /* 把规范出处并进 specs，详情弹窗里直接可见 */
  EXTRA.forEach(function(c){
    c.specs = (c.specs || []).concat([["规范出处", c.src]]);
  });

  window.UI_COMPONENTS = (window.UI_COMPONENTS || []).concat(EXTRA);
  window.UI_EXTRA_COUNT = EXTRA.length;
})();
