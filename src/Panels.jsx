import React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Tabs from '@radix-ui/react-tabs'
import {ArrowUpRight,ArrowLeft,ChevronRight,Check,Plus,Copy,X,Download,Github,Star} from 'lucide-react'
import {data,byId,trending,repoLabel,primaryLabel,curated,indexed,pretty} from './catalog'
import {External,Mark,Save} from './Covers'

const git='https://github.com/wulinjun007/form-design-index'
function Title({title,subtitle}){
 return <header className="panel-title"><Dialog.Title>{title}</Dialog.Title><Dialog.Description>{subtitle}</Dialog.Description></header>
}
function Details({modal,open,favorites,save,pick,ids,share,brief}){
 const {d,from}=modal
 const selected=ids.includes(d.id)
 return <>
  {from&&<button className="back" onClick={()=>open(from)}><ArrowLeft size={15}/>返回学习路线</button>}
  <div className="detail-name"><Mark item={d}/><Title title={d.name} subtitle={[d.org,d.region].join(' · ')}/><div className="detail-tools"><Save d={d} saved={favorites.includes(d.id)} save={save}/><button className="icon" onClick={()=>share(d.id)} aria-label="复制项目链接" title="复制项目链接"><Copy size={17}/></button></div></div>
  <Tabs.Root defaultValue="about" className="detail-tabs">
   <Tabs.List aria-label="项目资料"><Tabs.Trigger value="about">项目概览</Tabs.Trigger><Tabs.Trigger value="study">怎么学习</Tabs.Trigger></Tabs.List>
   <Tabs.Content value="about">
    <p className="summary">{d.description}</p>
    <dl>{[...(d.group?[['原始清单',d.group+' #'+d.rank]]:[]),['应用方向',d.category],['实现与规范',d.stack],['资料状态',d.status],...(d.github?[['GitHub',<External url={d.source}>{d.github}<ArrowUpRight size={14}/></External>],['Star 快照',d.stars.toLocaleString('en-US')],['仓库许可',d.license||'请查看项目的许可文件']]:[])].map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    {d.note&&<p className="fine">{d.note}</p>}
    {d.access&&<p className="warning">{d.access}</p>}
   </Tabs.Content>
   <Tabs.Content value="study">
    <h3>试着做一次</h3><p className="exercise">{d.exercise}</p>
    <h3>阅读时可以对照</h3>
    <div className="suggestions">{data.filter(x=>x.category===d.category&&x.id!==d.id).sort((a,b)=>Number(b.stack===d.stack)-Number(a.stack===d.stack)).slice(0,2).map(x=><button key={x.id} onClick={()=>open({type:'detail',d:x,from})}><Mark item={x}/>{x.name}<ChevronRight size={16}/></button>)}</div>
   </Tabs.Content>
  </Tabs.Root>
  {d.related.length>0&&<div className="chapter">{d.related.map(l=><External key={l.url} url={l.url}>{l.name}<ArrowUpRight size={15}/></External>)}</div>}
  <button className="brief-action" onClick={()=>brief(d)}>用这项资料生成 AI 任务书 <ArrowUpRight size={16}/></button><p className="timestamp">资料快照 {d.checked} · 练习为编辑建议</p>
  <div className="panel-actions">
   <External className="primary" url={d.url}>{primaryLabel(d)} <ArrowUpRight size={16}/></External>
   {d.source&&d.source!==d.url&&<External className="secondary" url={d.source}>{d.github&&<Github size={16}/>}{repoLabel(d)}</External>}
   <button className="secondary" onClick={()=>pick(d.id)} aria-pressed={selected}>{selected?<Check size={16}/>:<Plus size={16}/>}{selected?'取消对比':'加入对比'}</button>

  </div>
 </>
}
function Comparison({ids}){
 const rows=ids.map(byId)
 return <><Title title="项目对比" subtitle="从使用场景、技术和资料状态，判断各自适合解决什么问题。"/>
  <div className="tableview" role="region" aria-label="逐项对比">
   <table><thead><tr><th>项目</th>{rows.map(x=><th scope="col" key={x.id}><Mark item={x}/><b>{x.name}</b></th>)}</tr></thead>
   <tbody>{[['适用方向','category'],['应用重点','description'],['实现与规范','stack'],['状态','status'],['使用说明','note'],['练习','exercise']].map(([label,key])=><tr key={key}><th scope="row">{label}</th>{rows.map(x=><td key={x.id} data-name={x.name}>{x[key]||x.license||'详见项目说明'}</td>)}</tr>)}
   <tr><th scope="row">访问</th>{rows.map(x=><td key={x.id} data-name={x.name}><External url={x.url}>文档<ArrowUpRight size={15}/></External>{x.source&&<External url={x.source}>{repoLabel(x)}<ArrowUpRight size={15}/></External>}</td>)}</tr></tbody></table>
  </div></>
}
export function Panels(props){
 const {modal,open,close,restore,download}=props
 const path=modal?.path
 return <Dialog.Root open={!!modal} onOpenChange={v=>{if(!v)close()}}><Dialog.Portal>
  <Dialog.Overlay className="shade"/>
  <Dialog.Content aria-modal="true" className={'panel '+(modal?.type==='compare'?'wide':'')} onCloseAutoFocus={restore}>
   <Dialog.Close aria-label="关闭弹窗" className="icon dismiss"><X size={20}/></Dialog.Close>
   <div className="panel-content" key={modal?.type+(modal?.d?.id||'')}>
    {modal?.type==='detail'&&<Details {...props}/>}
    {modal?.type==='compare'&&<Comparison {...props}/>}
    {path&&<><Title title={path.title} subtitle={path.desc}/><ol className="steps">{path.ids.map((id,i)=><li key={id}><button onClick={()=>open({type:'detail',d:byId(id),from:modal})}><Mark item={byId(id)}/><span><b>{i+1}. {byId(id).name}</b><small>{path.steps[i]}</small></span><ChevronRight size={18}/></button></li>)}</ol></>}
    {modal?.type==='about'&&<><Title title="关于形序" subtitle="给设计师和开发者的全球设计系统索引。"/>
     <div className="info">
     <h3>收录范围</h3>
     <p>{curated.length} 项精选包括原有 60 项与新增的 AI、组件、动效、图形等资料。另保留中国 200 条与原「全球」200 条，合计 333 个不同网址。海外沿用原全球组，可能包括中国团队。原序和评分仅供查找，分类与练习由本站补充。</p>
     <h3>怎样阅读 GitHub 数据？</h3>
     <p>{pretty(indexed.rows.length)} 个公开仓库来自 {indexed.topics.length} 组关键词和主题，另合并 {indexed.seedCount} 个精选关联仓库，按仓库 ID 去重。项目库与精选有重叠，含归档、偏题、未确认许可的仓库。Stars 反映关注度。可用在线搜索继续查找，相关网站与源码需自行核实许可及维护状态。</p>
     <h3>AI 工作台</h3><p>任务书在浏览器本地按规则生成。填写的项目内容不会发给模型。GitHub 在线检索仅在主动点击时发送检索词。</p>
     <h3>收藏和下载</h3>
     <p>收藏只保存在当前浏览器与站点。切换域名或设备时不会同步。下载的文件可以用 Markdown 编辑器打开。</p>
     <h3>设计与来源</h3>
     <p>网站参考 <External url="https://developer.apple.com/design/">Apple Design</External>，使用 Radix UI、Fuse.js、Lucide 和 Simple Icons。封面是本站插图，商标用于识别所属项目。<External url={git}>网站源码 <ArrowUpRight size={14}/></External></p>
     </div></>}
    {modal?.type==='download'&&<><Title title="下载资料" subtitle="保存 Markdown 清单，或用 JSON 数据继续整理。"/><div className="downloads">{[['全部设计资源',data.length+' 条 · 精选与原库，含练习','all'],['中国与海外原库','400 条 · 原序和原评分 · JSON','legacy'],['GitHub 项目索引',pretty(indexed.rows.length)+' 个仓库 · JSON','index'],['我的收藏',props.favorites.length+' 项 · 当前浏览器','favorites'],['GitHub 热榜','20 个仓库 · '+trending.date,'chart'],['结构化目录',data.length+' 条 · JSON 格式','json']].map(([title,label,key])=><button key={key} onClick={()=>download(key)} disabled={key==='favorites'&&!props.favorites.length}><span><b>{title}</b><small>{label}</small></span><Download size={19}/></button>)}</div></>}
   </div>
  </Dialog.Content></Dialog.Portal></Dialog.Root>
}
