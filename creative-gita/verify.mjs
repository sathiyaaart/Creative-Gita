import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {createRequire} from 'node:module'
const src=readFileSync('src/main.jsx','utf8').split("createRoot(document")[0]
const test=src.replace("import './style.css'","")+ `
import {renderToStaticMarkup} from 'react-dom/server'
const html=()=>renderToStaticMarkup(<App/>)
export {html,elements,studies,parse,course}
`
const result=await build({stdin:{contents:test,loader:'jsx',resolveDir:process.cwd()+'/src'},platform:'node',bundle:true,write:false,format:'cjs',external:['react','react-dom','react-dom/*']})
const mod={exports:{}}
Function('module','exports','require',result.outputFiles[0].text)(mod,mod.exports,createRequire(import.meta.url))
const {html,elements,studies,course}=mod.exports
global.location={hash:''}
let found=new Set(), sections=0, topics=0,principles=0
function visit(route){
 if(found.has(route))return
 found.add(route)
 location.hash=route
 const output=html()
 const parts=route.substring(2).split('/')
 assert(output.includes('<h1>'),route)
 if(parts.length===2){assert(output.includes('type="range"'));sections++}
 if(parts.length===3){topics++;assert(output.includes(studies[+parts[1]][+parts[2]].slice(0,10)))}
 if(parts.length===4){principles++;assert(output.includes(course.lessons[parts[1]+'.'+parts[2]][+parts[3]][1].slice(0,10)))}
 for(const match of output.matchAll(/href="(#[^"]+)"/g))visit(match[1])
}
elements.forEach((e,i)=>assert.equal(e.cats.length,studies[i].length))
visit('#/')
assert.deepEqual([found.size,sections,topics,principles],[129,7,100,20])
console.log('Rendered and followed internal links across',found.size,'pages,',sections,'interactive elements,',topics,'studies and',principles,'principles.')
