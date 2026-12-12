import React,{useEffect,useState,useMemo,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Bookmark,Download,Search,X,ArrowRight,ChevronDown,Check,LayoutGrid,List,Github,ArrowUpRight,Star,SlidersHorizontal,Sun,Moon,Menu,ChevronUp,Layers,PanelTop,Gamepad2,Braces,ScanSearch} from 'lucide-react'
import Fuse from 'fuse.js'
import {curated,legacy,indexed,pretty,matchRepo,data,order,categories,statuses,byId,trending,markdown,chartMD,paths} from './catalog'
import {Resource,External,Mark} from './Covers'
import {Panels} from './Panels'
import stackArt from './stack.webp'
import wheelArt from './wheel.webp'
import './style.css'
import './expansion.css'
import {Explorer,Studio} from './Workspace'

const prefKey='form-index:favorites:v1'
const themeKey='form-index:theme'
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function store(key,v){try{localStorage.setItem(key,JSON.stringify(v));return true}catch{return false}}
const searcher=new Fuse(data,{keys:['name','aliases','org','region','stack','category','description','tags','github','exercise'],threshold:.235,ignoreLocation:true})
const sorts={rank:'推荐排序',name:'名称 A–Z',stars:'GitHub Star',latest:'最新收录'}
const pages={explore:'设计资源',repos:'GitHub 项目',studio:'AI 工作台',routes:'学习路线',github:'热榜'}
const shelfNames={all:'全部资源',chosen:'编辑精选',cn:'中国 200',global:'海外 200'}
const catNames={'AI 设计':'AI 去模板','组件框架':'组件库','规范工具':'规范与工具','2D':'2D 图形','3D':'3D 空间','图标字体':'图标与字体'}
const synonyms={'组件库':'组件框架','规范库':'规范工具','去ai味':'AI 设计','动画':'动效','三维':'3D','二维':'2D'}
const searchable=data.map(d=>[d.name,d.aliases,d.org,d.category,catNames[d.category],d.region,d.stack,d.description,d.github,d.tags.join(' '),d.exercise,d.url,d.group&&d.group+d.rank].join(' ').toLowerCase())
function lookup(term){
 if(!term)return data
 if(synonyms[term.replace(/\s+/g,'')])return data.filter(d=>d.category===synonyms[term.replace(/\s+/g,'')])
 const words=term.split(/\s+/)
 const hits=data.filter((d,i)=>words.every(w=>searchable[i].includes(w)))
 return hits.length?hits.sort((a,b)=>Number(b.name.toLowerCase()===term)-Number(a.name.toLowerCase()===term)||rank(a)-rank(b)):searcher.search(term,{limit:50}).map(r=>r.item)
}
const rank=d=>order.includes(d.id)?order.indexOf(d.id):d.id+100
const params=new URLSearchParams(location.search)
const item=byId(params.get('item'))
const repo='https://github.com/wulinjun007/form-design-index'
function Brand(){
 return <a className="brand" href="#top" aria-label="形序首页"><svg width="33" height="33" viewBox="0 0 40 40" aria-hidden><defs><linearGradient id="topblue" x1="0" y1="0" x2="1" y2=".8"><stop stopColor="#46ccff"/><stop offset="1" stopColor="#0062f7"/></linearGradient></defs>{[10,5,0].map((y,i)=><path key={y} transform={'translate(0 '+y+')'} fill={['#5339dc','#2785ff','url(#topblue)'][i]} stroke="var(--surface)" strokeWidth="1.15" d="M17 3q3-1.6 6 0l14 7.6q3 1.9 0 3.8L23 22q-3 1.6-6 0L3 14.4q-3-1.9 0-3.8Z"/>)}</svg>形序</a>
}
function Chart(){
 return <section className="shell section chart" id="github">
  <div className="row"><h2><Github size={27}/>GitHub 热榜</h2><External className="more" url={trending.url}>查看原榜 <ArrowUpRight size={16}/></External></div>
  <p className="sub">设计系统主题下，获星最多的 20 个公开仓库。{trending.date} 快照。</p>
  <details><summary>检索范围和排序方法</summary><p>使用 <code>{trending.query}</code>，共找到 {trending.total.toLocaleString('en-US')} 项，按 Star 数量降序取前 20。主题由项目自行标记，可能包含后端架构等其他方向。Star 反映关注度，精选目录另按用途整理。</p></details>
  <ol className="chart-list">{trending.rows.map(row=>{
   return <li key={row.repo}>
    <External url={row.url}><span className="rank">{String(row.rank).padStart(2,'0')}</span><span><b>{row.repo}<ArrowUpRight size={15}/></b><small>{row.use}</small></span><span className="stars"><Star size={16}/>{row.stars.toLocaleString('en-US')}</span></External>
   </li>
  })}</ol>
 </section>
}
function Routes({open}){
 return <section className="shell section routes" id="routes"><h2>学习路线</h2><p className="sub">选一个问题，沿着四个项目依次练习。</p><div className="path-grid">
  {paths.map((path,i)=>{const Icon=[Braces,Layers,Gamepad2,PanelTop,PanelTop,Braces,Layers,Gamepad2][i];return <button key={path.title} onClick={()=>open({type:'route',path})}><Icon size={30}/><h3>{path.title}</h3><p>{path.desc}</p><div>{path.ids.map(id=><Mark item={byId(id)} key={id}/>)}<span className="round"><ArrowRight size={20}/></span></div></button>})}
 </div></section>
}
function App(){
 const [viewPage,setPage]=useState(Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'explore')
 const [q,setQ]=useState(params.get('q')||''),[cat,setCat]=useState(categories.includes(params.get('category'))?params.get('category'):'全部')
 const [status,setStatus]=useState(statuses.includes(params.get('status'))?params.get('status'):statuses[0])
 const [sort,setSort]=useState(Object.hasOwn(sorts,params.get('sort'))?params.get('sort'):'rank')
 const [github,setGithub]=useState(params.get('github')==='1')
 const [scope,setScope]=useState(Object.hasOwn(shelfNames,params.get('scope'))?params.get('scope'):'all')
 const [repoQ,setRepoQ]=useState(params.get('repo')||'')
 const [custom,setCustom]=useState([])
 const [rules,setRules]=useState([0,1,2,3,4]),[excluded,setExcluded]=useState([])
 const [project,setProject]=useState(''),[scenario,setScenario]=useState('产品网站')
 const [layout,setLayout]=useState(['cn','global'].includes(scope)?'list':'grid'),[limit,setLimit]=useState(12)
 const [favorites,setFav]=useState(()=>{const f=read(prefKey,[]);return Array.isArray(f)?[...new Set(f.filter(x=>typeof x==='number'&&byId(x)))]:[]})
 const [saved,setSaved]=useState(false),[ids,setIds]=useState([])
 const [modal,setModal]=useState(item?{type:'detail',d:item}:null),[toast,setToast]=useState('')
 const [menu,setMenu]=useState(false),[night,setNight]=useState(()=>read(themeKey,false)===true)
 const [filters,setFilters]=useState(false)
 const input=useRef(null),opener=useRef(null),filterEl=useRef(null),top=useRef(null),nav=useRef(null)
 const repoHits=useMemo(()=>q.trim()?matchRepo(q).length:0,[q])
 const list=useMemo(()=>{
  const term=q.trim().toLowerCase()
  const matches=lookup(term)
  const result=matches.filter(d=>(scope==="all"||(scope==="chosen"?!d.group:d.group===(scope==="cn"?"中国":"海外")))&&(!saved||favorites.includes(d.id))&&(cat==='全部'||cat===d.category)&&(status===statuses[0]||status===d.status)&&(!github||d.github))
  if(sort==='name')result.sort((a,b)=>a.name.localeCompare(b.name,'en'))
  if(sort==='stars')result.sort((a,b)=>(b.stars??-1)-(a.stars??-1))
  if(sort==='latest')result.sort((a,b)=>b.id-a.id)
  if(sort==='rank'&&!term)result.sort((a,b)=>rank(a)-rank(b))
  return result
 },[q,cat,status,sort,saved,favorites,github,scope])
 const active=q.trim()||cat!==categories[0]||status!==statuses[0]||github
 const inCollection=viewPage==='explore'
 useEffect(()=>{document.documentElement.dataset.theme=night?'dark':'light';store(themeKey,night)},[night])
 useEffect(()=>{setLimit(12)},[q,cat,sort,status,github,saved,scope])
 useEffect(()=>{if(toast){const id=setTimeout(()=>setToast(''),2700);return()=>clearTimeout(id)}},[toast])
 useEffect(()=>{
  const p=new URLSearchParams()
  if(inCollection){
   if(scope!=='all')p.set('scope',scope)
   if(q)p.set('q',q)
   if(cat!=='全部')p.set('category',cat)
   if(status!==statuses[0])p.set('status',status)
   if(sort!=='rank')p.set('sort',sort)
   if(github)p.set('github','1')
  }
  if(viewPage==='repos'&&repoQ)p.set('repo',repoQ)
  if(modal?.d)p.set('item',modal.d.id)
  const hash=inCollection?(location.hash==='#explore'?'#explore':''):'#'+viewPage
  try{history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+hash)}catch{}
 },[q,cat,status,sort,github,modal,viewPage,scope,repoQ])
 useEffect(()=>{
  const keyboard=e=>{
   if(e.key==='Escape'){setFilters(false);setMenu(false)}
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!modal){e.preventDefault();go('explore');requestAnimationFrame(()=>input.current?.focus({preventScroll:true}))}
  }
  function outside(e){if(!filterEl.current?.contains(e.target))setFilters(false);if(!nav.current?.contains(e.target))setMenu(false)}
  function update(){const k=location.hash.slice(1);setPage(Object.hasOwn(pages,k)?k:'explore');setMenu(false);setSaved(false);setModal(null);if(k==='explore')requestAnimationFrame(()=>top.current?.scrollIntoView());else if(k!=='main')window.scrollTo(0,0)}
  window.addEventListener('keydown',keyboard);window.addEventListener('pointerdown',outside);window.addEventListener('hashchange',update)
  return()=>{window.removeEventListener('keydown',keyboard);window.removeEventListener('pointerdown',outside);window.removeEventListener('hashchange',update)}
 },[modal,saved])
 useEffect(()=>{
  if(location.hash==='#explore'&&!modal)requestAnimationFrame(()=>top.current?.scrollIntoView())
 },[])
 function go(k,saveView=false){
  setToast('')
  if(k==='explore'&&viewPage==='explore'&&!saveView&&!saved&&location.hash==='#explore')history.replaceState(null,'',location.pathname+location.search)
  if(k!==viewPage||saved!==saveView){try{history.pushState(null,'',location.pathname+(saveView||k==='explore'?'':'#'+k))}catch{}}
  setPage(k);setSaved(saveView);setMenu(false);setFilters(false)
  if(saveView||saved)reset()
  window.scrollTo({top:0,behavior:'instant'})
 }
 function shelf(k){reset();setScope(k);setLimit(12);setLayout(['cn','global'].includes(k)?'list':'grid');search()}
 function browse(str){setRepoQ(str);go('repos')}
 function brief(d){
  const next=[...custom]
  if(!next.some(x=>x.url===d.url))next.push(d)
  setCustom(next);setModal(null);go('studio')
  const mapped={'3D':'3D 展厅','2D':'2D 游戏','动效':'交互动效','组件框架':'组件库'}[d.category]
  if(mapped&&!project&&!custom.length){setScenario(mapped);setExcluded([])}
 }
 function reset(){setScope('all');setStatus(statuses[0]);setCat('全部');setQ('');setSort('rank');setGithub(false);setFilters(false)}
 function open(value){
  setToast('')
  if(!modal)opener.current=menu?nav.current.querySelector('.mobile'):document.activeElement
  setMenu(false);setModal(value)
  if(modal)requestAnimationFrame(()=>{const panel=document.querySelector('.panel-content');if(panel)panel.scrollTop=0;document.querySelector('.dismiss')?.focus()})
 }
 function restore(e){e.preventDefault();const el=opener.current;if(el?.isConnected&&el.getClientRects().length)el.focus({preventScroll:true});else document.querySelector('.brand')?.focus({preventScroll:true})}
 function save(id){
  const was=favorites.includes(id)
  const next=was?favorites.filter(x=>x!==id):[...favorites,id]
  setFav(next)
  setToast(!store(prefKey,next)?'浏览器限制存储，收藏仅本次有效':was?'已移除收藏':'已加入我的收藏')
 }
 function pick(id){
  if(ids.includes(id))setIds(ids.filter(x=>x!==id))
  else if(ids.length===3)setToast('一次最多对比 3 项，请先移除一项')
  else setIds([...ids,id])
 }
 async function share(id){
  const address=location.protocol==='file:'?('https://wulinjun007.github.io/form-design-index/?item='+id):location.origin+location.pathname+'?item='+id
  try{await navigator.clipboard.writeText(address);setToast('项目链接已复制')}catch{window.prompt('复制项目链接',address)}
 }
 function download(key){
  const content=key==='legacy'?JSON.stringify(legacy,null,2):key==='index'?JSON.stringify(indexed):key==='chart'?chartMD():key==='json'?JSON.stringify(data,null,2):markdown(key==='favorites'?data.filter(d=>favorites.includes(d.id)):data)
  const name={legacy:'原始双库400.json',index:'GitHub项目索引.json',chart:'GitHub热榜20.md',all:'全球设计资源.md',favorites:'我的收藏.md',json:'全球设计资源.json'}[key]
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([content],{type:['index','legacy','json'].includes(key)?'application/json':'text/markdown;charset=utf-8'}))
  a.download='形序-'+name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }
 function search(){requestAnimationFrame(()=>top.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))}
 const searchField=<form role="search" onSubmit={e=>{e.preventDefault();search()}}><Search size={23}/><input type="search" id="search" aria-label="搜索设计系统" maxLength={128} placeholder="搜索规范、组件、动效或 GitHub 项目" ref={input} value={q} onChange={e=>{setQ(e.target.value)}}/>{q?<><button type="button" className="icon" aria-label="清除搜索" onClick={()=>{setQ('');input.current.focus()}}><X size={18}/></button><button className="round blue" aria-label="查看搜索结果"><ArrowRight size={19}/></button></>:<button type="button" className="key" onClick={()=>input.current.focus()} aria-label="聚焦搜索">{/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl'} K</button>}</form>
 return <div className={ids.length?'app comparing':'app'} id="top">
  <a className="skip" href="#main">跳到核心内容</a>
  <header className="topbar" ref={nav}><div className="shell navbar">
   <div onClick={e=>{e.preventDefault();reset();go('explore')}}><Brand/></div>
   <nav className={menu?'open':''} aria-label="主导航">{Object.entries(pages).map(([k,name])=><a key={k} href={'#'+k} aria-current={viewPage===k&&!saved?'page':undefined} onClick={e=>{e.preventDefault();go(k)}}>{name}</a>)}<button onClick={()=>open({type:'about'})}>关于</button></nav>
   <div className="utilities">
    <button title={night?'浅色模式':'深色模式'} aria-label={night?'浅色模式':'深色模式'} className="icon" onClick={()=>setNight(!night)}>{night?<Sun/>:<Moon/>}</button>
    <button className="icon" title="下载资料" aria-label="下载资料" onClick={()=>open({type:'download'})}><Download/></button>
    <button className="favorites" aria-label={'我的收藏 '+favorites.length} aria-pressed={saved} onClick={()=>go('explore',!saved)}><Bookmark fill={saved?'currentColor':'none'} size={17}/><span>我的收藏</span>{favorites.length>0&&<b>{favorites.length}</b>}</button>
    <button className="mobile icon" aria-expanded={menu} onClick={()=>setMenu(!menu)} aria-label={menu?'关闭菜单':'打开菜单'}>{menu?<X/>:<Menu/>}</button>
   </div>
  </div></header>
  <main id="main">
   {inCollection?<>{!saved?<section className="hero">
    <div className="artpiece left"><img src={stackArt} alt=""/></div><div className="artpiece right"><img src={wheelArt} alt=""/></div>
    <div className="hero-inner"><h1>全球设计系统<span>索引</span></h1>
     <p>从设计规范、组件库到动效、2D 与 3D</p>
     {searchField}
     <div className="suggest jump"><button onClick={()=>shelf('cn')}>中国 200</button><i/><button onClick={()=>shelf('global')}>海外 200</button><i/><button onClick={()=>browse(q)}><Github size={15}/> {pretty(indexed.rows.length)} 项目</button><i/><button onClick={()=>go('studio')}>AI 工作台 <ArrowRight size={14}/></button></div>
    </div>
   </section>:<div className="shell saved-head"><button className="back" onClick={()=>go('explore')}>返回全部资源</button><h1>我的收藏</h1>{searchField}</div>}
   <section className="shell library" id="explore" ref={top}>
    <div className="row toolbar"><h2 aria-live="polite">{active?'搜索结果':saved?'已收藏':scope==='cn'?'中国原库':scope==='global'?'海外原库':shelfNames[scope]}<small>{list.length}</small></h2>
    <div className="controls">
     {!saved&&<label className="sort source-picker">{scope==='all'?'资源范围':shelfNames[scope]}<ChevronDown size={15}/><select aria-label="资源范围" value={scope} onChange={e=>{setScope(e.target.value);setLimit(12);setLayout(['cn','global'].includes(e.target.value)?'list':'grid')}}>{Object.entries(shelfNames).map(([k,n])=><option key={k} value={k}>{n} · {k==='all'?data.length:k==='chosen'?curated.length:200}</option>)}</select></label>}
     <div className="filter-anchor" ref={filterEl}>
     <button aria-expanded={filters} className={github||status!==statuses[0]?'enabled':''} onClick={()=>setFilters(!filters)}><SlidersHorizontal size={16}/>筛选</button>
     {filters&&<div className="popover">
      <label><input type="checkbox" checked={github} onChange={e=>setGithub(e.target.checked)}/>仅看 GitHub 项目</label>
      <span>源码与规范状态</span>
      {statuses.map(s=><button key={s} aria-pressed={s===status} onClick={()=>{setStatus(s);setFilters(false)}}>{s}{s===status&&<Check size={16}/>}</button>)}
      <button className="clear" onClick={()=>{setGithub(false);setStatus(statuses[0]);setFilters(false)}}>清除筛选</button>
     </div>}</div>
     <label className="sort">{sorts[sort]}<ChevronDown size={15}/><select aria-label="排序方式" value={sort} onChange={e=>setSort(e.target.value)}>{Object.entries(sorts).map(([key,value])=><option value={key} key={key}>{value}</option>)}</select></label>
     <div className="segments">{[LayoutGrid,List].map((Icon,i)=><button className="icon" key={i} aria-label={i?'列表视图':'卡片视图'} aria-pressed={layout===(i?'list':'grid')} onClick={()=>setLayout(i?'list':'grid')}><Icon size={17}/></button>)}</div>
    </div></div>
    <div className="categories" role="group" aria-label="资源类别">{categories.map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setCat(c)}>{catNames[c]||c}</button>)}</div>
    {scope!=='all'&&<div className="scope-info"><span>{scope==='chosen'?'原有 60 项与新增的 109 项设计实践。':scope==='cn'?'沿用原库中国组的顺序、名称和网址。':'沿用原库「全球」组，含中国团队，序号与评分保留原值。'}</span><button onClick={()=>shelf('all')}>全部资源 <X size={14}/></button></div>}
    {active&&<div className="applied">{[[q.trim()&&'“'+q.trim()+'”',()=>setQ('')],[github&&'GitHub',()=>setGithub(false)],[status!==statuses[0]&&status,()=>setStatus(statuses[0])]].map(([txt,remove],i)=>txt&&<button key={i} onClick={remove}>{txt}<X size={14}/></button>)}<button onClick={reset}>重置筛选</button></div>}
    {q.trim()&&!saved&&<button className="cross" onClick={()=>browse(q)}><Github size={18}/>{repoHits?'另有 '+pretty(repoHits)+' 个 GitHub 项目匹配':'在 GitHub 继续搜索'}<ArrowRight size={17}/></button>}
    {list.length?<><div className={'resources '+layout}>{list.slice(limit-12,limit).map(d=><Resource key={d.id} {...{d,open,save,pick,saved:favorites.includes(d.id),picked:ids.includes(d.id)}}/>)}</div>
     <div className="continuation">{list.length>12&&<><button className="secondary" disabled={limit===12} onClick={()=>{setLimit(limit-12);search()}}>上一页</button><select aria-label="资源页码" value={limit} onChange={e=>{setLimit(+e.target.value);search()}}>{Array.from({length:Math.ceil(list.length/12)},(_,i)=><option key={i} value={(i+1)*12}>{i+1} / {Math.ceil(list.length/12)}</option>)}</select></>}{list.length>limit?<button className="secondary" onClick={()=>{setLimit(limit+12);search()}}>下一页 <ArrowRight size={16}/></button>:<button className="secondary" onClick={()=>window.scrollTo(0,0)}>回到顶部 <ChevronUp size={17}/></button>}</div></>:<div className="empty"><ScanSearch size={36}/><h3>{saved&&!favorites.length?'还没有收藏的资源':'没有找到匹配的资源'}</h3><p>{saved&&!favorites.length?'点击项目右上角的书签即可收藏。':'试着缩短关键词，或清除已选的筛选条件。'}</p><button className="primary" onClick={()=>{reset();go('explore')}}>浏览全部资源</button></div>}
   </section></>:viewPage==='repos'?<Explorer {...{repoQ,setRepoQ,brief}}/>:viewPage==='studio'?<Studio {...{rules,setRules,excluded,setExcluded,custom,setCustom,project,setProject,scenario,setScenario,favorites,ids,setToast,go}}/>:viewPage==='github'?<Chart/>:<Routes open={open}/>}
  </main>
  <footer className="shell"><div><button onClick={()=>open({type:'about'})}>关于形序</button><External url={repo}>GitHub 源码 <ArrowUpRight size={14}/></External><button onClick={()=>open({type:'download'})}>下载清单</button></div><span>资料更新于 2026 年 12 月 13 日</span></footer>
  {!!ids.length&&<div className="tray"><strong>已选 {ids.length}/3</strong><div>{ids.map(id=><button key={id} aria-label={'移除 '+byId(id).name} onClick={()=>pick(id)}><Mark item={byId(id)}/><span>{byId(id).name}</span><X size={14}/></button>)}</div><button onClick={()=>setIds([])}>清空</button><button className="primary" disabled={ids.length<2} onClick={()=>open({type:'compare'})}>开始对比</button></div>}
  <Panels {...{modal,open,brief,close:()=>setModal(null),restore,download,share,pick,save,favorites,ids}}/>
  {toast&&<div className="toast" role="status">{toast}</div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>)
