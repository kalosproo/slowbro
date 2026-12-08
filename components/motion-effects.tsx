"use client"
import {useEffect} from "react"
import {usePathname} from "next/navigation"

export default function MotionEffects() {
  const path=usePathname()
  useEffect(()=>{
    const preference=matchMedia("(prefers-reduced-motion: reduce)")
    const marquee=document.querySelector<HTMLElement>(".marquee")
    const visibility=new IntersectionObserver(([entry])=>{
      if(marquee) marquee.dataset.visible=String(entry.isIntersecting)
    })
    if(marquee) visibility.observe(marquee)
    let stop=()=>{}
    let generation=0
    async function setup(){
      stop()
      const current=++generation
      if(preference.matches) return
      const [{default: Lenis},{gsap},{ScrollTrigger}]=await Promise.all([
        import("lenis"),import("gsap"),import("gsap/ScrollTrigger"),
      ])
      if(current!==generation || preference.matches) return
      gsap.registerPlugin(ScrollTrigger)
      const lenis=new Lenis({autoRaf:true,allowNestedScroll:true})
      lenis.on("scroll",ScrollTrigger.update)
      const context=gsap.context(()=>{
        for(const heading of document.querySelectorAll(".section-heading")){
          gsap.fromTo(heading,{y:9},{y:0,duration:.65,ease:"power2.out",scrollTrigger:{trigger:heading,start:"top 95%",once:true}})
        }
      })
      const cursor=document.querySelector<HTMLElement>(".pointer-accent")
      const pointerMoved=(event:PointerEvent)=>{
        if(cursor && event.pointerType==="mouse"){
          cursor.style.translate=event.clientX+"px "+event.clientY+"px"
          cursor.dataset.active=String(event.target instanceof Element && Boolean(event.target.closest(".project")))
        }
      }
      window.addEventListener("pointermove",pointerMoved,{passive:true})
      stop=()=>{
        window.removeEventListener("pointermove",pointerMoved)
        if(cursor) delete cursor.dataset.active
        context.revert()
        lenis.destroy()
      }
    }
    let engaged=false
    const start=()=>{
      if(engaged) return
      engaged=true
      void setup()
    }
    window.addEventListener("wheel",start,{passive:true})
    window.addEventListener("touchstart",start,{passive:true})
    window.addEventListener("pointermove",start,{passive:true})
    const changed=()=>void setup()
    preference.addEventListener("change",changed)
    return ()=>{
      generation++
      stop()
      visibility.disconnect()
      window.removeEventListener("wheel",start)
      window.removeEventListener("touchstart",start)
      window.removeEventListener("pointermove",start)
      preference.removeEventListener("change",changed)
    }
  },[path])
  return <div className="pointer-accent" aria-hidden="true"/>
}
