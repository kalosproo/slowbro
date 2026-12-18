import {palette} from "@/lib/palette"
import type {Metadata,Viewport} from "next"
import Link,{RouteInk} from "@/components/ink-link"
import {Analytics} from "@vercel/analytics/next"
import {SpeedInsights} from "@vercel/speed-insights/next"
import localFont from "next/font/local"
import {site} from "@/content/site"
import {metadataFor} from "@/lib/metadata"
import {Header} from "@/components/client"
import MotionEffects from "@/components/motion-effects"
import "./globals.css"

const inter=localFont({src:"../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",variable:"--font-inter",weight:"100 900"})
const mono=localFont({src:"../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",variable:"--font-plex",weight:"400",display:"swap",adjustFontFallback:false})
export const metadata: Metadata = {metadataBase:new URL(site.url), ...metadataFor(site.name,site.summary,"/")}
export const viewport: Viewport = {themeColor:palette.ivory}

export default function Layout({children}: {children:React.ReactNode}) {
  const person = {"@context":"https://schema.org","@type":"Person",name:site.name,url:site.url,email:site.email,sameAs:[site.github,site.linkedin,site.instagram],jobTitle:site.role}
  const tokens=Object.fromEntries(Object.entries(palette).map(([name,value])=>["--"+name,value]))
  return <html lang="en" style={tokens as React.CSSProperties} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:`
      try {
        const dark=localStorage.getItem("portfolio-scheme")==="dark"
        document.documentElement.dataset.theme=dark?"dark":"light"
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content",document.documentElement.style.getPropertyValue(dark?"--obsidian":"--ivory"))
      } catch {}
      if(location.pathname==='/' && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches &&
         performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
        const root=document.documentElement
        root.dataset.opening='count'
        setTimeout(()=>delete root.dataset.opening,5000)
      }
    `}}/></head>
    <body className={inter.variable+" "+mono.variable}><a href="#main" className="skip">Skip to content</a><Header/><RouteInk/><MotionEffects/>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="frame footer"><Link href="/" className="brand" aria-label="RM. home">RM<span>.</span></Link><p>{site.footer}</p><Link href="/privacy">Privacy</Link></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}}/>
      {process.env.VERCEL && <><Analytics/><SpeedInsights/></>}
    </body></html>
}
