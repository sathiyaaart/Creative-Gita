import React,{useRef,useEffect,useState} from 'react'

const directions=[
  ['Association','What does the shape remind you of as the loops separate?','One mass','Two wings'],
  ['Geometry','Watch the silhouette as the same curved line becomes a corner.','Round','Square'],
  ['Hue','Find the point where the two sides of the ribbon compete for attention.','One hue','Opposites'],
  ['Roughness','Notice how a small irregularity changes the surface you imagine touching.','Silk','Stone'],
  ['Timing','Play the motion. Where do the dots bunch together as the speed changes?','Even pace','Eased'],
  ['Light direction','Move the brightest area and watch the solid seem to turn.','Left','Right'],
  ['Proximity','Find the moment when twelve dots become three groups of four.','Even','Grouped']
]
const {PI,sin,cos,pow,abs,sign}=Math
const tau=2*PI
const curve=(v,p)=>sign(v)*pow(abs(v),p)
const hues=[182,204,105,45,25,332,294]
function render(canvas,i,v,time){
 const ctx=canvas.getContext('2d')
 const size=Math.round(Math.min(2,window.devicePixelRatio||1)*canvas.clientWidth)
 if(!size)return
 if(canvas.width!==size)canvas.width=canvas.height=size
 const s=size/520
 ctx.setTransform(s,0,0,s,0,0)
 ctx.clearRect(0,0,520,520)
 ctx.translate(260,260)
 ctx.globalCompositeOperation='lighter'
 const col=(lum,opacity=1,h=hues[i])=>'hsla('+h+',96%,'+lum+'%,'+opacity+')'
 function dot(x,y,r,c){
   ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()
 }
 if(i===6){
  for(let y=0;y<2;y++)for(let x=0;x<6;x++){
   const gap=81-v*34
   dot((x-2.5)*gap+(Math.floor(x/2)-1)*81*v,(y-.5)*gap,18,col(70))
  }
 } else if(i===5){
  const x=380*(v-.5)
  ctx.beginPath();ctx.arc(0,0,192,0,tau)
  const g=ctx.createRadialGradient(x,-92,2,x*.36,-36,247)
  ;['#fff1fa','#ff84c2','#b82e71','#230922','#060407'].forEach((a,j)=>g.addColorStop([0,.18,.42,.8,1][j],a))
  ctx.fillStyle=g;ctx.fill()
  ctx.lineWidth=1.5;ctx.strokeStyle=col(66,.35);ctx.stroke()
  for(let k=0;k<29000;k++){
   const a=k*2.39996,r=191*Math.sqrt(k/29000)
   ctx.fillStyle=col(90,.04);ctx.fillRect(r*sin(a),r*cos(a),1,1)
  }
 } else if(i===4){
  const orbit=t=>tau*t-v*.95*sin(tau*t)-PI/2
  for(let k=0;k<36;k++){
   const t=orbit(k/36)
   dot(175*cos(t),175*sin(t),5,col(68,.64))
  }
  for(let k=80;k>=0;k--){
    const t=orbit(time-k/540)
    dot(175*cos(t),175*sin(t),18-k*.22,col(62,k?.033:1))
  }
 } else {
  ctx.rotate([-.42,-.32,-.55,0][i])
  for(let n=0;n<124;n++){
    const f=n/124,a=tau*f
    ctx.beginPath()
    for(let step=0;step<=240;step++){
      const t=step*tau/240
      let x,y
      if(i===0){
        x=(156+54*sin(a))*cos(t)
        y=(145+46*cos(a))*sin(t)*(1-v*1.28*Math.pow(sin(t),2))+36*sin(a+2*t)
      }else if(i===1){
        const p=1-.87*v,r=140+32*cos(a)
        x=curve(cos(t),p)*r+37*sin(a)
        y=curve(sin(t),p)*r+37*sin(a)
      }else if(i===2){
        x=157*cos(a)+72*cos(t)
        y=94*sin(2*a)+66*sin(t)
      }else{
        const b=f*PI,r=sin(b)*(170+25*sin(t*5+b*4)+v*(11*cos(32*t-7*b)+7*cos(19*t+37*b)+8*sin(16*t+8*b)))
        x=r*cos(t);y=182*cos(b)+r*sin(t)*.29
      }
      if(step===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
    }
    ctx.strokeStyle=col(61,.24+.19*cos(3*a+.9),i===2?hues[2]+v*90*(1-cos(a)):hues[i]+13*sin(a))
    ctx.lineWidth=1.15;ctx.stroke()
  }
 }
}
export default function Study({index,small=false}){
 const ref=useRef(null)
 const [amount,set]=useState([67,79,69,46,82,30,77][index])
 const [playing,play]=useState(false)
 useEffect(()=>{
   let frame=0
   const draw=(now=570)=>{
     render(ref.current,index,amount/100,now/2600)
   }
   function tick(now){draw(now);frame=requestAnimationFrame(tick)}
   const observer=new ResizeObserver(()=>draw())
   observer.observe(ref.current)
   if(playing)tick(0);else draw()
   return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
 },[index,amount,playing])
 const [label,desc,min,max]=directions[index]
 return <div className={'art '+(small?'mini':'')}>
   <canvas aria-label={desc} role="img" ref={ref}/>
   {!small&&<div className="controls">
     <label htmlFor="amount">{label}{index===4&&<button className="textBtn" onClick={e=>{e.preventDefault();play(!playing)}}>{playing?'Pause':'Play motion'}</button>}</label>
     <input id="amount" type="range" min="0" max="100" value={amount} onChange={e=>set(Number(e.target.value))} style={{'--value':amount+'%'}}/>
     <div className="ends"><span>{min}</span><span>{max}</span></div>
     <p>{desc}</p>
   </div>}
 </div>
}
