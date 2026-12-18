const pointerMedia="(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)"
const controls="a:not(.project,.feature-preview,.reel-item,.skip),button:enabled,summary"

export function attachCursor(){
  const cursor=document.querySelector<HTMLElement>(".pointer-accent")!
  const root=document.documentElement
  const enabled=matchMedia(pointerMedia)
  const controller=new AbortController()
  const options={signal:controller.signal,passive:true}
  let magnet:HTMLElement|null=null
  let frame=0
  let x=0,y=0
  let tracking=false
  let centerX=0,centerY=0

  function release(){
    if(!magnet) return
    magnet.style.removeProperty("--pull-x")
    magnet.style.removeProperty("--pull-y")
    magnet=null
  }
  function hide(){
    tracking=false
    cancelAnimationFrame(frame)
    frame=0
    release()
    delete root.dataset.pointer
    delete cursor.dataset.mode
    delete cursor.dataset.down
  }
  function paint(){
    frame=0
    const target=document.elementFromPoint(x,y)
    if(!target || target.closest("dialog,input,textarea,select,[contenteditable],button:disabled,iframe") || document.querySelector("dialog[open]")){
      hide()
      return
    }
    const preview=target.closest(".feature-preview,.project .project-art,.reel-item .project-art")
    const button=preview?null:target.closest<HTMLElement>(controls)
    if(button!==magnet){
      release()
      if(button){
        const box=button.getBoundingClientRect()
        centerX=box.left+box.width/2
        centerY=box.top+box.height/2
        magnet=button
      }
    }
    if(magnet){
      const pull=(delta:number)=>Math.tanh(delta/48)*7+"px"
      magnet.style.setProperty("--pull-x",pull(x-centerX))
      magnet.style.setProperty("--pull-y",pull(y-centerY))
    }
    const mode=preview?"project":button || target.closest("a")?"link":"dot"
    if(cursor.dataset.mode!==mode) cursor.dataset.mode=mode
    cursor.style.transform=`translate3d(${x}px,${y}px,0)`
    if(mode==="project"){
      const offset=Math.max(76-x,Math.min(0,innerWidth-x-76))
      cursor.style.setProperty("--offset",offset+"px")
    }
    if(!root.dataset.pointer) root.dataset.pointer="on"
  }
  function schedule(){
    if(tracking && !frame) frame=requestAnimationFrame(paint)
  }
  function move(e:PointerEvent){
    if(!enabled.matches || e.pointerType!=="mouse"){
      if(tracking) hide()
      return
    }
    tracking=true
    x=e.clientX
    y=e.clientY
    schedule()
  }
  window.addEventListener("pointermove",move,options)
  window.addEventListener("pointerdown",()=>{if(tracking) cursor.dataset.down=""},options)
  window.addEventListener("pointerup",()=>delete cursor.dataset.down,options)
  window.addEventListener("scroll",()=>{release();schedule()},{...options,capture:true})
  window.addEventListener("resize",hide,options)
  window.addEventListener("blur",hide,options)
  window.addEventListener("keydown",hide,options)
  document.documentElement.addEventListener("pointerleave",hide,options)
  enabled.addEventListener("change",hide,options)
  return ()=>{controller.abort();hide()}
}
