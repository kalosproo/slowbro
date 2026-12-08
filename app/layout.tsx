import type {Metadata,Viewport} from "next"
import Link from "next/link"
import {Analytics} from "@vercel/analytics/next"
import {SpeedInsights} from "@vercel/speed-insights/next"
import localFont from "next/font/local"
import {site} from "@/content/site"
import {metadataFor} from "@/lib/metadata"
import {Header} from "@/components/client"
import MotionEffects from "@/components/motion-effects"
import "./globals.css"

const fraunces=localFont({src:"../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",variable:"--font-fraunces",weight:"100 900",display:"swap",adjustFontFallback:"Times New Roman"})
const mono=localFont({src:"../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",variable:"--font-plex",weight:"400",display:"swap",adjustFontFallback:false})
export const metadata: Metadata = {metadataBase:new URL(site.url), ...metadataFor(site.name,site.summary,"/")}
export const viewport: Viewport = {themeColor:"#151411"}

export default function Layout({children}: {children:React.ReactNode}) {
  const person = {"@context":"https://schema.org","@type":"Person",name:site.name,url:site.url,email:site.email,sameAs:[site.github,site.linkedin,site.instagram],jobTitle:site.role}
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}"}}/></head>
    <body className={fraunces.variable+" "+mono.variable}><a href="#main" className="skip">Skip to content</a><Header/><MotionEffects/>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="frame footer"><Link href="/" className="brand" aria-label="RM. home">RM<span>.</span></Link><p>Bujji · {site.footer}</p><Link href="/privacy">Privacy</Link></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}}/>
      {process.env.VERCEL && <><Analytics/><SpeedInsights/></>}
    </body></html>
}
