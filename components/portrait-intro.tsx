"use client"

import Image from "next/image"
import {useEffect,useRef} from "react"

export default function PortraitIntro(){
  const layer=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const root=document.documentElement
    const overlay=layer.current
    const target=document.querySelector<HTMLImageElement>(".portrait img")
    if(!root.dataset.opening || !overlay || !target) return
    const face=overlay.querySelector("img")!
    const digits=overlay.querySelector("b")!
    const ring=overlay.querySelector("circle")!
    const reduced=matchMedia("(prefers-reduced-motion: reduce)")
    const events=new AbortController()
    let frame=0
    let flight:Animation | undefined
    let ready=false
    let completed=0
    const start=performance.now()
    function finish(){
      events.abort()
      cancelAnimationFrame(frame)
      delete root.dataset.opening
      flight?.cancel()
    }
    for(const event of ["keydown","pointerdown","wheel","touchstart","hashchange","pagehide","scroll"]){
      window.addEventListener(event,finish,{passive:true,signal:events.signal})
    }
    reduced.addEventListener("change",finish,{signal:events.signal})
    if(scrollY>0 || location.hash || reduced.matches){finish();return}
    void target.decode().then(()=>{ready=true},finish)
    function tick(time:number){
      if(!root.dataset.opening) return
      const elapsed=Math.max(0,time-start-100)
      const progress=Math.min(1,elapsed/1450)
      const count=Math.min(ready?100:95,Math.floor(100*progress*(2-progress)))
      digits.textContent=String(count)
      ring.style.strokeDashoffset=String(100-count)
      if(count===100 && !completed) completed=time
      if(!completed || time-completed<220){
        frame=requestAnimationFrame(tick)
        return
      }
      const from=face.getBoundingClientRect()
      const to=target!.getBoundingClientRect()
      const size=Math.min(to.width,to.height)
      const x=to.left+to.width/2-from.left-from.width/2
      const y=to.bottom-size/2-from.top-from.height/2
      root.dataset.opening="reveal"
      flight=face.animate([
        {transform:"none",clipPath:"circle(50%)"},
        {transform:`translate(${x}px,${y}px) scale(${size/from.width})`,clipPath:"circle(72%)"}
      ],{duration:820,easing:"cubic-bezier(.76,0,.16,1)",fill:"forwards"})
      flight.onfinish=finish
    }
    frame=requestAnimationFrame(tick)
    return finish
  },[])
  return <div className="portrait-intro" ref={layer} aria-hidden="true">
    <div className="intro-medallion">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" pathLength="100"/></svg>
      <Image unoptimized src="/rahul.webp" width={1254} height={1254} alt="" loading="eager"/>
    </div>
    <div className="intro-digits"><b>0</b><span>%</span></div>
  </div>
}
