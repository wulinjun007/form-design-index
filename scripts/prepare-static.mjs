import {readFile,writeFile,cp,mkdir} from 'node:fs/promises'
import {markdown,data,trending,chartMD,indexed,curated,legacy} from '../src/catalog.js'
const notices=await readFile('public/THIRD_PARTY_NOTICES.txt','utf8')
const html=await readFile('dist/index.html','utf8')
await writeFile('dist/index.html',html.replace(/^[ \t]+$/gm,'').replace('</body>', '<!-- Third-party licenses\n'+notices.replaceAll('--','—').replace(/[ \t]+$/gm,'')+'\n--></body>'))
await writeFile('dist/catalogue.md',markdown(data))
await writeFile('dist/trending.md',chartMD())
await writeFile('dist/health.json',JSON.stringify({site:'form-design-index',version:'3.0.0',curated:curated.length,legacy:legacy.length,repositories:indexed.rows.length,topics:indexed.topics.length,entries:data.length,github:data.filter(d=>d.github).length,snapshot:trending.date})+'\n')
for(const [file,rows] of [['catalogue',data],['trending',trending],['legacy',legacy]]) await writeFile('dist/'+file+'.json',JSON.stringify(rows,null,2)+'\n')
await writeFile('dist/repositories.json',JSON.stringify(indexed)+'\n')
await mkdir('docs',{recursive:true})
await cp('dist','docs',{recursive:true})
await writeFile('docs/.nojekyll','')
