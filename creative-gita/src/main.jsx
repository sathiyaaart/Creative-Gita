import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
import './style.css'
import course from './course.json'
import {intro,studies} from './studies.js'
import Study from './Study'

const elements=course.data.map(([name,color,cats])=>({name,color,cats:cats.split('|')}))
const num=i=>String(i+1).padStart(2,'0')
const art='/arthome'
const path=(...indices)=>[art,...indices].join('/')
const activeRoute=()=>location.hash.slice(1)||'/'
const completedKey='gita.studies.1'
function readDone(){
 try{const stored=JSON.parse(localStorage.getItem(completedKey))
 return Array.isArray(stored)?stored:[]}catch{return []}
}
function Spectrum(){
 return <div className="spectrum" aria-hidden="true">{elements.map(e=><i key={e.name} style={{background:e.color}}/>)}</div>
}
function Grid(){
 return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">{[0,1,2,3].map(i=><rect x={i%2*9+1} y={Math.floor(i/2)*9+1} width="5" height="5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.5" key={i}/>)}</svg>
}
function Home(){
 return <main className="hero">
   <picture><source media="(max-aspect-ratio: 4/5)" srcSet="/portrait.webp"/><img fetchPriority="high" alt="" src="/studio.webp"/></picture>
   <div className="lockup">
    <h1><span>The Creative</span>Gita</h1>
    <Spectrum/>
    <p>The Art Direction Framework for the AI Era</p>
    <a href="#/arthome" className="cta"><Grid/>ArtHome</a>
   </div>
 </main>
}
function Header({back,label,done}){
 return <header>
   <a className="wordmark" href="#/">Gita<Spectrum/></a>
   <a className="back" href={'#'+back}>{label==='ArtHome'?<Grid/>:null}{label}</a>
   <span className="count">{done.length} / 100 <span>studies done</span></span>
 </header>
}
function Index({done}){
 const [active,set]=useState(0)
 const item=elements[active]
 const next=elements.flatMap((e,i)=>e.cats.map((c,j)=>path(i,j))).find(p=>!done.includes(p))
 return <main className="inside" style={{'--tone':item.color}}>
  <Header back="/" label="Cover" done={done}/>
  <div className="split directory">
    <section className="lead">
      <div className="eyebrow">ArtHome</div>
      <h1>Seven elements</h1>
      <p>Learn to direct an image, from the first idea to the final frame. Choose an element to try a visual experiment.</p>
      <Study small key={active} index={active}/>
      {done.length>0&&next&&<a className="textBtn" href={'#'+next}>Continue learning</a>}
    </section>
    <section className="rows" aria-label="Elements">{elements.map(({name,color,cats},i)=>{
      const progress=cats.filter((c,j)=>done.includes(path(i,j))).length
      return <a className="element row" key={name} href={'#'+path(i)} style={{'--swatch':color}} onFocus={()=>set(i)} onMouseEnter={()=>set(i)}>
       <small>{num(i)}</small><i style={{background:color}}/>{name}<span>{progress?progress+' / ':''}{cats.length} studies</span>
      </a>})}
    </section>
  </div>
 </main>
}
function Element({i,done}){
 const [query,search]=useState('')
 const {name,cats,color}=elements[i]
 const list=cats.map((c,j)=>({c,j})).filter(({c})=>c.toLowerCase().includes(query.toLowerCase().trim()))
 return <main className="inside" style={{'--tone':color}}>
  <Header back={art} label="ArtHome" done={done}/>
  <div className="split">
   <section className="lead">
    <div className="eyebrow">Element {num(i)} / 07</div>
    <h1>{name}</h1><p>{intro[i]}</p>
    <Study index={i}/>
   </section>
   <section className="rows topics" aria-label="Studies">
    <div className="toolbar"><h2>Studies</h2><input aria-label={'Search '+name+' studies'} type="search" placeholder="Search studies" value={query} onChange={e=>search(e.target.value)}/></div>
    {list.map(({c,j})=><a className="row" key={c} href={'#'+path(i,j)}><small>{num(j)}</small>{c}
      {done.includes(path(i,j))?<span className="tick" aria-label="Completed">✓</span>:course.lessons[i+'.'+j]&&<span>10 principles</span>}
    </a>)}
    {!list.length&&<p>No matching study. <button className="textBtn" onClick={()=>search('')}>Clear search</button></p>}
   </section>
  </div>
 </main>
}
function Copy(){
 const [status,set]=useState('Copy study link')
 return <button className="textBtn" onClick={async()=>{
   try{await navigator.clipboard.writeText(location.href);set('Link copied')}catch{set('Select link below')}
 }}><span aria-live="polite">{status}</span>{status.startsWith('Select')&&<span className="url">{location.href}</span>}</button>
}
const challenges=[
 'Sketch the first idea you had, cross it out and make two more from a different point of view.',
 'Close your eyes and decide where the light lands. Draw that patch first, then build the scene around it.',
 'Combine a door with a musical instrument. Use one feature of each so both are easy to recognise.',
 'Draw a hinge that becomes a bird in three steps. Keep one edge identical throughout.',
 'In a world where doors open onto memories, choose one detail that reveals the rule.',
 'Show hesitation through a half-open door. Decide how much of the other side to reveal.',
 'Draw the scene with only two shapes and one shadow. Keep the location readable.',
 'Sketch the door from the perspective of a visitor, a pet and the building itself.',
 'Combine your best location with your most unusual viewpoint. Remove a detail if the two ideas compete.',
 'Write a one-sentence visual intention. Generate three variations and explain which detail serves that intention best.',
 'Increase only the space between groups. Notice the smallest gap that changes the count.',
 'Keep the spacing even and make four dots a different size. Can you see the set at a glance?',
 'Move the dots to suggest the outline of a triangle. Remove two and test whether the triangle survives.',
 'Arrange the dots in two crossing arcs. See if the eye continues along each arc at the intersection.',
 'Cut the dots out of a solid square. Look for the moment when the gaps become the subject.',
 'Make three sets of dots move in different directions. Freeze them and compare the grouping.',
 'Arrange the dots to suggest two overlapping squares. Ask a viewer what shapes they see first.',
 'Reflect six dots across a vertical axis. Displace one and notice what breaks the pairing.',
 'Draw a fine boundary around each set. Move one dot close to an adjacent set but keep it inside its boundary.',
 'Join distant dots with lines. Check whether the links overpower their closeness to nearby dots.'
]
function Lesson({i,j,k,done,toggle}){
 const group=elements[i],topic=group.cats[j],base=path(i,j),list=course.lessons[i+'.'+j]
 const principle=list?.[k]
 const next=j+1<group.cats.length?path(i,j+1):i<6?path(i+1,0):art
 const complete=done.includes(base)
 return <main className="inside" style={{'--tone':group.color}}>
  <Header back={principle?base:path(i)} label={principle?topic:group.name} done={done}/>
  <div className="split reading">
   <section className="lead">
    <div className="eyebrow">{group.name} &nbsp;/&nbsp; {principle?'Principle '+num(k):'Study '+num(j)}</div>
    <h1>{principle?.[0]||topic}</h1>
    {principle&&<p className="definition">{principle[1]}</p>}
    <Study small index={i}/>
   </section>
   <section className="brief">
    <h2>Try it</h2>
    <p>{principle?challenges[(i===6?10:0)+k]:studies[i][j]}</p>
    <h3>Review your work</h3>
    <p className="review">Show both versions without explaining the idea. Ask what stood out first. Which choice brought the image closer to your intention?</p>
    {principle?<div className="actions"><a className="cta" href={'#'+(k<9?path(i,j,k+1):base)}>{k<9?'Next principle':'Return to study'}</a><Copy/></div>:<>
    <div className="actions">
     <button className="cta" aria-pressed={complete} onClick={()=>toggle(base)}>{complete?'✓  Completed':'Mark complete'}</button>
     <a className="textBtn" href={'#'+next}>{next===art?'ArtHome':'Next study'}</a>
     <Copy/>
    </div>
    {list&&<div className="principles"><h2>Ten principles</h2>{list.map(([title],n)=><a key={title} className="row" href={'#'+path(i,j,n)}><small>{num(n)}</small>{title}</a>)}</div>}
    </>}
    <a className="homeLink" href="#/arthome"><Grid/>ArtHome</a>
   </section>
  </div>
 </main>
}
function parse(route){
 const [name,...bits]=route.slice(1).split('/')
 const [i,j,k]=bits.map(Number)
 if(name!=='arthome'||bits.length>3||bits.some(b=>!/^\d{1,2}$/.test(b))||(bits.length&&!elements[i])||(bits.length>1&&!elements[i].cats[j])||(bits.length===3&&k>9))return {}
 return {i,j,k,valid:true}
}
function App(){
 const [route,show]=useState(activeRoute)
 const [done,save]=useState(readDone)
 const page=useRef(null),veil=useRef(null)
 const {i,j,k,valid}=parse(route)
 const title=course.lessons[i+'.'+j]?.[k]?.[0]||elements[i]?.cats[j]||elements[i]?.name||(valid?'ArtHome':'')
 useEffect(()=>{document.title=title?title+' · The Creative Gita':'The Creative Gita — Art Direction for the AI Era'},[title])
 useEffect(()=>{
   const opening=document.querySelector('#opening')
   const hero=document.querySelector('.hero img')
   const reduced=matchMedia('(prefers-reduced-motion: reduce)')
   const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
   Promise.race([delay(1800),Promise.allSettled([document.fonts.ready,hero?.decode(),delay(720)])]).then(()=>{
     opening.style.opacity=0
     document.body.classList.add('ready')
     setTimeout(()=>opening.remove(),300)
   })
   let swap,end
   function move(){
     clearTimeout(swap);clearTimeout(end)
     const wipe=veil.current
     const update=()=>{
       flushSync(()=>show(activeRoute()))
       window.scrollTo(0,0)
       page.current.focus({preventScroll:true})
     }
     if(reduced.matches){wipe.className='wipe';update();return}
     wipe.className='wipe'
     void wipe.offsetWidth
     wipe.classList.add('moving')
     swap=setTimeout(update,462)
     end=setTimeout(()=>wipe.className='wipe',870)
   }
   window.addEventListener('hashchange',move)
   return ()=>{window.removeEventListener('hashchange',move);clearTimeout(swap);clearTimeout(end)}
 },[])
 function toggle(p){
   const updated=done.includes(p)?done.filter(a=>a!==p):[...done,p]
   save(updated)
   try{localStorage.setItem(completedKey,JSON.stringify(updated))}catch{}
 }
 return <>
  <div className="page" tabIndex="-1" ref={page}>
  {!valid?<Home/>:i===undefined?<Index done={done}/>:j===undefined?<Element key={route} i={i} done={done}/>:<Lesson key={route} {...{i,j,k,done,toggle}}/>}
  </div>
  <div ref={veil} className="wipe" aria-hidden="true">{elements.map((e,n)=><i key={e.name} style={{'--n':n}}/>)}</div>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
