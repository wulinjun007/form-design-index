import base from './data.json' with {type:'json'}
import trending from './trending.json' with {type:'json'}

import additions from './editorial.json' with {type:'json'}
import legacy from './legacy.json' with {type:'json'}
import indexed from './indexed.json' with {type:'json'}
export const curated=[...base,...additions]
export const data=[...curated,...legacy]
export {trending,legacy,indexed}
export const pretty=n=>n.toLocaleString('en-US')
export const primaryLabel=d=>d.group?'原网址':d.url===d.source?'查看仓库':d.id>=101?'项目网站':'官方文档'
export const repoText=indexed.rows.map(r=>[r[0],r[2],r[6],...r[4].map(i=>indexed.topics[i])].join(' ').toLowerCase())
export function matchRepo(query){
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean)
 return words.length?indexed.rows.filter((r,i)=>words.every(w=>repoText[i].includes(w))):indexed.rows
}
export const order=[7,2,3,101,44,152,165,178,48,5,36,1,102,103,104,4,11,8,55,45]
export const categories=['全部','AI 设计','组件框架','规范工具','动效','2D','3D','图标字体','可视化','平台规范','企业产品','公共服务','行业系统','构建工具']
export const statuses=['全部状态','开源','公开规范','公开源码','源码可见','许可需区分','旧仓库归档','实现维护中','原库资料','原站待确认']
export const paths=[
 {title:'让 AI 还原产品个性',ids:[103,102,101,148],desc:'选一份真实资料，完成风格定义、界面校正和截图回归。',steps:['从三处重复细节归纳一条视觉规则。','将字号、疏密和主次写成约束。','删去没有功能的装饰，重新审读。','对比窄屏与桌面的任务路径。']},
 {title:'动效与操作反馈',ids:[152,153,156,150],desc:'把触发、过渡、中断与减少动态效果连成完整流程。',steps:['选择一个需要解释位置变化的交互。','检查快速反向操作后的最终状态。','加载失败时保留可读提示。','测试减少动态效果及键盘路径。']},
 {title:'2D 游戏的反馈节奏',ids:[166,165,156,60],desc:'用一次道具拾取，拆解事件时序、画面图层与非视觉提示。',steps:['标出触发和计分事件。','将场景、道具和 HUD 分层。','制作一次性成功反馈。','检查低动态和非颜色提示。']},
 {title:'3D 产品展示',ids:[188,185,187,184],desc:'从资产规范到网页查看器，验证体积、比例与静态回退。',steps:['输出模型与海报图。','检查轴向和材质引用。','记录体积与轮廓质量。','用触控旋转，关闭 WebGL 再试一次。']},
 {title:'从设计原则到组件规范',ids:[7,2,4,8],desc:'用同一个表单，比较布局、组件状态和错误反馈。',steps:['分析设置页在不同设备上的布局。','记录主色、容器和文字的角色。','列出输入控件在不同主题下的状态。','为表单错误补充摘要与定位链接。']},
 {title:'从设计变量到组件库',ids:[48,50,45,49],desc:'从一个颜色变量开始，做出可以切换主题、独立测试的组件。',steps:['定义颜色和间距的原始值与语义别名。','把变量转换成项目使用的 CSS。','用变量定制对话框，保留键盘行为。','把每种组件状态保存为可测试的示例。']},
 {title:'复杂业务中的交互',ids:[13,16,5,19],desc:'围绕列表和批量操作，推演从筛选到异常恢复的全过程。',steps:['以资源管理为例，画出筛选到选择的路径。','标明批量操作的范围与风险提示。','梳理表格的加载、空白和出错状态。','设计操作失败后的反馈与重试。']},
 {title:'跨设备的焦点与导航',ids:[55,60,59,3],desc:'从键盘、手柄到车内屏幕，研究任务被打断后如何继续。',steps:['用键盘检查对话框焦点是否可预测。','把同一流程改为仅用游戏手柄操作。','研究车内任务中断与恢复的设计原则。','在不同屏幕宽度下复核导航和控件层级。']}
]
export const byId=id=>data.find(d=>d.id===Number(id))
export const repoLabel=d=>d.github?'GitHub':d.id===6?'Bitbucket':d.id===14?'GitLab':''
export function markdown(items){
 const row=d=>[d.group?d.group+' #'+d.rank:''+d.id,'['+d.name+']('+d.url+')',d.org,d.category,d.description,d.source?'['+repoLabel(d)+']('+d.source+')':'—',d.status,d.stars??'—',d.exercise,[d.note,d.access].filter(Boolean).join(' ')].map(x=>String(x).replaceAll('|','&#124;')).join(' | ')
 return ['# 形序 · 全球设计系统索引','',items.length+' 项设计参考 · 资料快照 '+trending.date+' · Star 为 GitHub 收藏数，中国与海外保留原库序号，分组存在重复。','',
 '| 编号 | 资料入口 | 组织 | 分类 | 参考方向 | 仓库 | 资料状态 | Star | 练习 | 备注 |','|---|---|---|---|---|---|---|---|---|---|',...items.map(d=>'| '+row(d)+' |'),''].join('\n')
}
export function chartMD(){
 return ['# 形序 · GitHub 设计系统主题前 20','',trending.date+' · '+trending.query+' · 按 Star 降序 · 命中 '+trending.total+' 个仓库。[复查检索]('+trending.url+')','',
 '| 排序 | 项目 | Star | 用途与边界 |','|---|---|---|---|',...trending.rows.map(r=>'| '+r.rank+' | ['+r.repo+']('+r.url+') | '+r.stars+' | '+r.use+' |'),''].join('\n')
}
