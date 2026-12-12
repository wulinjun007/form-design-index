import React from 'react'
import marks from './marks.json'
import { Bookmark,Check,Plus,ArrowUpRight,Github,Code2 } from 'lucide-react'
import {repoLabel,primaryLabel} from './catalog'

export function SymbolMark({item:d}){
 if(d.group)return <strong className="numeral">{d.mark}</strong>
 if(d.id>=101)return <strong className="wordmark">{d.name}</strong>
 if(d.id===3)return <span className="ms"><i/><i/><i/><i/></span>
 if(d.id===4)return <svg viewBox="0 0 48 48" fill="currentColor"><path d="M4 4h15L4 44zM29 4h15v40zM24 19l10 25h-7l-3-8h-7z"/></svg>
 if(d.id===1)return <b className="ibm">IBM</b>
 if(d.id===2)return <svg viewBox="0 0 64 64" fill="currentColor"><path fillRule="evenodd" d="M32 2a30 30 0 1 1 0 60 30 30 0 0 1 0-60Zm0 4a26 26 0 1 0 0 52 26 26 0 1 0 0-52Z"/><path d="M14 15h36v34H14zM16 17l16 30 16-30" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/></svg>
 if(d.id===8)return <strong>GOV.UK</strong>
 if(d.id===36)return <b className="tmark">T</b>
 if(d.id===60)return <svg viewBox="0 0 64 64" fill="currentColor"><path d="M13 11C24 4 40 4 51 11Q45 9 32 16Q19 9 13 11M10 14Q18 14 27 21Q7 43 13 52Q-4 34 10 14M54 14Q46 14 37 21Q57 43 51 52Q68 34 54 14M15 54Q12 45 32 28Q52 45 49 54Q32 67 15 54"/></svg>
 return marks[d.id]?<svg viewBox="0 0 24 24" fill="currentColor"><path d={marks[d.id]}/></svg>:<strong>{d.mark}</strong>
}
export function Mark({item:d}){return <span className={'mini m'+d.id} aria-hidden style={{'--color':d.color}}>{d.id>=101?<strong>{d.mark}</strong>:<SymbolMark item={d}/>}</span>}
export function Cover({item:d}){return <span aria-hidden className={'poster p'+d.id+' theme'+(d.id%5)} style={{'--color':d.color}}>
 <span className="pattern"><i/><i/><i/><i/></span>
 <span className="emblem"><SymbolMark item={d}/></span>
 </span>}
export function External({url,children,...props}){return <a href={url} rel="noreferrer noopener" target="_blank" {...props}>{children}</a>}
export function Save({d,saved,save}){
 return <button className={'save icon '+(saved?'on':'')} aria-pressed={saved} onClick={()=>save(d.id)} aria-label={(saved?'取消收藏 ':'收藏 ')+d.name} title={saved?'取消收藏':'收藏'}><Bookmark size={18} fill={saved?'currentColor':'none'}/></button>
}
export function Resource({d,open,saved,save,picked,pick}){
 const detail=()=>open({type:'detail',d})
 return <article data-resource={d.id} className="resource">
  <button className="cover" aria-label={'查看 '+d.name+' 详情'} onClick={detail}><Cover item={d}/></button>
  <Save {...{d,saved,save}}/>
  <div className="caption">
   <span className="card-org">{d.group&&d.group+' #'+d.rank+' · '}{d.org} · {d.category}</span>
   <h3><button onClick={detail}>{d.name}<ArrowUpRight size={18}/></button></h3>
   <p>{d.description}</p>
   {['原站待确认','旧仓库归档','实现维护中','源码可见','许可需区分'].includes(d.status)&&<small>{d.status}</small>}
  </div>
  <div className="card-links">
   <External url={d.url}>{primaryLabel(d)}<ArrowUpRight size={14}/></External>
   {d.source&&d.source!==d.url&&<External url={d.source}>{d.github?<Github size={15}/>:<Code2 size={16}/>}{repoLabel(d)}</External>}
   <button aria-label={(picked?'取消对比 ':'对比 ')+d.name} aria-pressed={picked} onClick={()=>pick(d.id)}>{picked?<Check size={16}/>:<Plus size={16}/>}{picked?'已选':'对比'}</button>
  </div>
 </article>
}
