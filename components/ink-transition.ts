import {palette} from "@/lib/palette"

type Point={x:number,y:number}
let active:ViewTransition | undefined
let requestedDark=false

// Join midpoints with tangent curves so the edge stays smooth at any scale.
function contour(points:Point[]){
  const last=points[points.length-1]
  const mid=(a:Point,b:Point)=>((a.x+b.x)/2).toFixed(1)+" "+((a.y+b.y)/2).toFixed(1)
  let path="M"+mid(last,points[0])
  points.forEach((point,i)=>{
    path+="Q"+point.x.toFixed(1)+" "+point.y.toFixed(1)+" "+mid(point,points[(i+1)%points.length])
  })
  return path+"Z"
}

function inkFrames(origin:Point,forward:boolean){
  const reach=Math.hypot(Math.max(origin.x,innerWidth-origin.x),Math.max(origin.y,innerHeight-origin.y))
  const direction=forward?1:-1
  const polar=(center:Point,angle:number,r:number)=>({
    x:center.x+Math.cos(angle)*r,y:center.y+Math.sin(angle)*r
  })
  // Each frame has the same path commands, including the tiny satellite drops.
  // The browser can interpolate them without running JS on each paint.
  return Array.from({length:19},(_,frame)=>{
    const t=frame/18
    const radius=reach*t*1.03
    const swell=Math.min(radius*.38,reach*.15)*Math.sin(Math.PI*t)**.6
    const phase=direction*t*4
    function edge(a:number){
      return radius+swell*(.54*Math.sin(5*a+phase)+.32*Math.cos(9*a-phase*1.3)+.19*Math.sin(14*a+phase*1.6))
    }
    let path=contour(Array.from({length:96},(_,i)=>{
      const a=i*Math.PI/48
      return polar(origin,a,edge(a))
    }))
    for(let i=0;i<8;i++){
      const a=Math.atan2(innerHeight/2-origin.y,innerWidth/2-origin.x)+(i-3.5)*.31+.055*Math.sin(i+phase)
      const life=Math.max(0,Math.sin(Math.PI*(t*2.35-i*.19)))
      const size=Math.min(24,reach*.021)*(1+i%3*.38)*life*Math.sin(Math.PI*t)
      const center=polar(origin,a,edge(a)+size*3.1)
      path+=contour(Array.from({length:10},(_,j)=>polar(center,j*Math.PI/5,size)))
    }
    return {clipPath:'path("'+path+'")'}
  })
}

export function canUseInk(){
  return typeof document.startViewTransition==="function" &&
    CSS.supports("clip-path",'path("M0 0L1 1Z")') &&
    !matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches
}

export function revealInk(transition:ViewTransition,origin:Point,forward:boolean,duration:number){
  transition.ready.then(()=>{
    document.documentElement.animate(inkFrames(origin,forward),{
      duration,easing:"cubic-bezier(.38,.04,.16,1)",
      pseudoElement:"::view-transition-new(root)",fill:"backwards"
    })
  }).catch(()=>transition.skipTransition())
}

export function switchTheme(button:HTMLButtonElement){
  const root=document.documentElement
  const dark=active ? !requestedDark : root.dataset.theme!=="dark"
  requestedDark=dark
  active?.skipTransition()
  active=undefined
  function apply(){
    root.dataset.theme=dark?"dark":"light"
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?palette.obsidian:palette.ivory)
    try{localStorage.setItem("portfolio-scheme",root.dataset.theme)}catch{}
  }
  if(!canUseInk()){
    apply()
    return
  }
  const rect=button.getBoundingClientRect()
  const origin={x:rect.left+rect.width/2,y:rect.top+rect.height/2}
  const transition=document.startViewTransition(()=>{
    if(active===transition) apply()
  })
  active=transition
  revealInk(transition,origin,dark,960)
  transition.finished.finally(()=>{if(active===transition) active=undefined})
}
