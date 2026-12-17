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
    const revealed=document.querySelectorAll(".section-heading, .project-feature, .rows > div, .resume, .accordion details")
    const entrances=new IntersectionObserver(entries=>{
      for(const {isIntersecting,target} of entries){
        if(!isIntersecting) continue
        target.setAttribute("data-arrived","")
        entrances.unobserve(target)
      }
    },{threshold:.16})
    for(const element of revealed){
      if(element.getBoundingClientRect().top >= innerHeight) entrances.observe(element)
    }
    let stop=()=>{}
    let clearTimelines=()=>{}
    let active=true
    if(document.querySelector(".project-art")){
      void Promise.all([import("gsap"),import("gsap/ScrollTrigger")]).then(([{gsap},{ScrollTrigger}])=>{
        if(!active) return
        gsap.registerPlugin(ScrollTrigger)
        const media=gsap.matchMedia()
        media.add("(prefers-reduced-motion: no-preference)",()=>{
          const sculpture=document.querySelector(".sculpture")
          if(sculpture){
            gsap.fromTo(sculpture,{rotationY:-95,rotationX:-40,scale:.72},
              {rotationY:0,rotationX:-22,scale:1,duration:1.9,ease:"power3.out"})
            gsap.to(".sculpture i",{
              rotationZ:145,stagger:.035,ease:"none",
              scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.55}
            })
          }
          for(const art of document.querySelectorAll(".project-feature .project-art, article.page > .project-art")){
            gsap.fromTo(art,{transformPerspective:1100,rotationX:16,rotationY:-7,scale:.9},
              {rotationX:0,rotationY:0,scale:1,ease:"none",scrollTrigger:{trigger:art.parentElement,start:"top bottom",end:"top 20%",scrub:.4}})
            gsap.timeline({scrollTrigger:{trigger:art,start:"top 98%",end:"center 52%",scrub:.45}})
              .fromTo(art.querySelector(".laptop"),{rotationX:-34,rotationY:16,yPercent:9},{rotationX:0,rotationY:-4,yPercent:0,ease:"power2.out"},0)
              .fromTo(art.querySelector(".phone"),{rotationY:-32,rotationZ:9,yPercent:48},{rotationY:-9,rotationZ:3,yPercent:0,ease:"power2.out"},.09)
          }
        })
        clearTimelines=()=>media.revert()
      })
    }
    let generation=0
    async function setup(){
      stop()
      const current=++generation
      if(preference.matches) return
      const {default: Lenis}=await import("lenis")
      if(current!==generation || preference.matches) return
      const lenis=new Lenis({autoRaf:true,allowNestedScroll:true})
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
      active=false
      clearTimelines()
      generation++
      stop()
      visibility.disconnect()
      entrances.disconnect()
      window.removeEventListener("wheel",start)
      window.removeEventListener("touchstart",start)
      window.removeEventListener("pointermove",start)
      preference.removeEventListener("change",changed)
    }
  },[path])
  return <div className="pointer-accent" aria-hidden="true"/>
}
