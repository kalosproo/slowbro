"use client"
import {Lettering} from "@/components/lettering"


import Link from "@/components/ink-link"
import {useEffect,useRef,useState,type ReactNode} from "react"

export default function ProjectStack({total,children}:{total:number,children:ReactNode}){
  const root=useRef<HTMLDivElement>(null)
  const [current,setCurrent]=useState(1)
  useEffect(()=>{
    const stack=root.current!
    const grid=stack.querySelector<HTMLElement>(".project-features")!
    const cards=Array.from(grid.querySelectorAll<HTMLElement>(".project-feature"))
    const reduced=matchMedia("(prefers-reduced-motion: reduce)")
    let frame=0
    let pin=136
    let stride=0
    function draw(){
      frame=0
      if(!stride) return
      const progress=Math.min(total-1,Math.max(0,(pin-grid.getBoundingClientRect().top)/stride))
      setCurrent(1+Math.round(progress))
      if(reduced.matches) return
      cards.forEach((card,i)=>{
        const t=Math.min(1,Math.max(0,progress-i))
        const eased=t*t*(3-2*t)
        const depth=String(1-.055*eased)
        if(card.style.scale!==depth){
          card.style.scale=depth
          card.style.translate="0 "+(-14*eased)+"px"
        }
      })
    }
    function schedule(){
      if(!frame) frame=requestAnimationFrame(draw)
    }
    function measure(){
      const height=cards[0].offsetHeight
      stride=height+parseFloat(getComputedStyle(grid).rowGap)
      // Let the bottom of a tall card come into view before it pins.
      pin=Math.min(136,window.innerHeight-height-12)
      grid.style.setProperty("--pin",pin+"px")
      if(reduced.matches) for(const card of cards){
        card.style.removeProperty("scale")
        card.style.removeProperty("translate")
      }
      schedule()
    }
    function revealFocused(event:FocusEvent){
      if(!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return
      const card=event.target.closest<HTMLElement>(".project-feature")
      if(!card) return
      const i=cards.indexOf(card)
      window.scrollBy({top:grid.getBoundingClientRect().top+i*stride-136,behavior:"instant"})
    }
    const observer=new ResizeObserver(measure)
    observer.observe(grid)
    measure()
    grid.addEventListener("focusin",revealFocused)
    reduced.addEventListener("change",measure)
    window.addEventListener("resize",measure)
    window.addEventListener("scroll",schedule,{passive:true})
    return ()=>{
      observer.disconnect()
      cancelAnimationFrame(frame)
      grid.removeEventListener("focusin",revealFocused)
      reduced.removeEventListener("change",measure)
      window.removeEventListener("resize",measure)
      window.removeEventListener("scroll",schedule)
    }
  },[total])
  return <div className="project-stack" ref={root}>
    <div className="stack-bar">
      <h2 aria-label="Projects"><Lettering>Projects</Lettering></h2>
      <div className="stack-count" aria-label={`Project ${current} of ${total}`}>
        <span aria-hidden="true" style={{transform:"translateY(-"+(current-1)+"em)"}}>
          {Array.from({length:total},(_,i)=><b key={i}>{i+1}</b>)}
        </span>/{total}
      </div>
      <Link href="/works">All projects ↗</Link>
      <i aria-hidden="true" style={{transform:"scaleX("+current/total+")"}}/>
    </div>
    {children}
  </div>
}
