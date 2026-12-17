"use client"

import {useEffect,useRef,useState} from "react"

function chime(context:AudioContext,frequency:number){
  const oscillator=context.createOscillator()
  const gain=context.createGain()
  const start=context.currentTime
  oscillator.frequency.setValueAtTime(frequency,start)
  oscillator.frequency.exponentialRampToValueAtTime(frequency*1.25,start+.09)
  gain.gain.setValueAtTime(0,start)
  gain.gain.linearRampToValueAtTime(.045,start+.012)
  gain.gain.exponentialRampToValueAtTime(.0001,start+.22)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(start)
  oscillator.stop(start+.23)
}

export function SoundToggle(){
  const audio=useRef<AudioContext|null>(null)
  const [enabled,setEnabled]=useState(false)
  const [unsupported,setUnsupported]=useState(false)
  useEffect(()=>()=>{void audio.current?.close()},[])
  useEffect(()=>{
    if(!enabled) return
    function play(event:MouseEvent){
      const target=event.target instanceof Element && event.target.closest("a,button,summary")
      if(!target || target.hasAttribute("data-sound") || !audio.current) return
      chime(audio.current,target.matches("a") ? 520 : 350)
    }
    document.addEventListener("click",play,true)
    return ()=>document.removeEventListener("click",play,true)
  },[enabled])
  async function toggle(){
    if(enabled){setEnabled(false);return}
    try {
      const context=audio.current ??= new AudioContext()
      await context.resume()
      chime(context,660)
      setEnabled(true)
    } catch {setUnsupported(true)}
  }
  return <button data-sound="" disabled={unsupported} aria-label={unsupported?"Sound unavailable":"Sound effects"} aria-pressed={enabled} title={enabled?"Mute sound effects":"Enable sound effects"} onClick={toggle}>
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9h4l5-4v14l-5-4H3z"/>
      <path d={enabled?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 10l5 5m0-5-5 5"}/>
    </svg>
  </button>
}
