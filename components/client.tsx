"use client"
import {palette} from "@/lib/palette"
import Link from "next/link"
import {useEffect, useRef, useState} from "react"
import {usePathname} from "next/navigation"
import {categories, projects, site, types} from "@/content/site"
import {ProjectCard} from "./ui"
import {SoundToggle} from "./sound-toggle"
import {motion,MotionConfig} from "motion/react"

function ThemeSwitch(){
  function toggle(){
    const root=document.documentElement
    const dark=root.dataset.theme!=="dark"
    root.dataset.theme=dark?"dark":"light"
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?palette.obsidian:palette.ivory)
    try{localStorage.setItem("portfolio-scheme",root.dataset.theme)}catch{}
  }
  return <button type="button" onClick={toggle} aria-label="Toggle color theme" className="scheme">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path className="moon" d="M20.7 13.3A9 9 0 0 1 10.7 3.2a9 9 0 1 0 10 10.1Z"/>
      <g className="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
    </svg>
    <span className="sr-only moon">Light mode active</span><span className="sr-only sun">Dark mode active</span>
  </button>
}

export function Header() {
  const [menu,setMenu] = useState(false)
  const [query,setQuery] = useState("")
  const path = usePathname()
  const search = useRef<HTMLDialogElement>(null)
  const mobile = useRef<HTMLDialogElement>(null)
  const routes = [...site.nav,...projects.map(p => ({number:p.number,label:p.name,href:"/works/"+p.slug})),{label:"Résumé",href:"/resume.pdf"}]
  function openSearch() {setQuery("");search.current?.showModal()}
  useEffect(() => {
    const keyboard = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        if (search.current?.open) search.current.close()
        else {setQuery(""); search.current?.showModal()}
      }
    }
    const scroll = () => {
      const total = document.documentElement.scrollHeight - innerHeight
      document.documentElement.style.setProperty("--scroll-progress", String(total > 0 ? scrollY / total : 0))
    }
    window.addEventListener("keydown",keyboard)
    window.addEventListener("scroll",scroll,{passive:true})
    window.addEventListener("resize",scroll)
    scroll()
    return () => {
      window.removeEventListener("keydown",keyboard)
      window.removeEventListener("scroll",scroll)
      window.removeEventListener("resize",scroll)
    }
  },[])
  return <><div className="progress" aria-hidden="true"/><header className="top">
    <div className="frame nav"><Link href="/" className="brand" aria-label="RM. home">Rahul<span>.</span></Link>
    <nav className="desktop-nav" aria-label="Main">{site.nav.map(route => <Link key={route.href} href={route.href} aria-current={path.startsWith(route.href) ? "page" : undefined}>{route.label}</Link>)}</nav>
    <div className="controls"><SoundToggle/><ThemeSwitch/><button onClick={openSearch} aria-label="Open search (Control or Command K)">⌕</button><button className="menu-toggle" aria-expanded={menu} onClick={()=>{mobile.current?.showModal();setMenu(true)}}>Menu</button></div></div>
  </header>
  <dialog ref={mobile} className="mobile-menu" aria-label="Navigation" onClose={()=>setMenu(false)}>
    <button onClick={()=>mobile.current?.close()}>Close ×</button>
    <nav aria-label="Main">{site.nav.map(route=><Link onClick={()=>mobile.current?.close()} key={route.href} href={route.href}>{route.label}</Link>)}</nav>
  </dialog>
  <dialog ref={search} className="command" aria-label="Search portfolio">
    <div className="command-controls"><input type="search" aria-label="Search pages and projects" placeholder="Search pages and projects…" value={query} onChange={e=>setQuery(e.target.value)}/><button onClick={()=>search.current?.close()} aria-label="Close search">×</button></div>
    <ul>{routes.filter(r=>(r.label+" "+r.href).toLowerCase().includes(query.trim().toLowerCase())).map(route=><li key={route.href}><Link onClick={()=>search.current?.close()} href={route.href}>{"number" in route && <b className="project-number" aria-hidden="true">{route.number}</b>}{route.label} <span aria-hidden="true">↗</span></Link></li>)}</ul>
  </dialog></>
}

export function WorkFilter() {
  const [category,setCategory]=useState<string>("All")
  const [query,setQuery]=useState("")
  const matches=projects.filter(p=>(category==="All" || p.category===category) &&
    [p.slug,p.name,p.description,p.category,...p.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  return <><div className="filters"><label>Search projects<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, category or stack"/></label>
    <div className="chips" aria-label="Project categories">{["All",...categories].map(item=><button key={item} aria-pressed={item===category} onClick={()=>setCategory(item)}>{item}</button>)}</div></div>
    <p className="muted" role="status">{matches.length === 0 ? "No projects match." : <><b key={matches.length} className="result-count">{matches.length}</b> {matches.length===1 ? "project" : "projects"}</>}</p>
    <MotionConfig reducedMotion="user"><div className="projects">{matches.map(p=>
      <motion.div key={p.slug} layout="position" transition={{duration:.32,ease:"easeOut"}}>
        <ProjectCard project={p}/>
      </motion.div>
    )}</div></MotionConfig></>
}

export function CopyEmail() {
  const [status,setStatus]=useState("")
  useEffect(()=>{if (!status) return;const timer=setTimeout(()=>setStatus(""),3000);return ()=>clearTimeout(timer)},[status])
  return <><button className="button secondary" onClick={async()=>{try{await navigator.clipboard.writeText(site.email);setStatus("Email copied.")}catch{setStatus("Copy unavailable. Select the email address to copy it.")}}}>Copy email</button>
    <div role="status" className={status ? "toast" : "sr-only"}>{status==="Email copied." && <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M3 10l5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2" pathLength="1"/></svg>}{status}</div></>
}

export function HireForm() {
  const [status,setStatus]=useState("")
  const [busy,setBusy]=useState(false)
  return <form className="hire-form" onSubmit={async event=>{
    event.preventDefault()
    const form=event.currentTarget
    setBusy(true)
    setStatus("")
    try {
      const result=await fetch("/api/hire",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
      const data=await result.json()
      setStatus(data.message)
      if(result.ok) form.reset()
    } catch {setStatus("Couldn’t send your message. Please try again or email me directly.")}
    finally {setBusy(false)}
  }}>
    <label>Name<input name="name" autoComplete="name" minLength={2} maxLength={100} required/></label>
    <label>Email<input type="email" name="email" autoComplete="email" maxLength={254} required/></label>
    <label>Inquiry type<select name="type" required defaultValue=""><option value="" disabled>Select an inquiry type</option>{types.map(type=><option key={type}>{type}</option>)}</select></label>
    <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
    <label>Message<textarea name="message" minLength={10} maxLength={4000} rows={6} required/></label>
    <button className="button" disabled={busy}>{busy ? "Sending…" : "Send inquiry"} <span aria-hidden="true">↗</span></button>
    <p role="status">{status}</p>
  </form>
}

export function Counter({value}: {value:number}) {
  const ref=useRef<HTMLSpanElement>(null)
  useEffect(()=>{
    const el=ref.current
    if(!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let stop=()=>{}
    let cancelled=false
    void import("motion").then(({animate,inView})=>{
      if(cancelled) return
      let controls: ReturnType<typeof animate> | undefined
      const disconnect=inView(el,()=>{controls=animate(0,value,{duration:.65,onUpdate:v=>{el.textContent=String(Math.round(v))}})})
      stop=()=>{disconnect();controls?.stop()}
    })
    return ()=>{cancelled=true;stop()}
  },[value])
  return <><span aria-hidden="true" ref={ref}>{value}</span><span className="sr-only">{value}</span></>
}
