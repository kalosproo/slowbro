"use client"
import {useEffect} from "react"
import {usePathname} from "next/navigation"

function attachTypeMotion(){
  const enabled=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)")
  const selector=".hero-name,.signature,.page-heading h1,.section-heading h2,.statement h2,.prose h2,.stack-bar h2"
  let active:HTMLElement|null=null
  let letters:HTMLElement[]=[]
  let frame=0
  let x=0,y=0

  function reset(){
    cancelAnimationFrame(frame)
    frame=0
    active?.removeAttribute("data-ink")
    for(const letter of letters) letter.style.removeProperty("--lift")
    active=null
    letters=[]
  }
  function paint(){
    frame=0
    if(!active) return
    const box=active.getBoundingClientRect()
    const px=x-box.left
    const py=y-box.top
    if(px<0 || py<0 || px>box.width || py>box.height){reset();return}
    if(letters.length){
      const positions=letters.map(letter=>{
        const rect=letter.getBoundingClientRect()
        return (x-rect.left-rect.width/2)/rect.width
      })
      letters.forEach((letter,i)=>{
        const lift=Math.exp(-1.4*positions[i]**2)
        letter.style.setProperty("--lift",lift.toFixed(3))
      })
    }else{
      active.style.setProperty("--ink-x",px+"px")
      active.style.setProperty("--ink-y",py+"px")
    }
    active.setAttribute("data-ink","")
  }
  function move(event:PointerEvent){
    if(!enabled.matches || event.pointerType==="touch") return
    const next=event.target instanceof Element?event.target.closest<HTMLElement>(selector):null
    if(next!==active){
      reset()
      active=next
      if(next) letters=Array.from(next.querySelectorAll("i"))
    }
    if(!active) return
    x=event.clientX
    y=event.clientY
    if(!frame) frame=requestAnimationFrame(paint)
  }
  const controller=new AbortController()
  const options={signal:controller.signal,passive:true}
  window.addEventListener("pointermove",move,options)
  document.documentElement.addEventListener("pointerleave",reset,options)
  window.addEventListener("blur",reset,options)
  window.addEventListener("scroll",reset,options)
  enabled.addEventListener("change",reset,options)
  return ()=>{controller.abort();reset()}
}

export default function MotionEffects() {
  const path=usePathname()
  useEffect(()=>{
    const detachTypeMotion=attachTypeMotion()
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
          if(document.querySelector(".portrait")){
            const hero=gsap.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.5}})
            hero.to(".portrait",{yPercent:13,scale:1.09,ease:"none"},0)
              .to(".hero-name",{yPercent:-28,ease:"none"},0)
            gsap.from(".statement h2 span",{opacity:.14,scrollTrigger:{trigger:".statement",start:"top 85%",end:"center 50%",scrub:.4}})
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
      detachTypeMotion()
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
