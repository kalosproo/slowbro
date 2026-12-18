import {chromium} from "@playwright/test"
import {readFile} from "node:fs/promises"
const tokens=await readFile("lib/palette.ts","utf8")
const palette=Object.fromEntries(Array.from(tokens.matchAll(/(\w+): "(#[0-9a-f]{6})"/gi),m=>[m[1],m[2]]))

const data=async path=>(await readFile(path)).toString("base64")
const font=await data("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")
const portrait=await data("public/rahul.webp")
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_PATH})
try{
  const page=await browser.newPage({viewport:{width:1200,height:630}})
  await page.setContent(`<style>
    @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}
    body{margin:0;background:${palette.amethyst};color:${palette.ivory};font:500 32px Inter;letter-spacing:-1px}
    main{position:absolute;inset:60px 0 62px 66px;display:flex;flex-direction:column;justify-content:space-between;z-index:1}
    header{display:flex;align-items:center;gap:20px;letter-spacing:5px;font:600 22px Inter;color:${palette.gold}}
    header:before{content:"";background:currentColor;width:58px;height:3px}
    h1{margin:0;font:650 123px/.96 Inter;letter-spacing:-8px}
    span{color:${palette.gold}}
    img{position:absolute;right:-45px;bottom:0;height:598px;filter:saturate(.78)}
  </style><main><header>PORTFOLIO</header><h1>Rahul<br>Muttukuru<span>.</span></h1><div>Product &amp; Systems Builder</div></main>
  <img src="data:image/webp;base64,${portrait}">`)
  await page.evaluate(()=>document.fonts.ready)
  await page.screenshot({path:"public/rahul-muttukuru-amethyst.jpg",quality:90})
}finally{await browser.close()}
