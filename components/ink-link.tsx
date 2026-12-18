"use client"

import NextLink from "next/link"
import {usePathname,useRouter} from "next/navigation"
import {useEffect,useLayoutEffect,useRef,type ComponentProps} from "react"
import {canUseInk,revealInk} from "./ink-transition"

let pending:{path:string;finish:()=>void;transition:ViewTransition}|undefined

// Resolve when the destination is committed, without waiting for a paint:
// the browser suspends painting during a view transition's update callback.
function begin(path:string,origin:{x:number,y:number},navigate?:()=>void){
  pending?.transition.skipTransition()
  pending?.finish()
  let finish!:()=>void
  const committed=new Promise<void>(resolve=>{finish=resolve})
  const transition=document.startViewTransition(()=>{
    if(pending?.transition!==transition) return
    navigate?.()
    return committed
  })
  pending={path,finish,transition}
  document.documentElement.dataset.routeInk=""
  const project=path.startsWith("/works/")
  revealInk(transition,origin,!!navigate,project?800:680)
  // A slow route should never hold the current page behind a frozen snapshot.
  const timer=setTimeout(()=>{
    transition.skipTransition()
    finish()
  },900)
  void committed.then(()=>clearTimeout(timer))
  const cleanup=()=>{
    finish()
    if(pending?.transition===transition){
      pending=undefined
      delete document.documentElement.dataset.routeInk
    }
  }
  transition.finished.then(cleanup,cleanup)
}

export function RouteInk(){
  const path=usePathname()
  useLayoutEffect(()=>{
    if(pending?.path===path){
      document.querySelector("#main > .page-enter")?.setAttribute("data-ink-entered","")
      pending.finish()
    }
  },[path])
  useEffect(()=>{
    // Start the snapshot before the router's history listener swaps the page.
    const historyChange=(event:Event)=>{
      const navigation=event as Event & {navigationType?:string;destination?:{url:string;sameDocument:boolean}}
      const destination=navigation.destination
      if(destination && (navigation.navigationType!=="traverse" || !destination.sameDocument)) return
      const next=destination?new URL(destination.url).pathname:location.pathname
      if(next!==path && canUseInk()) begin(next,{x:0,y:innerHeight*.48})
    }
    const historyAPI=(window as Window & {navigation?:EventTarget}).navigation
    const source=historyAPI??window
    const event=historyAPI?"navigate":"popstate"
    source.addEventListener(event,historyChange,true)
    return ()=>source.removeEventListener(event,historyChange,true)
  },[path])
  return null
}

type Props=Omit<ComponentProps<typeof NextLink>,"href"|"onNavigate"> & {href:string}
export default function InkLink({href,onClick,replace,scroll,...props}:Props){
  const router=useRouter()
  const origin=useRef({x:0,y:0})
  return <NextLink {...props} href={href} replace={replace} scroll={scroll}
    onClick={event=>{
      const rect=event.currentTarget.getBoundingClientRect()
      origin.current=event.detail
        ? {x:event.clientX,y:event.clientY}
        : {x:rect.left+rect.width/2,y:rect.top+rect.height/2}
      onClick?.(event)
    }}
    onNavigate={event=>{
      const url=new URL(href,location.href)
      if(url.origin!==location.origin || url.pathname===location.pathname ||
         url.pathname.endsWith(".pdf") || !canUseInk()) return
      event.preventDefault()
      begin(url.pathname,origin.current,()=>{
        if(replace) router.replace(href,{scroll})
        else router.push(href,{scroll})
      })
    }}
  />
}
