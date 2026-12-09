/* UI 控件库数据：从 components.html 提取，供组件模块复用 */
const ARCO_PALETTE = [
  {n:"red",        zh:"浪漫红", c:["#FFECE8","#FDCDC5","#FBACA3","#F98981","#F76560","#F53F3F","#CB272D","#A1151E","#770813","#4D000A"]},
  {n:"orangered",  zh:"晚秋红", c:["#FFF3E8","#FDDDC3","#FCC59F","#FAAC7B","#F99057","#F77234","#CC5120","#A23511","#771F06","#4D0E00"]},
  {n:"orange",     zh:"活力橙", c:["#FFF7E8","#FFE4BA","#FFCF8B","#FFB65D","#FF9A2E","#FF7D00","#D25F00","#A64500","#792E00","#4D1B00"]},
  {n:"gold",       zh:"黄昏",   c:["#FFFCE8","#FDF4BF","#FCE996","#FADC6D","#F9CC45","#F7BA1E","#CC9213","#A26D0A","#774B04","#4D2D00"]},
  {n:"yellow",     zh:"柠檬黄", c:["#FEFFE8","#FEFEBE","#FDFA94","#FCF26B","#FBE842","#FADC19","#CFAF0F","#A38408","#785D03","#4D3800"]},
  {n:"lime",       zh:"新生绿", c:["#FCFFE8","#EDF8BB","#DCF190","#C9E968","#B5E241","#9FDB1D","#7EB712","#5F940A","#437004","#2A4D00"]},
  {n:"green",      zh:"仙野绿", c:["#E8FFEA","#AFF0B5","#7BE188","#4CD263","#23C343","#00B42A","#009A29","#008026","#006622","#004D1C"]},
  {n:"cyan",       zh:"碧涛青", c:["#E8FFFB","#B7F4EC","#89E9E0","#5EDFD6","#37D4CF","#14C9C9","#0DA5AA","#07828B","#03616C","#00424D"]},
  {n:"blue",       zh:"海蔚蓝", c:["#E8F7FF","#C3E7FE","#9FD4FD","#7BC0FC","#57A9FB","#3491FA","#206CCF","#114BA3","#063078","#001A4D"]},
  {n:"arcoblue",   zh:"极致蓝", c:["#E8F3FF","#BEDAFF","#94BFFF","#6AA1FF","#4080FF","#165DFF","#0E42D2","#072CA6","#031A79","#000D4D"]},
  {n:"purple",     zh:"暗夜紫", c:["#F5E8FF","#DDBEF6","#C396ED","#A871E3","#8D4EDA","#722ED1","#551DB0","#3C108F","#27066E","#16004D"]},
  {n:"pinkpurple", zh:"青春紫", c:["#FFE8FB","#F7BAEF","#F08EE6","#E865DF","#E13EDB","#D91AD9","#B010B6","#8A0993","#650370","#42004D"]},
  {n:"magenta",    zh:"品红",   c:["#FFE8F1","#FDC2DB","#FB9DC7","#F979B7","#F754A8","#F5319D","#CB1E83","#A11069","#77064F","#4D0034"]},
  {n:"gray",       zh:"中性灰", c:["#F7F8FA","#F2F3F5","#E5E6EB","#C9CDD4","#A9AEB8","#86909C","#6B7785","#4E5969","#272E3B","#1D2129"]}
];
/* 生成色板预览 HTML：竖向色柱（每列一个色系 · 10 档纵向色条） */
function arcoPaletteHTML(){
  const enName={red:"Red",orangered:"Orange Red",orange:"Orange",gold:"Gold",yellow:"Yellow",lime:"Lime",green:"Green",cyan:"Cyan",blue:"Blue",arcoblue:"Arco Blue",purple:"Purple",pinkpurple:"Pink Purple",magenta:"Magenta",gray:"Gray"};
  return `<div class="an-palette">`+ARCO_PALETTE.map(g=>
    `<div class="an-pal-col"><div class="an-pal-title">${enName[g.n]||g.n}<span>${g.zh}</span></div>`+
    g.c.map((v,i)=>`<div class="an-pal-bar ${i<=4?"lt":""} ${i===5?"key":""}" style="background:${v}" data-hex="${v}" data-name="${g.n}-${i+1}" title="点击复制 ${g.n}-${i+1} · ${v}">${g.n}-${i+1}</div>`).join("")+
    `</div>`).join("")+`</div>`;
}

function arcoPaletteCSS(){
  return `:root {\n`+ARCO_PALETTE.map(g=>
    "  "+g.c.map((v,i)=>`--${g.n}-${i+1}: ${v};`).join("\n  ")).join("\n")+`\n}`;
}
window.UI_COMPONENTS = [
/* ===== 设计规范（用户点名） ===== */
{
  id:"spec-ratio",name:"界面比例",en:"Layout Ratio",cat:"界面比例",artboard:"1440×900",
  tags:["栅格","断点","8pt","中后台"],
  desc:"Ant Design 中后台的标准画布：1440 基准、24 栅格、8pt 间距基数、内容区最大宽度与边距比例。",
  preview:`<div style="width:100%;max-width:560px">
    <div style="display:flex;height:26px;border-radius:4px 4px 0 0;overflow:hidden;font-size:10px;font-family:var(--mono);color:#fff;text-align:center;line-height:26px">
      <div style="flex:0 0 14%;background:#1677ff">Sider 208</div>
      <div style="flex:1;background:#4096ff">Content · 24 栅格</div>
    </div>
    <div style="border:1px solid #d9d9d9;border-top:0;padding:14px 16px;display:grid;grid-template-columns:repeat(12,1fr);gap:8px;background:var(--artboard)">
      ${Array.from({length:12},(_,i)=>`<div style="height:26px;background:rgba(22,119,255,.09);border:1px solid rgba(22,119,255,.18);border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:9px;color:#1677ff;font-family:var(--mono)">${i+1}</div>`).join("")}
    </div>
    <div style="display:flex;gap:14px;margin-top:14px;font-size:11px;color:var(--ink-2);font-family:var(--mono);flex-wrap:wrap">
      <span>8pt 基数</span><span>4 / 8 / 12 / 16 / 24 / 32 / 48</span><span>断点 xs·sm·md·lg·xl·xxl</span>
    </div>
  </div>`,
  specs:[["画布基准","1440 × 900"],["栅格","24 列 · gutter 24"],["侧边栏","200 / 208 px"],["顶栏高度","56 / 64 px"]],
  measures:[{t:"v",l:"18px",top:"27px",h:"26px",label:"208"},{t:"h",l:"18px",top:"10px",w:"78px",label:"viewport"}],
  code:`// 24 栅格 · 8pt 间距体系
const Grid = () => (
  <Row gutter={[24, 24]}>
    <Col span={6}><Card>指标</Card></Col>
    <Col span={6}><Card>指标</Card></Col>
    <Col span={6}><Card>指标</Card></Col>
    <Col span={6}><Card>指标</Card></Col>
  </Row>
);
// 断点: xs <576 · sm ≥576 · md ≥768
//       lg ≥992 · xl ≥1200 · xxl ≥1600`,
  codeHtml:`/* 24 栅格 · 8pt 间距 */
:root{
  --space-1:8px;  --space-2:16px;
  --space-3:24px; --space-4:32px;
  --sider-w:208px; --header-h:56px;
}
.layout{display:grid;grid-template-columns:208px 1fr}
.grid{display:grid;grid-template-columns:repeat(24,1fr);gap:24px}`
},
{
  id:"spec-button-size",name:"按钮尺寸规范",en:"Button Sizing",cat:"按钮规范",artboard:"360×80",
  tags:["高度","内边距","圆角","字号"],
  desc:"三种标准尺寸：大 40 / 中 32 / 小 24，圆角 6/8/4，水平内边距随尺寸递减。危险、虚线、文本按钮同尺寸体系。",
  preview:`<div style="display:flex;align-items:flex-end;gap:22px;flex-wrap:wrap">
    <div style="display:flex;flex-direction:column;align-items:center;gap:8px"><button class="an-btn an-btn-lg an-btn-primary">Large</button><span style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">40 · 16px</span></div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:8px"><button class="an-btn an-btn-primary">Middle</button><span style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">32 · 14px</span></div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:8px"><button class="an-btn an-btn-sm an-btn-primary">Small</button><span style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">24 · 14px</span></div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:8px"><button class="an-btn an-btn-dangerous">Danger</button><span style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">危险</span></div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:8px"><button class="an-btn an-btn-dashed">Dashed</button><span style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">虚线</span></div>
  </div>`,
  specs:[["Large","40px · 24px pad · 16px"],["Middle","32px · 15px pad · 14px"],["Small","24px · 8px pad · 14px"],["圆角","6 / 8 / 4 px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"40px",label:"40"},{t:"v",l:"110px",top:"42px",h:"32px",label:"32"},{t:"v",l:"196px",top:"50px",h:"24px",label:"24"},{t:"h",l:"20px",top:"18px",w:"90px",label:"padding 24"}],
  code:`import { Button, Space } from 'antd';
export default () => (
  <Space wrap>
    <Button type="primary" size="large">Large</Button>
    <Button type="primary">Middle</Button>
    <Button type="primary" size="small">Small</Button>
    <Button danger>Danger</Button>
    <Button type="dashed">Dashed</Button>
  </Space>
);`,
  codeHtml:`.an-btn{height:32px;padding:0 15px;border-radius:6px;font-size:14px}
.an-btn-lg{height:40px;padding:0 24px;border-radius:8px;font-size:16px}
.an-btn-sm{height:24px;padding:0 8px;border-radius:4px;font-size:14px}
/* 危险: #ff4d4f · 悬停 #ff7875 */`
},
{
  id:"spec-tab",name:"Tab 规范",en:"Tabs Spec",cat:"Tab 规范",artboard:"560×120",
  tags:["下划线","间距","指示条","高度"],
  desc:"标签栏高度 46px（大 56 / 小 38），选项间距 24–32px，激活指示条 2px，文字 14px；卡片式 Tab 使用灰底分段。",
  preview:`<div class="an-tabs" style="max-width:520px">
    <div class="an-tabs-bar"><div class="an-tab active">概览</div><div class="an-tab">成员管理</div><div class="an-tab">权限设置</div><div class="an-tab">操作日志</div></div>
    <div class="an-tab-body">当前选中的标签内容区域</div>
  </div>`,
  specs:[["标签栏高","46px · lg 56 · sm 38"],["选项间距","24 / 32 px"],["指示条","2px · #1677ff"],["字号","14px · active 600"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"46px",label:"46"},{t:"h",l:"30px",top:"18px",w:"52px",label:"24 gap"},{t:"callout",l:"300px",top:"8px",label:"indicator 2px"}],
  code:`import { Tabs } from 'antd';
const items = [
  { key:'1', label:'概览', children:'概览内容' },
  { key:'2', label:'成员管理', children:'成员内容' },
  { key:'3', label:'权限设置', children:'权限内容' },
];
export default () => <Tabs items={items} />;`,
  codeHtml:`.an-tabs-bar{display:flex;gap:26px;border-bottom:1px solid #f0f0f0}
.an-tab{padding:10px 0 12px;font-size:14px}
.an-tab.active{color:#1677ff;font-weight:600}
.an-tab.active::after{content:"";position:absolute;bottom:-1px;height:2px;background:#1677ff}`
},
{
  id:"spec-list",name:"列表规范",en:"List Spec",cat:"列表规范",artboard:"640×180",
  tags:["行高","单元格","斑马纹","对齐"],
  desc:"表格行高中等 55px（大 63 / 小 39），单元格左右内边距 16px，表头浅灰底，操作列右对齐；列表项间距 12px。",
  preview:`<table class="an-table" style="max-width:600px">
    <thead><tr><th>名称</th><th>状态</th><th>更新时间</th><th style="text-align:right">操作</th></tr></thead>
    <tbody>
      <tr><td>项目 Alpha</td><td><span class="an-tag blue">进行中</span></td><td>2026-12-04</td><td style="text-align:right"><span class="link">编辑</span></td></tr>
      <tr><td>项目 Beta</td><td><span class="an-tag green">已完成</span></td><td>2026-12-03</td><td style="text-align:right"><span class="link">编辑</span></td></tr>
      <tr><td>项目 Gamma</td><td><span class="an-tag orange">待审核</span></td><td>2026-12-02</td><td style="text-align:right"><span class="link">编辑</span></td></tr>
    </tbody>
  </table>`,
  specs:[["行高 middle","55px · lg 63 · sm 39"],["单元格 padding","16px（水平）"],["表头","#fafafa · 600"],["列表项间距","12px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"55px",label:"55"},{t:"h",l:"20px",top:"18px",w:"100px",label:"16 pad"}],
  code:`import { Table, Tag, Space } from 'antd';
const columns = [
  { title:'名称', dataIndex:'name' },
  { title:'状态', dataIndex:'status', render:s => <Tag color="blue">{s}</Tag> },
  { title:'更新时间', dataIndex:'time' },
  { title:'操作', render:() => <Space><a>编辑</a><a>删除</a></Space> },
];
export default () => (
  <Table columns={columns} dataSource={data} size="middle" />
);`,
  codeHtml:`.an-table th,.an-table td{padding:12px 16px;border-bottom:1px solid #f0f0f0}
.an-table th{background:#fafafa;font-weight:600}
/* 行高 55px = padding 12×2 + line-height 22 + border 1 */`
},
/* ===== 通用 ===== */
{
  id:"button",name:"按钮",en:"Button",cat:"通用",artboard:"420×80",
  tags:["主按钮","次按钮","文字按钮","危险"],
  desc:"按钮用于开始一个即时操作。主按钮一个操作区域仅一个，次按钮用于次要操作，危险按钮用于不可逆操作。",
  preview:`<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
    <button class="an-btn an-btn-primary">主按钮</button>
    <button class="an-btn">次按钮</button>
    <button class="an-btn an-btn-dashed">虚线按钮</button>
    <button class="an-btn an-btn-text">文字按钮</button>
    <button class="an-btn an-btn-link">链接按钮</button>
    <button class="an-btn an-btn-dangerous">危险按钮</button>
  </div>`,
  specs:[["类型","primary / default / dashed / text / link"],["尺寸","large 40 · middle 32 · small 24"],["主色","#1677ff"],["危险色","#ff4d4f"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { Button, Space } from 'antd';
export default () => (
  <Space wrap>
    <Button type="primary">主按钮</Button>
    <Button>次按钮</Button>
    <Button type="dashed">虚线按钮</Button>
    <Button type="text">文字按钮</Button>
    <Button type="link">链接按钮</Button>
    <Button danger>危险按钮</Button>
  </Space>
);`,
  codeHtml:`<button class="an-btn an-btn-primary">主按钮</button>
<button class="an-btn">次按钮</button>
<style>
.an-btn{height:32px;padding:0 15px;border:1px solid #d9d9d9;
  border-radius:6px;background:#fff;cursor:pointer}
.an-btn-primary{background:#1677ff;border-color:#1677ff;color:#fff}
</style>`
},
{
  id:"typography",name:"排版",en:"Typography",cat:"通用",artboard:"480×180",
  tags:["标题","正文","链接","文本"],
  desc:"排版组件包含标题、正文、链接与文本样式，统一字体阶梯与行高，构建清晰的信息层级。",
  preview:`<div style="max-width:440px;line-height:1.6">
    <div style="font-size:30px;font-weight:700;letter-spacing:-.5px">中后台标题 H1</div>
    <div style="font-size:24px;font-weight:700;margin-top:6px">区块标题 H2</div>
    <div style="font-size:18px;font-weight:600;margin-top:6px">卡片标题 H3</div>
    <p style="font-size:14px;color:var(--ink-2);margin-top:10px">正文文本 14px，用于常规内容描述。行高 1.5716，颜色 rgba(0,0,0,.88)。</p>
    <div style="font-size:14px;color:#1677ff;margin-top:4px">链接文本 · Link</div>
    <div style="font-size:12px;color:var(--ink-3);margin-top:4px">辅助文本 12px · Secondary</div>
  </div>`,
  specs:[["H1 / H2 / H3","30 / 24 / 18 px"],["正文","14px · line-height 1.57"],["辅助","12px · #8c8c8c"],["链接色","#1677ff"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"40px",label:"H1 40"}],
  code:`import { Typography } from 'antd';
const { Title, Text, Link, Paragraph } = Typography;
export default () => (
  <>
    <Title level={1}>中后台标题 H1</Title>
    <Title level={2}>区块标题 H2</Title>
    <Paragraph>正文文本 14px，用于常规内容描述。</Paragraph>
    <Link href="#">链接文本 · Link</Link>
    <Text type="secondary">辅助文本 12px</Text>
  </>
);`,
  codeHtml:`h1{font-size:30px;font-weight:700;line-height:1.35}
h2{font-size:24px;font-weight:700}
p{font-size:14px;line-height:1.57;color:rgba(0,0,0,.88)}
a{color:#1677ff}
.text-secondary{font-size:12px;color:#8c8c8c}`
},
{
  id:"icon",name:"图标",en:"Icon",cat:"通用",artboard:"440×90",
  tags:["SVG","语义","尺寸","颜色"],
  desc:"Ant Design Icons 提供语义化 SVG 图标，支持尺寸、旋转、双色与自定义颜色，常用尺寸 14/16/20/24。",
  preview:`<div style="display:flex;gap:26px;align-items:center;flex-wrap:wrap">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1677ff" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#52c41a" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v12H4z"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5"/></svg>
  </div>`,
  specs:[["常用尺寸","14 / 16 / 20 / 24 px"],["颜色","currentColor 继承"],["库","@ant-design/icons"],["描边","stroke-width 2"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"24px",label:"24"}],
  code:`import { HomeOutlined, PlusOutlined, UserOutlined, CalendarOutlined, CheckCircleOutlined, PictureOutlined } from '@ant-design/icons';
export default () => (
  <>
    <HomeOutlined style={{color:'#1677ff',fontSize:24}} />
    <PlusOutlined />
    <UserOutlined />
    <CalendarOutlined />
    <CheckCircleOutlined style={{color:'#52c41a'}} />
    <PictureOutlined />
  </>
);`,
  codeHtml:`<svg width="24" height="24" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="2">
  <circle cx="12" cy="12" r="9"/>
</svg>
<!-- 尺寸 14/16/20/24 · 颜色继承 currentColor -->`
},
/* ===== 布局 ===== */
{
  id:"grid",name:"栅格",en:"Grid",cat:"布局",artboard:"520×120",
  tags:["24栅格","响应式","间距","列"],
  desc:"24 栅格系统，支持响应式断点与水平/垂直间距，是中后台页面布局的基础。",
  preview:`<div class="an-grid-demo" style="max-width:480px">
    ${Array.from({length:8},(_,i)=>`<div class="an-grid-cell">${i+1} / 24</div>`).join("")}
  </div>`,
  specs:[["总列数","24 列"],["gutter","[16,16] / [24,24]"],["响应式","xs · sm · md · lg · xl · xxl"],["偏移","offset / pull / push"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"110px",label:"gutter 12"}],
  code:`import { Row, Col } from 'antd';
export default () => (
  <Row gutter={[16, 16]}>
    <Col xs={24} sm={12} md={8} lg={6}>
      <div>列 1</div>
    </Col>
    <Col xs={24} sm={12} md={8} lg={6}><div>列 2</div></Col>
    <Col xs={24} sm={12} md={8} lg={6}><div>列 3</div></Col>
    <Col xs={24} sm={12} md={8} lg={6}><div>列 4</div></Col>
  </Row>
);`,
  codeHtml:`.grid{display:grid;grid-template-columns:repeat(24,1fr);gap:16px}
.cell{grid-column:span 6}
/* 响应式: 小屏 span 24 · 中屏 span 12 · 大屏 span 6 */`
},
{
  id:"layout",name:"布局",en:"Layout",cat:"布局",artboard:"600×200",
  tags:["侧边栏","顶栏","内容区","中后台"],
  desc:"经典中后台布局：顶部导航、左侧菜单、内容区与底栏，Header 56px、Sider 208px。",
  preview:`<div style="width:100%;max-width:560px;border:1px solid var(--line);border-radius:6px;overflow:hidden;font-size:11px;font-family:var(--mono)">
    <div style="height:34px;background:rgba(22,119,255,.14);display:flex;align-items:center;padding:0 14px;color:#1677ff">Header · 56px</div>
    <div style="display:flex;min-height:120px">
      <div style="width:110px;background:rgba(22,119,255,.08);display:flex;align-items:center;justify-content:center;color:#1677ff;border-right:1px solid var(--line)">Sider<br>208px</div>
      <div style="flex:1;padding:14px;background:var(--artboard)">
        <div style="height:26px;background:rgba(0,0,0,.05);border-radius:4px;margin-bottom:8px"></div>
        <div style="height:26px;background:rgba(0,0,0,.05);border-radius:4px"></div>
        <div style="font-size:10px;color:var(--ink-3);margin-top:8px">Content</div>
      </div>
    </div>
    <div style="height:26px;background:rgba(0,0,0,.04);display:flex;align-items:center;justify-content:center;color:var(--ink-3)">Footer</div>
  </div>`,
  specs:[["Header","56px"],["Sider","208px（可折叠 80px）"],["Content","padding 24px"],["Footer","自适应高度"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"34px",label:"56"},{t:"h",l:"20px",top:"20px",w:"110px",label:"208"}],
  code:`import { Layout, Menu } from 'antd';
const { Header, Sider, Content, Footer } = Layout;
export default () => (
  <Layout style={{minHeight:'100vh'}}>
    <Sider width={208}><Menu theme="dark" items={items} /></Sider>
    <Layout>
      <Header style={{background:'#fff',padding:0}}>Header</Header>
      <Content style={{margin:24,padding:24,background:'#fff'}}>Content</Content>
      <Footer style={{textAlign:'center'}}>Footer</Footer>
    </Layout>
  </Layout>
);`,
  codeHtml:`.layout{display:grid;grid-template-columns:208px 1fr;min-height:100vh}
.header{height:56px;background:#fff}
.content{margin:24px;padding:24px;background:#fff}
.sider{width:208px;background:#001529}`
},
{
  id:"space",name:"间距",en:"Space",cat:"布局",artboard:"460×100",
  tags:["flex","垂直","分隔","对齐"],
  desc:"Space 提供统一的间距与排列方式，支持水平/垂直方向、分隔符与自动换行。",
  preview:`<div style="display:flex;flex-direction:column;gap:18px;align-items:flex-start">
    <div style="display:flex;gap:16px;align-items:center">
      <button class="an-btn an-btn-primary">按钮</button><button class="an-btn">按钮</button><button class="an-btn">按钮</button>
    </div>
    <div style="display:flex;gap:16px;align-items:center">
      <span class="an-tag blue">Tag 1</span><span class="an-tag green">Tag 2</span><span class="an-tag orange">Tag 3</span>
    </div>
  </div>`,
  specs:[["small","8px"],["middle","16px"],["large","24px"],["方向","horizontal / vertical"]],
  measures:[{t:"h",l:"140px",top:"18px",w:"90px",label:"16"}],
  code:`import { Space, Button, Tag } from 'antd';
export default () => (
  <Space direction="vertical" size="large">
    <Space size="middle">
      <Button type="primary">按钮</Button>
      <Button>按钮</Button>
    </Space>
    <Space size={8}>
      <Tag color="blue">Tag 1</Tag>
      <Tag color="green">Tag 2</Tag>
    </Space>
  </Space>
);`,
  codeHtml:`.space{display:flex;gap:16px;align-items:center}
.space-vertical{flex-direction:column;gap:24px}
/* size: small 8 / middle 16 / large 24 */`
},
{
  id:"divider",name:"分割线",en:"Divider",cat:"布局",artboard:"480×130",
  tags:["水平","垂直","文字","虚线"],
  desc:"分割线用于区分内容区块，支持水平/垂直方向、虚线与内嵌文字。",
  preview:`<div style="width:100%;max-width:420px;font-size:13px;color:var(--ink-2)">
    <div>段落内容 · 上方</div>
    <div style="display:flex;align-items:center;gap:12px;margin:16px 0"><span style="flex:1;height:1px;background:var(--line)"></span><span style="font-size:12px;color:var(--ink-3)">或者</span><span style="flex:1;height:1px;background:var(--line)"></span></div>
    <div>段落内容 · 下方</div>
    <div style="border-top:1px dashed var(--line);margin:16px 0"></div>
    <div style="display:flex;gap:12px;align-items:center">左侧 <span style="height:14px;width:1px;background:var(--line)"></span> 右侧</div>
  </div>`,
  specs:[["方向","horizontal / vertical"],["样式","solid / dashed"],["文字位置","left / center / right"],["颜色","#f0f0f0"]],
  measures:[{t:"h",l:"20px",top:"60px",w:"160px",label:"1px"}],
  code:`import { Divider } from 'antd';
export default () => (
  <>
    <p>段落内容 · 上方</p>
    <Divider>或者</Divider>
    <p>段落内容 · 下方</p>
    <Divider dashed>虚线分割</Divider>
    左侧 <Divider type="vertical" /> 右侧
  </>
);`,
  codeHtml:`<div class="divider"><span>或者</span></div>
<style>
.divider{display:flex;align-items:center;gap:12px;color:#8c8c8c}
.divider::before,.divider::after{content:"";flex:1;height:1px;background:#f0f0f0}
.divider.dashed::before{border-top:1px dashed #f0f0f0;background:none}
</style>`
},
/* ===== 导航 ===== */
{
  id:"tabs",name:"标签页",en:"Tabs",cat:"导航",artboard:"540×120",
  tags:["卡片式","线框式","可关闭","徽标"],
  desc:"标签页通过页签在不同视图间切换，支持卡片、线框、胶囊样式与徽标提示。",
  preview:`<div class="an-tabs" style="max-width:500px">
    <div class="an-tabs-bar"><div class="an-tab active">用户列表</div><div class="an-tab">角色管理</div><div class="an-tab">权限配置 <span class="an-tag red" style="height:16px;padding:0 5px;font-size:10px">3</span></div></div>
    <div class="an-tab-body">标签内容区 · 当前显示「用户列表」</div>
  </div>`,
  specs:[["类型","line / card / segmented"],["高度","46px（lg 56 / sm 38）"],["指示条","2px 蓝色"],["位置","top / right / bottom / left"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"46px",label:"46"}],
  code:`import { Tabs, Badge } from 'antd';
const items = [
  { key:'1', label:'用户列表', children:'用户列表内容' },
  { key:'2', label:'角色管理', children:'角色内容' },
  { key:'3', label:<Badge count={3}>权限配置</Badge>, children:'权限内容' },
];
export default () => <Tabs type="card" items={items} />;`,
  codeHtml:`.an-tabs-bar{display:flex;gap:26px;border-bottom:1px solid #f0f0f0}
.an-tab.active{color:#1677ff;font-weight:600}
/* type="card" 时增加灰底与边框 */`
},
{
  id:"menu",name:"导航菜单",en:"Menu",cat:"导航",artboard:"280×240",
  tags:["侧边栏","顶部","折叠","子菜单"],
  desc:"导航菜单是页面最主要的导航结构，支持顶部与侧边、多级菜单、暗色主题与折叠。",
  preview:`<div class="an-menu">
    <div class="an-menu-item active"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>控制台</div>
    <div class="an-menu-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>用户管理</div>
    <div class="an-menu-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M2 12h20"/></svg>系统设置</div>
    <div class="an-menu-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>操作日志</div>
  </div>`,
  specs:[["模式","inline / horizontal / vertical"],["宽度","208px（折叠 80px）"],["项高","40px"],["主题","light / dark"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"40px",label:"40"},{t:"h",l:"20px",top:"18px",w:"120px",label:"208"}],
  code:`import { Menu } from 'antd';
import { AppstoreOutlined, UserOutlined, SettingOutlined } from '@ant-design/icons';
const items = [
  { key:'home', icon:<AppstoreOutlined />, label:'控制台' },
  { key:'user', icon:<UserOutlined />, label:'用户管理' },
  { key:'set', icon:<SettingOutlined />, label:'系统设置' },
];
export default () => <Menu mode="inline" items={items} defaultSelectedKeys={['home']} />;`,
  codeHtml:`.an-menu{width:208px;background:#fff;padding:6px 0}
.an-menu-item{padding:9px 16px;display:flex;align-items:center;gap:10px}
.an-menu-item.active{background:#e6f4ff;color:#1677ff;font-weight:600}
/* 暗色: background #001529 */`
},
{
  id:"breadcrumb",name:"面包屑",en:"Breadcrumb",cat:"导航",artboard:"480×70",
  tags:["层级","路径","导航"],
  desc:"面包屑显示当前页面在系统层级中的位置，支持分隔符自定义与下拉菜单。",
  preview:`<div class="an-bread">
    <span>首页</span><span class="sep">/</span>
    <span>用户管理</span><span class="sep">/</span>
    <span class="cur">用户详情</span>
  </div>`,
  specs:[["分隔符","/ 或 >"],["字号","14px"],["当前项","深色 · 不可点击"],["层级","≥ 2 级"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"180px",label:"gap 8"}],
  code:`import { Breadcrumb } from 'antd';
const items = [
  { title:'首页' },
  { title:'用户管理' },
  { title:'用户详情' },
];
export default () => <Breadcrumb items={items} />;`,
  codeHtml:`.an-bread{display:flex;gap:8px;align-items:center;font-size:14px;color:#8c8c8c}
.an-bread .cur{color:#1f1f1f}
.an-bread .sep{color:#d9d9d9}`
},
{
  id:"pagination",name:"分页",en:"Pagination",cat:"导航",artboard:"460×90",
  tags:["页码","每页条数","跳转"],
  desc:"分页用于长列表的数据分割，支持页码、上一页/下一页、每页条数与快速跳转。",
  preview:`<div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start">
    <div class="an-pagination"><span class="an-page">‹</span><span class="an-page active">1</span><span class="an-page">2</span><span class="an-page">3</span><span class="an-page">4</span><span class="an-page">›</span></div>
    <div style="font-size:11px;color:var(--ink-3);font-family:var(--mono)">共 128 条 · 每页 10 条</div>
  </div>`,
  specs:[["页码按钮","32 × 32 px"],["每页条数","10 / 20 / 50 / 100"],["对齐","right（表格下方）"],["快速跳转","可选"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { Pagination } from 'antd';
export default () => (
  <Pagination
    total={128}
    pageSize={10}
    showSizeChanger
    showQuickJumper
    onChange={(page, pageSize) => console.log(page, pageSize)}
  />
);`,
  codeHtml:`.an-pagination{display:flex;gap:6px}
.an-page{min-width:32px;height:32px;border:1px solid #d9d9d9;
  border-radius:6px;display:inline-flex;align-items:center;justify-content:center}
.an-page.active{background:#1677ff;border-color:#1677ff;color:#fff}`
},
{
  id:"steps",name:"步骤条",en:"Steps",cat:"导航",artboard:"600×100",
  tags:["流程","进度","横向","竖向"],
  desc:"步骤条引导用户按流程完成任务，支持横向/纵向、等待/进行中/完成三种状态。",
  preview:`<div class="an-steps">
    <div class="an-step done"><span class="num">✓</span>完成</div>
    <div class="an-step active"><span class="num">2</span>进行中</div>
    <div class="an-step"><span class="num">3</span>待处理</div>
    <div class="an-step"><span class="num">4</span>待处理</div>
  </div>`,
  specs:[["方向","horizontal / vertical"],["圆点","24px"],["状态","wait / process / finish / error"],["连接线","1px #e5e8ee"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"24px",label:"24"}],
  code:`import { Steps } from 'antd';
const items = [
  { title:'完成', description:'第一步描述' },
  { title:'进行中', description:'第二步描述' },
  { title:'待处理', description:'第三步描述' },
];
export default () => <Steps current={1} items={items} />;`,
  codeHtml:`.an-steps{display:flex;align-items:flex-start}
.an-step{flex:1;display:flex;align-items:center;gap:8px;position:relative;color:#8c8c8c}
.an-step::after{content:"";height:1px;background:#e5e8ee;flex:1;margin:0 10px}
.an-step.active{color:#1677ff;font-weight:600}`
},
{
  id:"dropdown",name:"下拉菜单",en:"Dropdown",cat:"导航",artboard:"300×180",
  tags:["更多操作","菜单","触发"],
  desc:"下拉菜单将多个操作收纳到一个触发器中，常用于表格操作列与「更多」按钮。",
  preview:`<div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px">
    <button class="an-btn">更多操作 ▾</button>
    <div class="an-menu" style="box-shadow:var(--shadow-lg);width:160px">
      <div class="an-menu-item">编辑</div>
      <div class="an-menu-item">复制</div>
      <div class="an-menu-item" style="color:#ff4d4f">删除</div>
    </div>
  </div>`,
  specs:[["触发","hover / click / contextMenu"],["菜单宽","160px（自适应）"],["项高","32px"],["位置","6 个方向"]],
  measures:[{t:"v",l:"20px",top:"90px",h:"32px",label:"32"}],
  code:`import { Dropdown, Button, MenuProps } from 'antd';
const items: MenuProps['items'] = [
  { key:'edit', label:'编辑' },
  { key:'copy', label:'复制' },
  { type:'divider' },
  { key:'del', label:'删除', danger:true },
];
export default () => (
  <Dropdown menu={{items}} trigger={['click']}>
    <Button>更多操作</Button>
  </Dropdown>
);`,
  codeHtml:`<!-- 触发按钮 + 绝对定位菜单 -->
<button class="an-btn">更多操作</button>
<div class="an-menu" style="position:absolute">
  <div class="an-menu-item">编辑</div>
  <div class="an-menu-item">删除</div>
</div>`
},
/* ===== 数据录入 ===== */
{
  id:"input",name:"输入框",en:"Input",cat:"数据录入",artboard:"420×120",
  tags:["文本","前后缀","清除","密码"],
  desc:"输入框用于接收用户文本输入，支持前后缀图标、清除按钮、禁用与错误态。",
  preview:`<div style="display:flex;flex-direction:column;gap:14px;width:100%;max-width:280px">
    <input class="an-input" placeholder="请输入内容">
    <input class="an-input" value="可清除的内容" readonly>
    <input class="an-input" placeholder="搜索…" style="border-color:#ff4d4f;box-shadow:0 0 0 2px rgba(255,77,79,.1)">
  </div>`,
  specs:[["高度","32px（lg 40 / sm 24）"],["圆角","6px"],["边框","#d9d9d9"],["聚焦","#1677ff + 2px 光圈"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"},{t:"h",l:"20px",top:"18px",w:"80px",label:"11 pad"}],
  code:`import { Input } from 'antd';
export default () => (
  <>
    <Input placeholder="请输入内容" allowClear />
    <Input.Password placeholder="请输入密码" />
    <Input status="error" placeholder="搜索…" />
  </>
);`,
  codeHtml:`.an-input{height:32px;padding:0 11px;border:1px solid #d9d9d9;
  border-radius:6px;font-size:14px;outline:none}
.an-input:focus{border-color:#1677ff;box-shadow:0 0 0 2px rgba(22,119,255,.1)}
.an-input[error]{border-color:#ff4d4f}`
},
{
  id:"select",name:"选择器",en:"Select",cat:"数据录入",artboard:"420×110",
  tags:["单选","多选","搜索","远程"],
  desc:"选择器用于从选项集合中选择，支持单选、多选、可搜索与远程加载。",
  preview:`<div style="display:flex;flex-direction:column;gap:12px;width:100%;max-width:240px">
    <div class="an-select"><span>请选择一个选项</span><span class="arrow">▾</span></div>
    <div class="an-select"><span>上海市</span><span class="arrow">▾</span></div>
  </div>`,
  specs:[["高度","32px"],["下拉宽","≥ 触发宽度"],["选项高","32px"],["多选标签","#f5f5f5 底"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { Select } from 'antd';
const options = [
  { value:'beijing', label:'北京市' },
  { value:'shanghai', label:'上海市' },
  { value:'guangzhou', label:'广州市' },
];
export default () => (
  <>
    <Select placeholder="请选择一个选项" options={options} style={{width:200}} />
    <Select mode="multiple" allowClear options={options} style={{width:200}} />
  </>
);`,
  codeHtml:`.an-select{height:32px;padding:0 11px;border:1px solid #d9d9d9;
  border-radius:6px;display:flex;align-items:center;justify-content:space-between}
/* 下拉面板: max-height 256px, 选项高 32px */`
},
{
  id:"checkbox-radio",name:"多选框 / 单选框",en:"Checkbox & Radio",cat:"数据录入",artboard:"480×110",
  tags:["选择","分组","禁用","全选"],
  desc:"多选框允许选中多个，单选框在一组中选择一个，均支持分组与禁用态。",
  preview:`<div style="display:flex;flex-direction:column;gap:16px">
    <div style="display:flex;gap:24px;flex-wrap:wrap">
      <label class="an-check"><span class="an-box checked">✓</span>选项 A</label>
      <label class="an-check"><span class="an-box"></span>选项 B</label>
      <label class="an-check"><span class="an-box"></span>选项 C</label>
    </div>
    <div style="display:flex;gap:24px;flex-wrap:wrap">
      <label class="an-check"><span class="an-radio checked"></span>单选 1</label>
      <label class="an-check"><span class="an-radio"></span>单选 2</label>
    </div>
  </div>`,
  specs:[["尺寸","16 × 16 px"],["选中色","#1677ff"],["标签间距","8px"],["圆角","Checkbox 3px · Radio 50%"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"16px",label:"16"}],
  code:`import { Checkbox, Radio, Space } from 'antd';
export default () => (
  <>
    <Checkbox checked>选项 A</Checkbox>
    <Checkbox>选项 B</Checkbox>
    <Radio.Group defaultValue={1}>
      <Radio value={1}>单选 1</Radio>
      <Radio value={2}>单选 2</Radio>
    </Radio.Group>
  </>
);`,
  codeHtml:`.an-box{width:16px;height:16px;border:1px solid #d9d9d9;border-radius:3px}
.an-box.checked{background:#1677ff;border-color:#1677ff;color:#fff}
.an-radio{width:16px;height:16px;border:1px solid #d9d9d9;border-radius:50%}
.an-radio.checked{border-color:#1677ff}`
},
{
  id:"switch",name:"开关",en:"Switch",cat:"数据录入",artboard:"360×90",
  tags:["状态","切换","加载","禁用"],
  desc:"开关用于在两种状态间切换，常用于功能启用/停用，支持尺寸、加载与文字。",
  preview:`<div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap">
    <span class="an-switch on"></span>
    <span class="an-switch"></span>
    <div style="display:flex;align-items:center;gap:9px"><span class="an-switch on" style="width:36px;height:20px"></span><span style="font-size:13px">开启</span></div>
  </div>`,
  specs:[["默认尺寸","44 × 22 px"],["小尺寸","36 × 20 px"],["开启色","#1677ff"],["圆点","18px"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"44px",label:"44"},{t:"v",l:"20px",top:"34px",h:"22px",label:"22"}],
  code:`import { Switch, Space } from 'antd';
export default () => (
  <Space>
    <Switch defaultChecked />
    <Switch />
    <Switch checkedChildren="开" unCheckedChildren="关" defaultChecked />
    <Switch size="small" defaultChecked />
  </Space>
);`,
  codeHtml:`.an-switch{width:44px;height:22px;border-radius:11px;background:#bfbfbf;position:relative}
.an-switch.on{background:#1677ff}
.an-switch::after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;
  border-radius:50%;background:#fff;transition:.2s}
.an-switch.on::after{transform:translateX(22px)}`
},
{
  id:"datepicker",name:"日期选择框",en:"DatePicker",cat:"数据录入",artboard:"420×100",
  tags:["日期","范围","时间","日历"],
  desc:"日期选择框用于选择日期或时间，支持单日期、日期范围、周/月/年与快捷选项。",
  preview:`<div style="display:flex;flex-direction:column;gap:12px;width:100%;max-width:240px">
    <div class="an-select"><span>📅&nbsp; 2026-12-04</span><span class="arrow">▾</span></div>
    <div class="an-select"><span>📅&nbsp; 2026-12-01 ~ 2026-12-07</span><span class="arrow">▾</span></div>
  </div>`,
  specs:[["高度","32px"],["面板宽","280px"],["日期格","28px"],["范围","RangePicker"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { DatePicker, Space } from 'antd';
const { RangePicker } = DatePicker;
export default () => (
  <Space direction="vertical">
    <DatePicker placeholder="选择日期" />
    <RangePicker />
    <DatePicker picker="month" placeholder="选择月份" />
  </Space>
);`,
  codeHtml:`<!-- 日期输入 + 日历面板 -->
<div class="an-select">📅 2026-12-04 <span>▾</span></div>
<!-- 面板: 280px 宽, 日期格 28px, 今日高亮 #1677ff -->`
},
{
  id:"form",name:"表单",en:"Form",cat:"数据录入",artboard:"520×220",
  tags:["校验","布局","标签","提交"],
  desc:"表单用于收集与校验用户输入，支持水平/垂直布局、校验规则与网格排布。",
  preview:`<div style="width:100%;max-width:440px;display:flex;flex-direction:column;gap:14px;font-size:13px">
    <div style="display:flex;align-items:center;gap:12px"><label style="width:70px;text-align:right;color:var(--ink-2)">用户名 <span style="color:#ff4d4f">*</span></label><input class="an-input" style="flex:1" placeholder="请输入用户名"></div>
    <div style="display:flex;align-items:center;gap:12px"><label style="width:70px;text-align:right;color:var(--ink-2)">密码 <span style="color:#ff4d4f">*</span></label><input class="an-input" style="flex:1" placeholder="请输入密码"></div>
    <div style="display:flex;align-items:center;gap:12px"><label style="width:70px;text-align:right;color:var(--ink-2)">备注</label><textarea class="an-input" style="flex:1;height:56px;padding:8px 11px" placeholder="请输入备注"></textarea></div>
    <div style="display:flex;gap:10px;margin-left:82px"><button class="an-btn an-btn-primary">提交</button><button class="an-btn">重置</button></div>
  </div>`,
  specs:[["标签宽","80–120px"],["项间距","24px"],["必填标记","红色 *"],["错误提示","项下 4px · 12px 字"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"70px",label:"80 label"}],
  code:`import { Form, Input, Button, Select } from 'antd';
export default () => (
  <Form layout="horizontal" labelCol={{span:4}} wrapperCol={{span:16}}
    onFinish={values => console.log(values)}>
    <Form.Item label="用户名" name="user" rules={[{required:true,message:'请输入用户名'}]}>
      <Input placeholder="请输入用户名" />
    </Form.Item>
    <Form.Item label="密码" name="pwd" rules={[{required:true}]}>
      <Input.Password placeholder="请输入密码" />
    </Form.Item>
    <Form.Item wrapperCol={{offset:4,span:16}}>
      <Button type="primary" htmlType="submit">提交</Button>
      <Button style={{marginLeft:8}}>重置</Button>
    </Form.Item>
  </Form>
);`,
  codeHtml:`.form-row{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.form-row label{flex:0 0 80px;text-align:right}
.form-row input{flex:1;height:32px;padding:0 11px;border:1px solid #d9d9d9;border-radius:6px}
.form-required::before{content:"*";color:#ff4d4f;margin-right:4px}`
},
/* ===== 数据展示 ===== */
{
  id:"table",name:"表格",en:"Table",cat:"数据展示",artboard:"680×200",
  tags:["排序","筛选","分页","固定列"],
  desc:"表格展示结构化数据，支持排序、筛选、分页、固定列与自定义渲染，是中后台的核心组件。",
  preview:`<table class="an-table" style="max-width:640px">
    <thead><tr><th>姓名</th><th>部门</th><th>状态</th><th>操作</th></tr></thead>
    <tbody>
      <tr><td>张三</td><td>设计部</td><td><span class="an-tag green">在职</span></td><td><span class="link">编辑</span></td></tr>
      <tr><td>李四</td><td>研发部</td><td><span class="an-tag blue">在职</span></td><td><span class="link">编辑</span></td></tr>
      <tr><td>王五</td><td>市场部</td><td><span class="an-tag">离职</span></td><td><span class="link">编辑</span></td></tr>
    </tbody>
  </table>`,
  specs:[["行高","55px（middle）"],["表头","#fafafa"],["分页位置","右下"],["固定列","left / right"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"55px",label:"55"}],
  code:`import { Table, Tag, Space } from 'antd';
const columns = [
  { title:'姓名', dataIndex:'name', sorter:true },
  { title:'部门', dataIndex:'dept' },
  { title:'状态', dataIndex:'status',
    render:s => <Tag color={s==='在职'?'green':'default'}>{s}</Tag> },
  { title:'操作', render:() => <Space><a>编辑</a><a>删除</a></Space> },
];
export default () => (
  <Table columns={columns} dataSource={data}
    pagination={{pageSize:10}} rowKey="key" />
);`,
  codeHtml:`.an-table{width:100%;border-collapse:collapse;font-size:14px}
.an-table th{background:#fafafa;padding:12px 16px;text-align:left}
.an-table td{padding:12px 16px;border-bottom:1px solid #f0f0f0}
/* 行高 55px · 固定表头 position:sticky */`
},
{
  id:"descriptions",name:"描述列表",en:"Descriptions",cat:"数据展示",artboard:"620×180",
  tags:["详情页","只读字段","边框","响应式"],
  desc:"详情页的只读字段展示。合并 Arco 增强：五档尺寸（mini/sm/medium/default/large）与四种布局（水平/垂直/行内水平/行内垂直）。",
  preview:`<div class="an-desc" style="max-width:580px">
    <div style="font-weight:700;font-size:14px;margin-bottom:10px">User Info</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0;border:1px solid var(--line)">
      ${[["Name","Socrates"],["Mobile","123-1234-1234"],["Residence","Beijing"],["Date of Birth","2020-05-15"]].map(([k,v],i)=>`<div style="display:flex;border-bottom:1px solid var(--line);${i>=2?'border-bottom:0':''}${i%2===0?'border-right:1px solid var(--line)':''}"><span class="an-desc-label" style="flex:0 0 100px">${k}</span><span class="an-desc-val">${v}</span></div>`).join("")}
    </div>
  </div>`,
  specs:[["列数","默认 3 · 支持响应式"],["尺寸","mini / sm / medium / default / lg"],["布局","horizontal / vertical / inline-*"],["边框","border 开关"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"100px",label:"label 100"}],
  code:`import { Descriptions, Radio } from 'antd';
// Ant Design（Arco 同名字段：layout 四态 / size 五档 / column 响应式）
const items = [
  { key:'1', label:'Name', children:'Socrates' },
  { key:'2', label:'Mobile', children:'123-1234-1234' },
  { key:'3', label:'Residence', children:'Beijing' },
  { key:'4', label:'Date of Birth', children:'2020-05-15', span:2 },
];
export default () => (
  <Descriptions title="User Info" bordered column={2}
    size="middle" items={items} />
);`,
  codeHtml:`/* 增强规范（来自 Arco） */
.an-desc-row{display:flex;border-bottom:1px solid #f0f0f0;line-height:1.6}
.an-desc-label{flex:0 0 120px;color:#8c8c8c;padding:9px 12px 9px 0}
.an-desc-val{color:#1f1f1f;padding:9px 0;font-weight:500}
/* layout: horizontal / vertical / inline-horizontal / inline-vertical
   size: mini 24 / small 28 / medium 32 / default 36 / large 40 */`
},
{
  id:"card",name:"卡片",en:"Card",cat:"数据展示",artboard:"340×200",
  tags:["容器","封面","分割","阴影"],
  desc:"卡片作为基础内容容器，承载标题、内容与操作，支持封面、分割线与悬浮态。",
  preview:`<div class="an-card">
    <div class="an-card-head">卡片标题 <span style="float:right;color:#1677ff;font-size:12px;font-weight:400">更多</span></div>
    <div class="an-card-body">卡片内容区域，用于展示简要信息与操作入口。<div style="margin-top:12px"><button class="an-btn an-btn-primary an-btn-sm">主要操作</button></div></div>
  </div>`,
  specs:[["圆角","8px"],["内边距","16 / 24px"],["标题区","56px"],["阴影","0 1px 2px rgba(0,0,0,.03)"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"260px",label:"260"}],
  code:`import { Card, Button } from 'antd';
export default () => (
  <Card title="卡片标题" extra={<a href="#">更多</a>}
    style={{width:300}} hoverable>
    <p>卡片内容区域，用于展示简要信息与操作入口。</p>
    <Button type="primary" size="small">主要操作</Button>
  </Card>
);`,
  codeHtml:`.an-card{width:300px;border:1px solid #f0f0f0;border-radius:8px;background:#fff}
.an-card-head{padding:14px 16px;border-bottom:1px solid #f0f0f0;font-weight:600}
.an-card-body{padding:16px;font-size:14px;color:#595959}`
},
{
  id:"tag",name:"标签",en:"Tag",cat:"数据展示",artboard:"420×100",
  tags:["状态","颜色","可关闭","动态"],
  desc:"标签用于标记状态、分类或属性，支持多种预设色、自定义色与可关闭。",
  preview:`<div style="display:flex;gap:10px;flex-wrap:wrap">
    <span class="an-tag blue">进行中</span>
    <span class="an-tag green">已完成</span>
    <span class="an-tag orange">待审核</span>
    <span class="an-tag red">已失败</span>
    <span class="an-tag">默认标签</span>
    <span class="an-tag blue">可关闭 <span style="cursor:pointer">×</span></span>
  </div>`,
  specs:[["高度","22px（sm 18）"],["圆角","4px"],["字号","12px"],["预设色","blue/green/orange/red"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"22px",label:"22"}],
  code:`import { Tag } from 'antd';
export default () => (
  <>
    <Tag color="blue">进行中</Tag>
    <Tag color="green">已完成</Tag>
    <Tag color="orange">待审核</Tag>
    <Tag color="red">已失败</Tag>
    <Tag closable onClose={() => {}}>可关闭</Tag>
  </>
);`,
  codeHtml:`.an-tag{display:inline-flex;align-items:center;height:22px;padding:0 8px;
  border-radius:4px;font-size:12px}
.an-tag-blue{background:#e6f4ff;color:#1677ff}
.an-tag-green{background:#f6ffed;color:#52c41a}`
},
{
  id:"avatar",name:"头像",en:"Avatar",cat:"数据展示",artboard:"380×100",
  tags:["图片","文字","尺寸","群组"],
  desc:"头像用于展示用户标识，支持图片、文字首字母、图标与尺寸规格。",
  preview:`<div style="display:flex;gap:18px;align-items:center">
    <span class="an-avatar lg">T</span>
    <span class="an-avatar">TP</span>
    <span class="an-avatar sm">汤</span>
    <span class="an-avatar square">□</span>
    <div style="display:flex"><span class="an-avatar sm" style="margin-right:-8px;border:2px solid var(--artboard)">A</span><span class="an-avatar sm" style="margin-right:-8px;border:2px solid var(--artboard)">B</span><span class="an-avatar sm" style="border:2px solid var(--artboard)">C</span></div>
  </div>`,
  specs:[["尺寸","lg 56 / 40 / sm 32"],["形状","圆形 / 方形 8px"],["文字","居中 · 粗体"],["群组重叠","-8px"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"56px",label:"56"}],
  code:`import { Avatar, Space } from 'antd';
import { UserOutlined } from '@ant-design/icons';
export default () => (
  <Space size="large">
    <Avatar size={64} icon={<UserOutlined />} />
    <Avatar size="large">TP</Avatar>
    <Avatar>汤</Avatar>
    <Avatar size="small" style={{backgroundColor:'#1677ff'}}>A</Avatar>
  </Space>
);`,
  codeHtml:`.an-avatar{width:40px;height:40px;border-radius:50%;display:inline-flex;
  align-items:center;justify-content:center;color:#fff;font-weight:700}
.an-avatar.lg{width:56px;height:56px}
.an-avatar.sm{width:32px;height:32px}
.an-avatar.square{border-radius:8px}`
},
{
  id:"badge",name:"徽标数",en:"Badge",cat:"数据展示",artboard:"380×100",
  tags:["角标","红点","计数","状态"],
  desc:"徽标数用于标记数量、状态或未读消息，支持计数、红点与自定义颜色。",
  preview:`<div style="display:flex;gap:34px;align-items:center">
    <span class="an-badge"><button class="an-btn">消息</button><span class="dot">5</span></span>
    <span class="an-badge"><button class="an-btn">通知</button><span class="dot" style="min-width:10px;width:10px;height:10px;padding:0;border-radius:50%"></span></span>
    <span class="an-badge"><button class="an-btn">待办</button><span class="dot" style="background:#52c41a">99+</span></span>
  </div>`,
  specs:[["红点","10px"],["计数高度","18px"],["字号","11px"],["位置","右上 -8 / -5"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"18px",label:"18"}],
  code:`import { Badge, Button } from 'antd';
export default () => (
  <>
    <Badge count={5}><Button>消息</Button></Badge>
    <Badge dot><Button>通知</Button></Badge>
    <Badge count={99} overflowCount={99} color="#52c41a">
      <Button>待办</Button>
    </Badge>
  </>
);`,
  codeHtml:`.an-badge{position:relative;display:inline-block}
.an-badge .dot{position:absolute;top:-5px;right:-8px;min-width:18px;height:18px;
  border-radius:9px;background:#ff4d4f;color:#fff;font-size:11px;line-height:18px}`
},
{
  id:"progress",name:"进度条",en:"Progress",cat:"反馈",artboard:"440×120",
  tags:["百分比","状态色","圆形","步骤"],
  desc:"进度条展示任务完成进度，支持线形/圆形、状态色与自定义格式。",
  preview:`<div style="display:flex;flex-direction:column;gap:18px;width:100%;max-width:300px">
    <div class="an-progress"><div class="an-progress-track"><div class="an-progress-fill" style="width:68%"></div></div><div style="font-size:12px;color:var(--ink-2);margin-top:6px">68% · 进行中</div></div>
    <div class="an-progress"><div class="an-progress-track"><div class="an-progress-fill" style="width:100%;background:#52c41a"></div></div><div style="font-size:12px;color:var(--ink-2);margin-top:6px">100% · 已完成</div></div>
  </div>`,
  specs:[["轨道高","8px"],["圆角","4px"],["状态色","#1677ff / #52c41a / #ff4d4f"],["圆形","120px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"8px",label:"8"}],
  code:`import { Progress } from 'antd';
export default () => (
  <>
    <Progress percent={68} />
    <Progress percent={100} status="success" />
    <Progress percent={50} status="exception" />
    <Progress type="circle" percent={75} />
  </>
);`,
  codeHtml:`.an-progress-track{height:8px;border-radius:4px;background:#f0f0f0;overflow:hidden}
.an-progress-fill{height:100%;border-radius:4px;background:#1677ff}
/* success #52c41a · exception #ff4d4f */`
},
{
  id:"alert",name:"警告提示",en:"Alert",cat:"反馈",artboard:"620×220",
  tags:["成功","信息","警告","错误"],
  desc:"警告提示用于展示页面内的反馈信息，支持四种语义类型、可关闭与描述文本。",
  preview:`<div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:560px">
    <div class="an-alert info"><span class="ico">ℹ</span><span>信息提示：这是一条需要留意的信息。</span></div>
    <div class="an-alert success"><span class="ico">✓</span><span>成功提示：操作已成功完成。</span></div>
    <div class="an-alert warn"><span class="ico">!</span><span>警告提示：请检查输入内容。</span></div>
    <div class="an-alert error"><span class="ico">✕</span><span>错误提示：操作失败，请重试。</span></div>
  </div>`,
  specs:[["类型","success / info / warning / error"],["内边距","11px 14px"],["圆角","6px"],["图标","16px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"44px",label:"44"}],
  code:`import { Alert } from 'antd';
export default () => (
  <>
    <Alert type="info" message="信息提示" description="这是一条需要留意的信息。" showIcon />
    <Alert type="success" message="成功提示" showIcon />
    <Alert type="warning" message="警告提示" showIcon closable />
    <Alert type="error" message="错误提示" showIcon />
  </>
);`,
  codeHtml:`.an-alert{display:flex;gap:9px;padding:11px 14px;border-radius:6px;font-size:13px}
.an-alert-info{background:#e6f4ff;border:1px solid #bae0ff}
.an-alert-success{background:#f6ffed;border:1px solid #b7eb8f}
.an-alert-warn{background:#fffbe6;border:1px solid #ffe58f}
.an-alert-error{background:#fff2f0;border:1px solid #ffccc7}`
},
{
  id:"modal",name:"对话框",en:"Modal",cat:"反馈",artboard:"520×200",
  tags:["确认","弹窗","遮罩","居中"],
  desc:"对话框用于需要用户确认或输入信息的场景， interrupts 当前流程，居中显示。",
  preview:`<div style="width:100%;max-width:420px;border:1px solid var(--line);border-radius:8px;background:var(--artboard);box-shadow:var(--shadow-lg);overflow:hidden">
    <div style="padding:16px 20px;border-bottom:1px solid var(--line);font-weight:700;font-size:15px;display:flex;justify-content:space-between"><span>确认删除</span><span style="color:var(--ink-3)">×</span></div>
    <div style="padding:20px;font-size:13px;color:var(--ink-2);line-height:1.7">确定要删除选中的项目吗？此操作不可撤销。</div>
    <div style="padding:12px 20px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:10px">
      <button class="an-btn">取消</button><button class="an-btn an-btn-dangerous">确认删除</button>
    </div>
  </div>`,
  specs:[["宽度","520px（默认）"],["遮罩","rgba(0,0,0,.45)"],["圆角","8px"],["位置","居中 · 距顶 100px"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"420px",label:"520"}],
  code:`import { Modal, Button, message } from 'antd';
export default () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button danger onClick={() => setOpen(true)}>删除</Button>
      <Modal title="确认删除" open={open} onOk={() => {setOpen(false);message.success('已删除')}}
        onCancel={() => setOpen(false)} okText="确认删除" okButtonProps={{danger:true}}>
        <p>确定要删除选中的项目吗？此操作不可撤销。</p>
      </Modal>
    </>
  );
};`,
  codeHtml:`<!-- 遮罩 + 居中弹窗 -->
<div class="overlay" style="background:rgba(0,0,0,.45)">
  <div class="modal" style="width:520px;border-radius:8px;background:#fff">
    <div class="modal-head">确认删除</div>
    <div class="modal-body">确定要删除吗？</div>
    <div class="modal-foot">取消 / 确认</div>
  </div>
</div>`
},
{
  id:"message",name:"全局提示",en:"Message",cat:"反馈",artboard:"420×130",
  tags:["轻提示","顶部居中","自动消失"],
  desc:"全局提示在页面顶部居中显示轻量反馈，3 秒后自动消失，不打断用户操作。",
  preview:`<div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:300px">
    <div style="display:flex;align-items:center;gap:9px;padding:10px 14px;background:var(--artboard);border:1px solid var(--line);border-radius:6px;box-shadow:var(--shadow);font-size:13px"><span style="color:#52c41a">✓</span>操作成功</div>
    <div style="display:flex;align-items:center;gap:9px;padding:10px 14px;background:var(--artboard);border:1px solid var(--line);border-radius:6px;box-shadow:var(--shadow);font-size:13px"><span style="color:#ff4d4f">✕</span>操作失败</div>
    <div style="display:flex;align-items:center;gap:9px;padding:10px 14px;background:var(--artboard);border:1px solid var(--line);border-radius:6px;box-shadow:var(--shadow);font-size:13px"><span style="color:#1677ff">ℹ</span>提示信息</div>
  </div>`,
  specs:[["位置","顶部居中 · 距顶 24px"],["显示时长","3s"],["圆角","6px"],["层叠","z-index 1000"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"40px",label:"40"}],
  code:`import { message, Button, Space } from 'antd';
export default () => (
  <Space>
    <Button onClick={() => message.success('操作成功')}>成功</Button>
    <Button onClick={() => message.error('操作失败')}>失败</Button>
    <Button onClick={() => message.info('提示信息')}>信息</Button>
  </Space>
);`,
  codeHtml:`<!-- 顶部居中的浮层提示 -->
<div class="ant-message" style="position:fixed;top:24px;left:50%;
  transform:translateX(-50%);z-index:1000">
  <div style="padding:10px 14px;background:#fff;border-radius:6px;
    box-shadow:0 6px 16px rgba(0,0,0,.08)">✓ 操作成功</div>
</div>`
},
{
  id:"result",name:"结果页",en:"Result",cat:"反馈",artboard:"460×180",
  tags:["成功","失败","空权限","返回"],
  desc:"结果页用于展示操作后的结果状态，如成功、失败、无权限，并提供后续操作入口。",
  preview:`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
    <div style="width:56px;height:56px;border-radius:50%;background:#f6ffed;color:#52c41a;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700">✓</div>
    <div style="font-size:18px;font-weight:600;margin-top:4px">提交成功</div>
    <div style="font-size:13px;color:var(--ink-2)">您的内容已成功提交，我们将尽快处理。</div>
    <button class="an-btn an-btn-primary" style="margin-top:6px">返回列表</button>
  </div>`,
  specs:[["状态","success / error / warning / info"],["图标区","56px"],["标题","18px · 600"],["描述","14px · #8c8c8c"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"56px",label:"56"}],
  code:`import { Result, Button } from 'antd';
export default () => (
  <Result
    status="success"
    title="提交成功"
    subTitle="您的内容已成功提交，我们将尽快处理。"
    extra={<Button type="primary">返回列表</Button>}
  />
);`,
  codeHtml:`.result-icon{width:56px;height:56px;border-radius:50%;background:#f6ffed;
  color:#52c41a;display:flex;align-items:center;justify-content:center;font-size:28px}
.result-title{font-size:18px;font-weight:600;margin-top:12px}
.result-sub{font-size:14px;color:#8c8c8c}`
},
{
  id:"skeleton",name:"骨架屏",en:"Skeleton",cat:"反馈",artboard:"500×150",
  tags:["加载","占位","动画","头像"],
  desc:"骨架屏在数据加载期间展示页面结构占位，减少布局跳动，提升加载体验。",
  preview:`<div style="width:100%;max-width:400px;display:flex;gap:14px;align-items:flex-start">
    <div class="an-skel" style="width:40px;height:40px;border-radius:50%;flex:none"></div>
    <div style="flex:1">
      <div class="an-skel" style="width:45%;height:14px;margin-bottom:10px"></div>
      <div class="an-skel" style="width:100%;height:12px;margin-bottom:8px"></div>
      <div class="an-skel" style="width:85%;height:12px;margin-bottom:8px"></div>
      <div class="an-skel" style="width:60%;height:12px"></div>
    </div>
  </div>`,
  specs:[["动画","shimmer 1.4s"],["圆角","4px"],["头像","圆形 40px"],["色值","#f0f0f0 → #e6e8eb"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"12px",label:"12"}],
  code:`import { Skeleton } from 'antd';
export default () => (
  <Skeleton avatar active paragraph={{rows:3}} />
);`,
  codeHtml:`.an-skel{height:12px;border-radius:4px;background:linear-gradient(90deg,
  #f0f0f0 25%,#e6e8eb 37%,#f0f0f0 63%);background-size:400% 100%;
  animation:shimmer 1.4s infinite}
@keyframes shimmer{0%{background-position:100% 50%}100%{background-position:0 50%}}`
},
{
  id:"spin",name:"加载中",en:"Spin",cat:"反馈",artboard:"360×100",
  tags:["加载","旋转","遮罩","指示器"],
  desc:"加载中指示器用于局部或全局的异步等待状态，支持尺寸与文字描述。",
  preview:`<div style="display:flex;gap:36px;align-items:center;flex-wrap:wrap">
    <div class="an-spin"></div>
    <div style="display:flex;align-items:center;gap:10px"><div class="an-spin" style="width:20px;height:20px;border-width:2px"></div><span style="font-size:13px;color:var(--ink-2)">加载中…</span></div>
    <div style="display:flex;align-items:center;gap:10px"><div class="an-spin" style="width:36px;height:36px;border-width:3px"></div><span style="font-size:13px;color:var(--ink-2)">请稍候</span></div>
  </div>`,
  specs:[["默认尺寸","28px"],["小尺寸","20px"],["大尺寸","36px"],["颜色","#1677ff"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"28px",label:"28"}],
  code:`import { Spin } from 'antd';
export default () => (
  <>
    <Spin />
    <Spin size="small" tip="加载中…" />
    <Spin size="large" />
  </>
);`,
  codeHtml:`.an-spin{width:28px;height:28px;border:3px solid rgba(22,119,255,.2);
  border-top-color:#1677ff;border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}`
},
{
  id:"empty",name:"空状态",en:"Empty",cat:"反馈",artboard:"380×150",
  tags:["暂无数据","占位","插图","描述"],
  desc:"空状态用于列表或页面暂无数据时的展示，可自定义插图与描述文案。",
  preview:`<div class="an-empty">
    <div class="pic">📭</div>
    <div>暂无数据</div>
    <button class="an-btn an-btn-sm" style="margin-top:4px">刷新</button>
  </div>`,
  specs:[["插图","64px"],["描述","14px · #8c8c8c"],["图片尺寸","120×120（默认）"],["操作按钮","可选"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"64px",label:"64"}],
  code:`import { Empty, Button } from 'antd';
export default () => (
  <Empty
    image={Empty.PRESENTED_IMAGE_SIMPLE}
    description="暂无数据"
  >
    <Button size="small">刷新</Button>
  </Empty>
);`,
  codeHtml:`.an-empty{display:flex;flex-direction:column;align-items:center;gap:10px;
  color:#8c8c8c;font-size:14px;padding:20px}
.an-empty .pic{width:64px;height:64px;border-radius:50%;background:#f5f5f5;
  display:flex;align-items:center;justify-content:center;font-size:26px}`
},
/* ===== 通用 · 各大设计系统通用控件 ===== */
{
  id:"color",name:"色彩体系",en:"Color Palette",cat:"通用",artboard:"900×420",
  tags:["Arco","色板","14 组","10 档","HEX"],
  desc:"抓取自 Arco Design 官方色板：13 组彩色 + 1 组中性灰，每组 10 档梯度，共 140 个 HEX 色值。点击任意色块可直接复制该色值。通常把 6 号色作为主色（如 arcoblue-6 #165DFF）。亮色与暗黑模式各有一套色彩算法。",
  preview:arcoPaletteHTML(),
  specs:[["色板数量","13 彩色 + 1 灰 · 共 14 组"],["梯度","每组 10 档（1 浅 → 10 深）"],["主色","arcoblue-6 #165DFF"],["算法","动态梯度 · 亮/暗双模式"]],
  measures:[{t:"callout",l:"20px",top:"10px",label:"14 组 × 10 档 = 140 色"}],
  code:`// Arco Design 色板 Token（来源：arco.design/react/docs/palette）
import { ConfigProvider } from '@arco-design/web-react';

<ConfigProvider theme={{
  token: {
    colorPrimary: '#165DFF',   // arcoblue-6
    colorSuccess: '#00B42A',   // green-6
    colorWarning: '#F7BA1E',   // gold-6
    colorError:   '#F53F3F',   // red-6
    colorText:    '#1D2129',   // gray-10
  },
}}>{children}</ConfigProvider>

// 取色：arcoblue-6 = #165DFF
// 完整 140 色见 HTML / CSS 代码`,
  codeHtml:`/* Arco Design 官方完整色板 · 140 色 */
/* 来源：https://arco.design/react/docs/palette */
${arcoPaletteCSS()}`
},
{
  id:"shadow",name:"阴影",en:"Elevation / Shadow",cat:"通用",artboard:"520×100",
  tags:["层级","投影","景深","token"],
  desc:"阴影用于表达元素层级，通常分 2–3 档（轻 / 中 / 重），配合圆角与边框使用，避免大面积深色投影。",
  preview:`<div class="an-shadows">
    <div class="an-shadow-box" style="box-shadow:0 1px 2px rgba(0,0,0,.06)">shadow-1</div>
    <div class="an-shadow-box" style="box-shadow:0 4px 12px rgba(0,0,0,.10)">shadow-2</div>
    <div class="an-shadow-box" style="box-shadow:0 8px 24px rgba(0,0,0,.16)">shadow-3</div>
  </div>`,
  specs:[["shadow-1","0 1px 2px rgba(0,0,0,.06)"],["shadow-2","0 4px 12px rgba(0,0,0,.10)"],["shadow-3","0 8px 24px rgba(0,0,0,.16)"],["用途","卡片 / 浮层 / 弹窗"]],
  measures:[{t:"callout",l:"20px",top:"10px",label:"Y 偏移 · 模糊 · 透明度"}],
  code:`import { theme } from 'antd';
// Design Token 统一定义阴影
const { token } = theme.useToken();
const shadow = token.boxShadowSecondary;
<Card style={{ boxShadow: shadow }}>卡片</Card>`,
  codeHtml:`.shadow-1{box-shadow:0 1px 2px rgba(0,0,0,.06)}
.shadow-2{box-shadow:0 4px 12px rgba(0,0,0,.10)}
.shadow-3{box-shadow:0 8px 24px rgba(0,0,0,.16)}`
},
{
  id:"radius",name:"圆角",en:"Border Radius",cat:"通用",artboard:"480×100",
  tags:["圆角","token","控件","卡片"],
  desc:"圆角按元素尺寸分级：小控件 4–6px、卡片 8–12px、弹层 12–16px、胶囊与头像使用全圆角。",
  preview:`<div class="an-radii">
    <div class="an-radius-box" style="border-radius:4px">4px · SM</div>
    <div class="an-radius-box" style="border-radius:6px">6px · MD</div>
    <div class="an-radius-box" style="border-radius:12px">12px · LG</div>
    <div class="an-radius-box" style="border-radius:999px;width:80px">999 · Pill</div>
  </div>`,
  specs:[["控件","4 / 6 px"],["卡片","8 / 12 px"],["弹层","12 / 16 px"],["胶囊","999px"]],
  measures:[{t:"callout",l:"20px",top:"10px",label:"随尺寸递增"}],
  code:`const token = {
  borderRadius: 6,       // 控件
  borderRadiusLG: 12,    // 卡片 / 弹层
  borderRadiusSM: 4,     // 小控件
};
<ConfigProvider theme={{ token }}>...`,
  codeHtml:`:root{--radius-sm:4px;--radius:6px;--radius-lg:12px;--radius-pill:999px}
.btn{border-radius:var(--radius)}
.card{border-radius:var(--radius-lg)}`
},
{
  id:"font-scale",name:"字体层级",en:"Typography Scale",cat:"通用",artboard:"460×180",
  tags:["字号","行高","字重","层级"],
  desc:"从 H1 到辅助文字的字号阶梯：30 / 24 / 20 / 16 / 14 / 12，配合字重与行高建立信息层级。",
  preview:`<div class="an-fontscale">
    <div style="font-size:30px;font-weight:700">标题 H1 <span>30 · 700 · 1.35</span></div>
    <div style="font-size:24px;font-weight:700">标题 H2 <span>24 · 700 · 1.4</span></div>
    <div style="font-size:20px;font-weight:600">标题 H3 <span>20 · 600 · 1.4</span></div>
    <div style="font-size:16px;font-weight:600">标题 H4 <span>16 · 600 · 1.5</span></div>
    <div style="font-size:14px">正文 Body <span>14 · 400 · 1.57</span></div>
    <div style="font-size:12px;color:var(--ink-3)">辅助 Caption <span>12 · 400 · 1.5</span></div>
  </div>`,
  specs:[["H1 / H2","30 / 24 px · 700"],["H3 / H4","20 / 16 px · 600"],["Body","14px · 1.57"],["Caption","12px · secondary"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"40px",label:"H1 40"}],
  code:`const { Title, Paragraph, Text } = Typography;
<Title level={1}>标题 H1</Title>
<Title level={3}>标题 H3</Title>
<Paragraph>正文 Body</Paragraph>
<Text type="secondary">辅助 Caption</Text>`,
  codeHtml:`h1{font-size:30px;font-weight:700;line-height:1.35}
h3{font-size:20px;font-weight:600;line-height:1.4}
p{font-size:14px;line-height:1.57}
.caption{font-size:12px;color:#8c8c8c}`
},
{
  id:"button-group",name:"按钮组",en:"Button Group",cat:"通用",artboard:"420×80",
  tags:["组合","相邻","工具栏","互斥"],
  desc:"将多个关联按钮紧密排列为一组，共享边框；常用于工具栏、分段操作与互斥选择。",
  preview:`<div class="an-btn-group">
    <button class="an-btn">左</button><button class="an-btn">中</button><button class="an-btn">右</button>
  </div>
  <div class="an-btn-group" style="margin-top:18px">
    <button class="an-btn an-btn-primary">编辑</button><button class="an-btn">保存</button><button class="an-btn">取消</button>
  </div>`,
  specs:[["相邻边框","共享 · margin -1px"],["圆角","仅两端"],["层级","主按钮置中 / 置左"],["间距","0（组内）· 8px（组间）"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"60px",label:"0 gap"}],
  code:`import { Button, Space } from 'antd';
<Space.Compact>
  <Button>左</Button>
  <Button>中</Button>
  <Button>右</Button>
</Space.Compact>`,
  codeHtml:`.btn-group{display:inline-flex}
.btn-group .btn{border-radius:0;margin-left:-1px}
.btn-group .btn:first-child{border-radius:6px 0 0 6px;margin-left:0}
.btn-group .btn:last-child{border-radius:0 6px 6px 0}`
},
/* ===== 布局 · 各大设计系统通用控件 ===== */
{
  id:"flex",name:"弹性布局",en:"Flex Layout",cat:"布局",artboard:"520×140",
  tags:["flex","对齐","分布","响应式"],
  desc:"Flex 是构建控件排列的基础：主轴方向、对齐与分布决定元素排布；栅格负责页面分区，Flex 负责区内排列。",
  preview:`<div class="an-flex-demo">
    <div class="an-flex-row"><span>1</span><span>1</span><span>1</span></div>
    <div class="an-flex-row"><span style="flex:2">flex:2</span><span style="flex:1">flex:1</span></div>
    <div class="an-flex-row" style="justify-content:space-between"><span style="flex:none;width:70px">start</span><span style="flex:none;width:70px">center</span><span style="flex:none;width:70px">end</span></div>
    <div style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">row · gap 8 · align center · justify between</div>
  </div>`,
  specs:[["方向","row / column"],["对齐","align-items · 5 种"],["分布","justify-content · 6 种"],["间距","gap 8 / 16 / 24"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"70px",label:"gap 8"}],
  code:`import { Flex } from 'antd';
<Flex gap="small" align="center" justify="space-between">
  <div>左</div><div>中</div><div>右</div>
</Flex>`,
  codeHtml:`.flex{display:flex;gap:8px;align-items:center;justify-content:space-between}
.flex-item{flex:1}`
},
{
  id:"collapse",name:"折叠面板",en:"Collapse",cat:"布局",artboard:"480×170",
  tags:["手风琴","展开","分组","内容区"],
  desc:"折叠面板将大段内容收纳在可展开的标题下，支持多选展开与手风琴（accordion）单选模式。",
  preview:`<div class="an-collapse">
    <div class="an-collapse-item open">
      <div class="an-collapse-h"><span class="arw">▶</span>面板标题一</div>
      <div class="an-collapse-b">展开后显示详细内容区域，可放置文本、表单或列表。</div>
    </div>
    <div class="an-collapse-item">
      <div class="an-collapse-h"><span class="arw">▶</span>面板标题二</div>
    </div>
    <div class="an-collapse-item">
      <div class="an-collapse-h"><span class="arw">▶</span>面板标题三</div>
    </div>
  </div>`,
  specs:[["标题行高","46px"],["展开箭头","右侧 / 左侧"],["模式","多选 / accordion"],["边框","1px #f0f0f0"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"46px",label:"46"}],
  code:`import { Collapse } from 'antd';
const items = [
  { key:'1', label:'面板标题一', children:'详细内容' },
  { key:'2', label:'面板标题二', children:'详细内容' },
];
<Collapse items={items} defaultActiveKey={['1']} accordion />`,
  codeHtml:`.collapse-item{border-bottom:1px solid #f0f0f0}
.collapse-h{padding:12px 0;font-weight:600;cursor:pointer}
.collapse-b{padding:0 0 12px 18px;color:#595959;font-size:12px}`
},
/* ===== 导航 · 各大设计系统通用控件 ===== */
{
  id:"navbar",name:"顶部导航",en:"Navbar",cat:"导航",artboard:"540×90",
  tags:["顶栏","Logo","菜单","登录"],
  desc:"网站顶栏：品牌 Logo、主导航、搜索与用户操作区，是几乎所有网站的通用控件；移动端常折叠为汉堡菜单。",
  preview:`<div class="an-navbar">
    <span class="logo">Brand</span>
    <div class="nav-links"><span class="on">首页</span><span>产品</span><span>文档</span><span>关于</span></div>
    <span style="opacity:.7;font-size:12px">登录 / 注册</span>
  </div>`,
  specs:[["高度","56 / 64 px"],["Logo 区","左侧 · 固定宽"],["导航项","水平 · 间距 24–32px"],["移动","折叠汉堡菜单"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"46px",label:"56"}],
  code:`import { Menu, Button } from 'antd';
<Header style={{display:'flex',alignItems:'center',gap:24,background:'#001529'}}>
  <div style={{color:'#fff',fontWeight:700}}>Brand</div>
  <Menu theme="dark" mode="horizontal" items={items} style={{flex:1}} />
  <Button type="primary">登录</Button>
</Header>`,
  codeHtml:`header{height:56px;background:#001529;color:#fff;
  display:flex;align-items:center;gap:24px;padding:0 24px}
nav a{color:rgba(255,255,255,.7);margin-right:24px}
nav a.active{color:#1677ff}`
},
{
  id:"anchor",name:"锚点导航",en:"Anchor",cat:"导航",artboard:"560×150",
  tags:["页内跳转","目录","滚动定位","高亮"],
  desc:"锚点用于长页面的页内跳转，左侧目录随滚动高亮当前章节，是文档站与帮助中心的通用控件。",
  preview:`<div class="an-anchor">
    <div class="an-anchor-menu"><span class="on">概述</span><span>快速开始</span><span>API 说明</span><span>常见问题</span></div>
    <div class="an-anchor-body">概述<br><br>快速开始<br><br>API 说明<br><br>常见问题</div>
  </div>`,
  specs:[["目录宽","120–160 px"],["项间距","8 / 12 px"],["高亮","蓝色 · 2px 竖线"],["定位","滚动平滑滚动"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"130px",label:"130"}],
  code:`import { Anchor } from 'antd';
<Anchor
  items={[
    { key:'overview', href:'#overview', title:'概述' },
    { key:'start', href:'#start', title:'快速开始' },
    { key:'api', href:'#api', title:'API 说明' },
  ]}
  affix={false}
/>`,
  codeHtml:`.anchor-nav{border-left:1px solid #f0f0f0}
.anchor-nav a{display:block;padding:4px 0 4px 10px;color:#8c8c8c}
.anchor-nav a.active{color:#1677ff;border-left:2px solid #1677ff;margin-left:-1px}`
},
{
  id:"backtop",name:"返回顶部",en:"BackTop",cat:"导航",artboard:"320×100",
  tags:["悬浮","滚动","回到顶部","工具"],
  desc:"长页面滚动到一定距离后出现的悬浮按钮，点击平滑回滚到页面顶部，常置于右下角。",
  preview:`<div style="display:flex;align-items:flex-end;gap:20px">
    <div style="font-size:11px;color:var(--ink-3);font-family:var(--mono)">滚动 > 400px 后出现<br>固定在右下角 · 40×40</div>
    <div class="an-backtop">↑</div>
  </div>`,
  specs:[["尺寸","40 × 40 px"],["位置","right 24 · bottom 24"],["触发","滚动 300–600px"],["圆角","6 px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"40px",label:"40"}],
  code:`import { BackTop } from 'antd';
<BackTop>
  <div style={{width:40,height:40,lineHeight:'40px',
    textAlign:'center',background:'#fff',border:'1px solid #d9d9d9'}}>↑</div>
</BackTop>`,
  codeHtml:`.backtop{position:fixed;right:24px;bottom:24px;
  width:40px;height:40px;border:1px solid #d9d9d9;
  border-radius:6px;background:#fff;cursor:pointer}`
},
/* ===== 数据录入 · 各大设计系统通用控件 ===== */
{
  id:"time-picker",name:"时间选择器",en:"TimePicker",cat:"数据录入",artboard:"400×100",
  tags:["时间","下拉","时段","面板"],
  desc:"时间选择器用于选择时间点或时间区间，与时分秒下拉面板联动；常见于排班、预约与筛选场景。",
  preview:`<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
    <div class="an-select" style="width:150px"><span>09:30:00</span><span class="arrow">▾</span></div>
    <div class="an-select" style="width:230px"><span>09:00 ~ 18:00</span><span class="arrow">▾</span></div>
    <div style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">HH:mm:ss · 12 / 24h</div>
  </div>`,
  specs:[["格式","HH:mm:ss / HH:mm"],["类型","单点 / 区间"],["面板","时分秒 3 列"],["宽度","150 / 220 px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { TimePicker } from 'antd';
const { RangePicker } = TimePicker;
<TimePicker format="HH:mm:ss" />
<RangePicker format="HH:mm" />`,
  codeHtml:`.time-picker{height:32px;padding:0 11px;border:1px solid #d9d9d9;
  border-radius:6px;background:#fff;font-size:14px;width:150px}`
},
{
  id:"upload",name:"上传",en:"Upload",cat:"数据录入",artboard:"460×160",
  tags:["文件","拖拽","进度","图片"],
  desc:"上传控件支持点击或拖拽选择文件，展示进度、成功与失败状态；图片上传常带缩略图与删除操作。",
  preview:`<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
    <div style="width:104px;height:104px;border:1px dashed #d9d9d9;border-radius:8px;background:var(--artboard);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#1677ff;font-size:12px">
      <span style="font-size:22px">+</span>点击上传
    </div>
    <div style="width:140px">
      <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-2)"><span>avatar.png</span><span>68%</span></div>
      <div class="an-progress-track" style="margin-top:6px"><div class="an-progress-fill" style="width:68%"></div></div>
      <div style="font-size:10px;color:var(--ink-3);margin-top:6px">上传中…</div>
    </div>
  </div>`,
  specs:[["虚线框","1px dashed #d9d9d9"],["缩略图","104 × 104 px"],["状态","上传中 / 成功 / 失败"],["限制","类型 · 大小 · 数量"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"104px",label:"104"}],
  code:`import { Upload, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
<Upload action="/api/upload" onChange={onChange}
  accept="image/*" maxCount={3}>
  <Button icon={<UploadOutlined />}>点击上传</Button>
</Upload>`,
  codeHtml:`.upload-drop{border:1px dashed #d9d9d9;border-radius:8px;
  width:104px;height:104px;display:flex;align-items:center;
  justify-content:center;cursor:pointer;color:#1677ff}`
},
{
  id:"slider",name:"滑动输入条",en:"Slider",cat:"数据录入",artboard:"440×90",
  tags:["区间","拖拽","连续值","刻度"],
  desc:"滑动输入条用于在连续或离散区间内选择数值，支持单滑块、区间双滑块与刻度标记。",
  preview:`<div class="an-slider">
    <div class="an-slider-track"><div class="an-slider-fill"></div><div class="an-slider-dot"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--ink-3);font-family:var(--mono);margin-top:12px"><span>0</span><span>50</span><span>100</span></div>
  </div>`,
  specs:[["轨道高","4 px"],["滑块","14 px · 白底蓝边"],["步长","1 / 自定义"],["模式","单选 / 区间"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"4px",label:"4"}],
  code:`import { Slider } from 'antd';
<Slider defaultValue={60} />
<Slider range defaultValue={[20, 80]} />
<Slider marks={{ 0:'0°C', 100:'100°C' }} step={10} />`,
  codeHtml:`.slider-track{height:4px;background:#f0f0f0;border-radius:2px}
.slider-fill{height:4px;background:#1677ff;width:60%}
.slider-dot{width:14px;height:14px;border:2px solid #1677ff;
  border-radius:50%;background:#fff;position:absolute;top:-5px}`
},
{
  id:"rate",name:"评分",en:"Rate",cat:"数据录入",artboard:"380×90",
  tags:["星级","评价","半星","只读"],
  desc:"评分控件用于表达等级评价，最常见为五星，支持半星、自定义字符与只读展示。",
  preview:`<div style="display:flex;flex-direction:column;gap:14px">
    <div class="an-rate"><span>★</span><span>★</span><span>★</span><span>★</span><span class="off">★</span><span style="font-size:12px;color:var(--ink-3);margin-left:6px">4.0</span></div>
    <div class="an-rate" style="font-size:16px"><span>★</span><span>★</span><span class="off">★</span><span class="off">★</span><span class="off">★</span></div>
  </div>`,
  specs:[["星数","5（默认）"],["尺寸","16 / 20 / 24 px"],["填充色","#faad14"],["模式","可编辑 / 只读"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"150px",label:"5 stars"}],
  code:`import { Rate } from 'antd';
<Rate defaultValue={4} />
<Rate allowHalf defaultValue={3.5} />
<Rate disabled defaultValue={3} />`,
  codeHtml:`.rate{display:flex;gap:6px;color:#faad14;font-size:22px}
.rate .off{color:#d9d9d9}`
},
{
  id:"input-number",name:"数字输入框",en:"InputNumber",cat:"数据录入",artboard:"360×90",
  tags:["步进","数值","上下","范围"],
  desc:"数字输入框通过步进按钮调整数值，限制最小值 / 最大值与精度，避免用户输入非法数值。",
  preview:`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
    <div class="an-stepper"><button>−</button><span>8</span><button>+</button></div>
    <div style="font-size:10px;color:var(--ink-3);font-family:var(--mono)">min 0 · max 100 · step 1</div>
  </div>`,
  specs:[["高度","32 px"],["按钮宽","32 px"],["数值区宽","46 px"],["限制","min / max / step / precision"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { InputNumber } from 'antd';
<InputNumber min={1} max={100} defaultValue={8} />
<InputNumber step={0.1} precision={2} />`,
  codeHtml:`.stepper{display:inline-flex;height:32px;border:1px solid #d9d9d9;border-radius:6px}
.stepper button{width:32px;background:#fff}
.stepper span{width:46px;text-align:center;line-height:32px}`
},
{
  id:"cascader",name:"级联选择",en:"Cascader",cat:"数据录入",artboard:"460×150",
  tags:["多级","省市区","分类","联动"],
  desc:"级联选择用于从有层级关系的数据中逐列选择，如省市区、品类层级，每列选项随前列联动更新。",
  preview:`<div class="an-cascader">
    <div class="an-cascader-col"><div>华东</div><div class="on">华南</div><div>华北</div></div>
    <div class="an-cascader-col"><div>广州</div><div class="on">深圳</div><div>东莞</div></div>
    <div class="an-cascader-col"><div class="on">南山区</div><div>福田区</div><div>宝安区</div></div>
  </div>`,
  specs:[["列宽","均分 · ≥ 100px"],["列联动","逐级展开"],["高度","32 px 输入框"],["级数","2–4 级"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"130px",label:"col 130"}],
  code:`import { Cascader } from 'antd';
const options = [
  { value:'south', label:'华南', children:[
    { value:'sz', label:'深圳', children:[
      { value:'ns', label:'南山区' } ] } ] },
];
<Cascader options={options} onChange={onChange}
  placeholder="请选择地区" />`,
  codeHtml:`.cascader{display:flex;border:1px solid #d9d9d9;border-radius:6px;overflow:hidden}
.cascader-col{flex:1;border-right:1px solid #f0f0f0}
.cascader-col div{padding:5px 11px;cursor:pointer}
.cascader-col .on{background:#e6f4ff;color:#1677ff}`
},
{
  id:"search",name:"搜索框",en:"Search",cat:"数据录入",artboard:"360×90",
  tags:["搜索","输入","按钮","筛选"],
  desc:"搜索框是网站高频控件：输入框 + 搜索按钮，支持回车触发、清空与联想建议。",
  preview:`<div class="an-search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>
    <input placeholder="搜索组件 / 关键词" readonly>
    <button>搜索</button>
  </div>`,
  specs:[["高度","32 / 40 px"],["圆角","6 px"],["按钮","主色 · 右侧"],["宽","200 / 240 / 320 px"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { Input } from 'antd';
const { Search } = Input;
<Search placeholder="搜索组件 / 关键词"
  onSearch={value => console.log(value)}
  enterButton="搜索" />`,
  codeHtml:`.search{display:flex;height:32px;border:1px solid #d9d9d9;border-radius:6px}
.search input{flex:1;border:0;padding:0 11px;outline:none}
.search button{background:#1677ff;color:#fff;padding:0 12px}`
},
{
  id:"textarea",name:"文本域",en:"Textarea",cat:"数据录入",artboard:"360×120",
  tags:["多行","输入","字数","自适应"],
  desc:"文本域用于多行文本输入，支持自适应高度、字数统计与最大长度限制。",
  preview:`<div style="display:flex;flex-direction:column;gap:6px">
    <textarea class="an-textarea" readonly>请输入详细描述内容…</textarea>
    <div style="font-size:10px;color:var(--ink-3);text-align:right;font-family:var(--mono)">0 / 200</div>
  </div>`,
  specs:[["最小高","64 / 80 px"],["行高","1.6"],["字数","showCount · maxLength"],["尺寸","可拖拽 / 自适应"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"64px",label:"64"}],
  code:`import { Input } from 'antd';
const { TextArea } = Input;
<TextArea rows={4} showCount maxLength={200}
  placeholder="请输入详细描述内容" />`,
  codeHtml:`textarea{width:260px;min-height:64px;padding:8px 11px;
  border:1px solid #d9d9d9;border-radius:6px;
  font-size:14px;line-height:1.6;resize:vertical}`
},
{
  id:"color-picker",name:"颜色选择器",en:"ColorPicker",cat:"数据录入",artboard:"340×90",
  tags:["颜色","取色","HEX","色板"],
  desc:"颜色选择器让用户拾取颜色，支持预设色板、HEX / RGB 输入与透明度调节。",
  preview:`<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
    <div class="an-colorpick"><i></i><span>#1677FF</span></div>
    <div style="display:flex;gap:5px">
      <span style="width:20px;height:20px;border-radius:4px;background:#1677ff"></span>
      <span style="width:20px;height:20px;border-radius:4px;background:#52c41a"></span>
      <span style="width:20px;height:20px;border-radius:4px;background:#faad14"></span>
      <span style="width:20px;height:20px;border-radius:4px;background:#ff4d4f"></span>
    </div>
  </div>`,
  specs:[["触发器","色块 + HEX"],["面板","预设色板 / 取色区"],["格式","HEX / RGB / HSL"],["透明度","Alpha 滑块"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { ColorPicker } from 'antd';
<ColorPicker defaultValue="#1677ff"
  format="hex" showText />
<ColorPicker presets={[{label:'品牌',colors:['#1677ff','#52c41a']}]} />`,
  codeHtml:`.color-picker{display:flex;align-items:center;gap:10px;
  border:1px solid #d9d9d9;border-radius:6px;padding:5px 9px}
.color-picker i{width:22px;height:22px;border-radius:4px;background:#1677ff}`
},
{
  id:"autocomplete",name:"自动补全",en:"AutoComplete",cat:"数据录入",artboard:"340×180",
  tags:["联想","建议","输入","下拉"],
  desc:"自动补全在用户输入时实时给出候选建议，减少输入成本，常见于搜索框、地址与标签输入。",
  preview:`<div class="an-autocomplete">
    <div style="height:32px;border:1px solid #1677ff;border-radius:6px;display:flex;align-items:center;padding:0 11px;font-size:13px;color:var(--ink)">Ant<span style="color:var(--ink-3)">|</span></div>
    <ul><li class="hl">Ant Design</li><li>Ant Design Pro</li><li>Ant Design Icons</li></ul>
  </div>`,
  specs:[["触发","输入 ≥ 1 字符"],["候选数","5–8 条"],["高亮","键盘上下 + 回车"],["宽度","与输入框同宽"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"32px",label:"32"}],
  code:`import { AutoComplete } from 'antd';
const [options, setOptions] = useState([]);
<AutoComplete options={options}
  onSearch={v => setOptions(mockOptions(v))}
  placeholder="输入关键词" />`,
  codeHtml:`.autocomplete{position:relative;width:240px}
.autocomplete ul{list-style:none;border:1px solid #d9d9d9;
  background:#fff;margin:0;padding:4px 0}
.autocomplete li{padding:6px 11px;cursor:pointer}
.autocomplete li.hl{background:#e6f4ff;color:#1677ff}`
},
/* ===== 数据展示 · 各大设计系统通用控件 ===== */
{
  id:"list",name:"列表",en:"List",cat:"数据展示",artboard:"480×180",
  tags:["列表项","图文","分页","加载更多"],
  desc:"列表用于展示同构数据集合，支持图文混排、顶部 / 底部操作区、分页与加载更多。",
  preview:`<div class="an-list">
    <div class="an-list-item"><span class="an-avatar sm">A</span><div><div class="tt">Ant Design 控件库</div><div class="ds">企业级 UI 设计语言 · 更新于 2 小时前</div></div></div>
    <div class="an-list-item"><span class="an-avatar sm" style="background:#52c41a">T</span><div><div class="tt">TDesign 资源导航</div><div class="ds">腾讯出品设计体系 · 更新于昨天</div></div></div>
    <div class="an-list-item"><span class="an-avatar sm" style="background:#faad14">E</span><div><div class="tt">Element Plus 组件</div><div class="ds">Vue 3 桌面端组件库 · 3 天前</div></div></div>
  </div>`,
  specs:[["头像","32 / 40 px"],["项间距","12 / 16 px"],["分隔线","1px #f0f0f0"],["底部","分页 / 加载更多"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"56px",label:"56"}],
  code:`import { List, Avatar } from 'antd';
<List
  itemLayout="horizontal"
  dataSource={data}
  renderItem={item => (
    <List.Item>
      <List.Item.Meta avatar={<Avatar>{item.letter}</Avatar>}
        title={item.title} description={item.desc} />
    </List.Item>
  )}
/>`,
  codeHtml:`.list-item{display:flex;gap:11px;align-items:center;
  padding:11px 0;border-bottom:1px solid #f0f0f0}
.list-item .tt{font-weight:600;font-size:13px}
.list-item .ds{font-size:11px;color:#8c8c8c}`
},
{
  id:"tree",name:"树形控件",en:"Tree",cat:"数据展示",artboard:"360×170",
  tags:["层级","展开","节点","勾选"],
  desc:"树形控件展示具有层级关系的数据，支持展开 / 折叠、选择、勾选与拖拽排序。",
  preview:`<div class="an-tree">
    <div><span class="tog">▾</span>📁 设计规范</div>
    <div style="padding-left:18px"><span class="tog">▾</span>📁 通用</div>
    <div style="padding-left:38px"><span class="tog">·</span><span class="sel">按钮</span></div>
    <div style="padding-left:38px"><span class="tog">·</span>排版</div>
    <div style="padding-left:18px"><span class="tog">▸</span>📁 布局</div>
    <div><span class="tog">▸</span>📁 导航</div>
  </div>`,
  specs:[["缩进","18 / 20 px"],["节点高","24 / 32 px"],["展开箭头","▸ / ▾"],["模式","选择 / 勾选 / 拖拽"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"20px",label:"18 indent"}],
  code:`import { Tree } from 'antd';
const treeData = [
  { title:'设计规范', key:'0-0', children:[
    { title:'通用', key:'0-0-0', children:[
      { title:'按钮', key:'0-0-0-0' } ] } ] },
];
<Tree treeData={treeData} defaultExpandAll
  onSelect={onSelect} checkable />`,
  codeHtml:`.tree{font-size:13px;line-height:2}
.tree .node{display:flex;align-items:center;gap:6px}
.tree .tog{width:10px;color:#8c8c8c;display:inline-block}
.tree .sel{background:#e6f4ff;color:#1677ff;padding:0 6px;border-radius:3px}`
},
{
  id:"timeline",name:"时间轴",en:"Timeline",cat:"数据展示",artboard:"420×170",
  tags:["时间线","节点","日志","流程"],
  desc:"时间轴按时间顺序展示一系列事件或状态，常用于操作日志、订单进度与版本记录。",
  preview:`<div class="an-timeline">
    <div class="an-timeline-item"><b>项目发布</b>2026-12-04 16:30 · 版本 2.4.0 已上线</div>
    <div class="an-timeline-item"><b>代码审核通过</b>2026-12-03 11:20 · 张工</div>
    <div class="an-timeline-item gray"><b>创建任务</b>2026-12-01 09:15 · 李工</div>
  </div>`,
  specs:[["圆点","8–10 px"],["轴线","1px #e5e8ee"],["项间距","16 / 24 px"],["模式","左 / 右 / 交替"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"10px",label:"10"}],
  code:`import { Timeline } from 'antd';
<Timeline items={[
  { color:'blue', children:'项目发布' },
  { color:'green', children:'审核通过' },
  { color:'gray', children:'创建任务' },
]} />`,
  codeHtml:`.timeline{position:relative;padding-left:18px}
.timeline::before{content:"";position:absolute;left:4px;top:6px;bottom:6px;width:1px;background:#e5e8ee}
.timeline-item{position:relative;padding-bottom:16px}
.timeline-item::before{content:"";position:absolute;left:-18px;top:4px;width:9px;height:9px;border-radius:50%;background:#1677ff}`
},
{
  id:"carousel",name:"轮播图",en:"Carousel",cat:"数据展示",artboard:"460×170",
  tags:["Banner","焦点图","自动播放","指示器"],
  desc:"轮播图在有限空间内循环展示多张焦点内容，支持自动播放、左右切换与指示器，是官网首页高频控件。",
  preview:`<div class="an-carousel">
    <span class="arrow l">‹</span>
    <div>Focus Banner · 01 / 03</div>
    <span class="arrow r">›</span>
    <div class="dots"><i class="on"></i><i></i><i></i></div>
  </div>`,
  specs:[["高度","180 / 240 / 320 px"],["切换","自动 · 3–5s"],["指示器","圆点 / 数字"],["箭头","两侧悬浮"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"130px",label:"130"}],
  code:`import { Carousel } from 'antd';
<Carousel autoplay autoplaySpeed={4000} dots>
  <div><img src="banner1.jpg" alt="banner 1" /></div>
  <div><img src="banner2.jpg" alt="banner 2" /></div>
  <div><img src="banner3.jpg" alt="banner 3" /></div>
</Carousel>`,
  codeHtml:`.carousel{position:relative;height:180px;overflow:hidden;border-radius:8px}
.carousel .arrow{position:absolute;top:50%;transform:translateY(-50%)}
.carousel .dots{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;gap:6px}`
},
{
  id:"calendar",name:"日历",en:"Calendar",cat:"数据展示",artboard:"380×200",
  tags:["日期","月历","日程","星期"],
  desc:"日历以月视图展示日期与日程安排，支持日期选择、今天高亮与自定义单元格内容。",
  preview:`<div class="an-calendar">
    <div class="an-calendar-h"><span>‹</span><span>2026 年 12 月</span><span>›</span></div>
    <div class="an-calendar-grid">
      <span class="hd">一</span><span class="hd">二</span><span class="hd">三</span><span class="hd">四</span><span class="hd">五</span><span class="hd">六</span><span class="hd">日</span>
      <span class="muted">30</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
      <span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span class="today">12</span><span>13</span>
      <span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span>
    </div>
  </div>`,
  specs:[["列数","7 列 · 周一起"],["单元格","32–40 px"],["今日","主色填充"],["模式","月 / 周 / 年"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"28px",label:"28"}],
  code:`import { Calendar } from 'antd';
<Calendar
  onSelect={onSelect}
  cellRender={(current, info) => info.type === 'date'
    ? <div>{current.date()}</div> : info.originNode}
/>`,
  codeHtml:`.calendar-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.calendar-grid span{padding:5px 0;border-radius:4px}
.calendar-grid .today{background:#1677ff;color:#fff}`
},
{
  id:"watermark",name:"水印",en:"Watermark",cat:"数据展示",artboard:"460×140",
  tags:["版权","标识","背景","防泄密"],
  desc:"水印在页面上叠加半透明文字或图片，用于版权声明、内部资料标识与防截图泄露。",
  preview:`<div class="an-watermark">页面主体内容区域</div>`,
  specs:[["文字","斜向 · 22–28px"],["透明度","0.08–0.15"],["角度","-20° ~ -30°"],["布局","平铺 · 间距 100px"]],
  measures:[{t:"callout",l:"20px",top:"10px",label:"opacity .13 · -22°"}],
  code:`import { Watermark } from 'antd';
<Watermark content="TangProp · 内部资料">
  <div>页面主体内容</div>
</Watermark>`,
  codeHtml:`.watermark::before{content:"TangProp · 内部资料";
  position:absolute;color:rgba(22,119,255,.13);
  transform:rotate(-22deg);font-size:22px;white-space:nowrap}`
},
{
  id:"qrcode",name:"二维码",en:"QRCode",cat:"数据展示",artboard:"340×110",
  tags:["扫码","链接","小程序","支付"],
  desc:"二维码将链接或文本编码为可扫描图形，常用于跳转、支付、关注与小程序入口。",
  preview:`<div style="display:flex;align-items:center;gap:16px">
    <div class="an-qr">${Array.from({length:49},(_,i)=>`<i class="${(i*7+Math.floor(i/7))%3===0||i%5===0?'b':''}"></i>`).join("")}</div>
    <div style="font-size:11px;color:var(--ink-2);line-height:1.8">扫码访问 TangProp<br><span style="color:var(--ink-3)">尺寸 56–160 px · 可带 Logo</span></div>
  </div>`,
  specs:[["尺寸","56 / 88 / 160 px"],["纠错级别","L / M / Q / H"],["前景色","#1f1f1f"],["中心 Logo","可选"]],
  measures:[{t:"v",l:"20px",top:"34px",h:"56px",label:"56"}],
  code:`import { QRCode } from 'antd';
<QRCode value="https://tangtang-1120.github.io/tangprop-code-vault/"
  size={160} color="#1f1f1f" bgColor="#ffffff"
  icon="https://example.com/logo.png" />`,
  codeHtml:`.qrcode{width:160px;height:160px;background:#fff;padding:8px;border:1px solid #e5e8ee}
/* 由 QRCode 库生成黑白矩阵 */`
},
/* ===== 反馈 · 各大设计系统通用控件 ===== */
{
  id:"tooltip",name:"文字提示",en:"Tooltip",cat:"反馈",artboard:"360×110",
  tags:["悬浮","提示","气泡","说明"],
  desc:"文字提示在悬浮或聚焦时展示简短辅助信息，常用于图标按钮、缩略文案与术语解释。",
  preview:`<div class="an-tooltip-demo">
    <div class="an-tooltip">这是一条文字提示</div>
    <button class="an-btn">悬停我</button>
  </div>`,
  specs:[["触发","hover / focus / click"],["背景","rgba(0,0,0,.75)"],["字号","12 px"],["箭头","6 px · 居中"]],
  measures:[{t:"callout",l:"20px",top:"10px",label:"12px · 黑底白字"}],
  code:`import { Tooltip, Button } from 'antd';
<Tooltip title="这是一条文字提示" placement="top">
  <Button>悬停我</Button>
</Tooltip>`,
  codeHtml:`.tooltip{background:rgba(0,0,0,.75);color:#fff;font-size:12px;padding:5px 9px;border-radius:4px;position:absolute}`
},
{
  id:"popover",name:"气泡卡片",en:"Popover",cat:"反馈",artboard:"400×150",
  tags:["气泡","浮层","详情","卡片"],
  desc:"气泡卡片比文字提示承载更多内容，可放置标题、说明、操作按钮与小型表单。",
  preview:`<div class="an-popover">
    <div class="an-popover-card"><b>卡片标题</b>这里可以放置更详细的说明内容与操作入口。<div style="margin-top:8px;text-align:right"><button class="an-btn an-btn-sm an-btn-primary">知道了</button></div></div>
    <button class="an-btn">点击展开气泡</button>
  </div>`,
  specs:[["宽度","240–320 px"],["触发","click / hover"],["内容","标题 + 正文 + 操作"],["箭头","可选"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"200px",label:"200"}],
  code:`import { Popover, Button } from 'antd';
<Popover
  title="卡片标题"
  content={<div>这里可以放置更详细的说明内容。</div>}
  trigger="click">
  <Button>点击展开气泡</Button>
</Popover>`,
  codeHtml:`.popover-card{position:absolute;background:#fff;border:1px solid #f0f0f0;
  border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.14);padding:12px;width:240px}`
},
{
  id:"drawer",name:"抽屉",en:"Drawer",cat:"反馈",artboard:"480×160",
  tags:["侧滑","面板","详情","表单"],
  desc:"抽屉从页面侧边滑入，用于承载详情、编辑表单或设置项，不打断当前页面上下文。",
  preview:`<div class="an-drawer-demo">
    <div style="padding:14px">页面主体内容区域<br><span style="font-size:10px">点击按钮后从右侧滑出抽屉面板</span></div>
    <div class="an-drawer-panel"><b>编辑信息</b>姓名<input class="an-input" style="width:100%;margin-top:6px" placeholder="请输入姓名"><div style="margin-top:12px;text-align:right"><button class="an-btn an-btn-sm an-btn-primary">保存</button></div></div>
  </div>`,
  specs:[["宽度","320 / 378 / 480 px"],["方向","left / right / top / bottom"],["遮罩","rgba(0,0,0,.45)"],["动画","滑入 0.3s"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"260px",label:"378"}],
  code:`import { Drawer, Button } from 'antd';
<Drawer title="编辑信息" width={378}
  open={open} onClose={onClose}
  footer={<Button type="primary" onClick={onClose}>保存</Button>}>
  <Form>...</Form>
</Drawer>`,
  codeHtml:`.drawer{position:fixed;top:0;right:0;bottom:0;width:378px;
  background:#fff;box-shadow:-4px 0 16px rgba(0,0,0,.1);padding:20px}
.drawer-mask{position:fixed;inset:0;background:rgba(0,0,0,.45)}`
},
{
  id:"notification",name:"通知提醒",en:"Notification",cat:"反馈",artboard:"420×110",
  tags:["消息","右上角","提醒","系统"],
  desc:"通知提醒从右上角弹出，用于系统级消息、异步任务结果与重要提醒，可停留更长时间。",
  preview:`<div class="an-notif">
    <div class="ico">i</div>
    <div><b>系统通知</b>您的导出任务已完成，可前往下载页面查看结果。<div style="margin-top:6px;font-size:10px;color:var(--accent-ink)">查看详情 →</div></div>
  </div>`,
  specs:[["位置","右上 · 24px"],["宽度","320–384 px"],["图标","success / info / warning / error"],["停留","4.5s / 不自动关闭"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"340px",label:"340"}],
  code:`import { notification, Button } from 'antd';
notification.success({
  message:'系统通知',
  description:'您的导出任务已完成，可前往下载页面查看结果。',
  placement:'topRight', duration:4.5,
});`,
  codeHtml:`.notification{width:340px;background:#fff;border:1px solid #f0f0f0;
  border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.14);
  padding:12px 14px;display:flex;gap:10px}`
},
{
  id:"popconfirm",name:"气泡确认框",en:"Popconfirm",cat:"反馈",artboard:"380×150",
  tags:["确认","危险操作","气泡","删除"],
  desc:"气泡确认框在操作就地弹出轻量确认，常用于删除、撤销等二次确认场景，比模态框更克制。",
  preview:`<div class="an-popconfirm">
    <div class="an-popconfirm-card">确定要删除这条记录吗？<div class="acts"><button class="an-btn an-btn-sm">取消</button><button class="an-btn an-btn-sm an-btn-dangerous">删除</button></div></div>
    <button class="an-btn an-btn-dangerous">删除记录</button>
  </div>`,
  specs:[["宽度","200–240 px"],["按钮","取消 / 确认"],["确认样式","danger · 红色"],["箭头","指向触发元素"]],
  measures:[{t:"h",l:"20px",top:"18px",w:"210px",label:"210"}],
  code:`import { Popconfirm, Button } from 'antd';
<Popconfirm
  title="确定要删除这条记录吗？"
  onConfirm={handleDelete}
  okText="删除" cancelText="取消"
  okButtonProps={{ danger:true }}>
  <Button danger>删除记录</Button>
</Popconfirm>`,
  codeHtml:`.popconfirm{position:absolute;background:#fff;border:1px solid #f0f0f0;
  border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.14);
  padding:12px;width:210px;font-size:13px}`
}
];
