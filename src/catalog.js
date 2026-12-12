import data from './data.json' with {type:'json'}
import trending from './trending.json' with {type:'json'}

export {data,trending}
export const order=[7,2,3,1,5,4,11,36,44,8,55,45]
export const categories=['全部','平台规范','企业产品','公共服务','行业系统','组件框架','构建工具']
export const statuses=['全部状态','开源','公开规范','公开源码','源码可见','许可需区分','旧仓库归档','实现维护中']
export const paths=[
 {title:'从设计原则到组件规范',ids:[7,2,4,8],desc:'用同一个表单，比较布局、组件状态和错误反馈。',steps:['分析设置页在不同设备上的布局。','记录主色、容器和文字的角色。','列出输入控件在不同主题下的状态。','为表单错误补充摘要与定位链接。']},
 {title:'从设计变量到组件库',ids:[48,50,45,49],desc:'从一个颜色变量开始，做出可以切换主题、独立测试的组件。',steps:['定义颜色和间距的原始值与语义别名。','把变量转换成项目使用的 CSS。','用变量定制对话框，保留键盘行为。','把每种组件状态保存为可测试的示例。']},
 {title:'复杂业务中的交互',ids:[13,16,5,19],desc:'围绕列表和批量操作，推演从筛选到异常恢复的全过程。',steps:['以资源管理为例，画出筛选到选择的路径。','标明批量操作的范围与风险提示。','梳理表格的加载、空白和出错状态。','设计操作失败后的反馈与重试。']},
 {title:'跨设备的焦点与导航',ids:[55,60,59,3],desc:'从键盘、手柄到车内屏幕，研究任务被打断后如何继续。',steps:['用键盘检查对话框焦点是否可预测。','把同一流程改为仅用游戏手柄操作。','研究车内任务中断与恢复的设计原则。','在不同屏幕宽度下复核导航和控件层级。']}
]
export const byId=id=>data.find(d=>d.id===Number(id))
export const repoLabel=d=>d.github?'GitHub':d.id===6?'Bitbucket':d.id===14?'GitLab':''
export function markdown(items){
 const row=d=>[''+d.id,'['+d.name+']('+d.url+')',d.org,d.category,d.description,d.source?'['+repoLabel(d)+']('+d.source+')':'—',d.status,d.stars??'—',d.exercise,[d.note,d.access].filter(Boolean).join(' ')].join(' | ')
 return ['# 形序 · 全球设计系统索引','',items.length+' 项设计参考 · 资料快照 '+trending.date+' · Star 为 GitHub 收藏数，顺序由编辑选取。','',
 '| 编号 | 官方入口 | 组织 | 分类 | 参考方向 | 仓库 | 资料状态 | Star | 练习 | 备注 |','|---|---|---|---|---|---|---|---|---|---|',...items.map(d=>'| '+row(d)+' |'),''].join('\n')
}
export function chartMD(){
 return ['# 形序 · GitHub 设计系统主题前 20','',trending.date+' · '+trending.query+' · 按 Star 降序 · 命中 '+trending.total+' 个仓库。[复查检索]('+trending.url+')','',
 '| 排序 | 项目 | Star | 用途与边界 |','|---|---|---|---|',...trending.rows.map(r=>'| '+r.rank+' | ['+r.repo+']('+r.url+') | '+r.stars+' | '+r.use+' |'),''].join('\n')
}
