"use client"
import {Lettering} from "@/components/lettering"


import Link from "@/components/ink-link"
import {useRef,useState} from "react"
import {projects} from "@/content/site"
import {ProjectArt} from "./project-art"

export function WorkRail(){
  const rail=useRef<HTMLUListElement>(null)
  function move(direction:number){
    const track=rail.current
    const item=track?.querySelector("li")
    if(!track || !item) return
    const gap=parseFloat(getComputedStyle(track).columnGap)||0
    const distance=item.getBoundingClientRect().width+gap
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches
    track.scrollBy({left:direction*distance,behavior:reduce ? "auto" : "smooth"})
  }

  return <section className="work-reel" aria-labelledby="reel-title">
    <div className="frame reel-bar">
      <h2 className="eyebrow" id="reel-title"><Lettering>Project previews</Lettering></h2>
      <div className="reel-buttons">
        <button onClick={()=>move(-1)} aria-label="Scroll previews left" aria-controls="reel-track">←</button>
        <button onClick={()=>move(1)} aria-label="Scroll previews right" aria-controls="reel-track">→</button>
      </div>
    </div>
    <ul id="reel-track" className="reel-track" ref={rail}>
      {projects.map(project=><li key={project.slug}>
        <Link href={"/works/"+project.slug} prefetch={false} className={"reel-item "+project.slug}>
          <ProjectArt slug={project.slug}/>
          <p><b className="project-number">{project.number}</b>{project.name}<span aria-hidden="true">↗</span></p>
        </Link>
      </li>)}
    </ul>
    <div className="reel-meter" aria-hidden="true"/>
  </section>
}

export function TechMarquee(){
  const [paused,setPaused]=useState(false)
  return <div className="marquee" data-paused={paused}>
    <span className="sr-only">React, Firebase, Next.js, TypeScript, Claude Code and Vercel</span>
    <div aria-hidden="true">{Array.from({length:4},(_,i)=><span key={i}>React ◆ Firebase ◆ Next.js ◆ TypeScript ◆ Claude Code ◆ Vercel ◆ </span>)}</div>
    <button onClick={()=>setPaused(value=>!value)} aria-label={paused ? "Resume technology marquee" : "Pause technology marquee"}>{paused ? "▷" : "Ⅱ"}</button>
  </div>
}
