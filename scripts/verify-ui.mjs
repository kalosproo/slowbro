import {chromium} from "@playwright/test"
import {mkdir} from "node:fs/promises"
import assert from "node:assert/strict"

const base=process.env.PORTFOLIO_PREVIEW ?? "http://127.0.0.1:3000"
const output=process.env.PORTFOLIO_SCREENSHOTS ?? "test-results/screenshots"
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined})
const slugs=["finvace","u-do","yoururl","loggy-gig","lifeos-graphy","upfix","my-trip-bud","b-log-tracker","chesli","life-os","trailmark","biblibox","iete-forum-desk"]
const routes=["/","/works",...slugs.map(slug=>"/works/"+slug),"/about","/contact","/privacy","/missing-route"]
try {
  for(const width of [360,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"})
    const errors=[]
    page.on("pageerror",error=>errors.push(String(error)))
    for(const route of routes){
      const response=await page.goto(base+route)
      assert.equal(response.status(),route==="/missing-route" ? 404 : 200,route)
      await page.locator("h1").waitFor()
      await page.evaluate(()=>document.fonts.ready)
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true,route+" overflows at "+width)
      assert.equal(await page.locator('a[href^="tel:"]').count(),0,route+" contains a phone link")
      assert.doesNotMatch(await page.locator("body").innerText(),/(?:^|\D)(?:\+91[ -]?)?[6-9]\d{9}(?!\d)/,route+" contains a phone number")
      assert.equal(await page.evaluate(()=>[...document.querySelectorAll(".page-heading > *,.marquee div,.hero-name > span,.reel-track li,[data-arrived]")].every(el=>getComputedStyle(el).animationName==="none")),true,route+" honors reduced motion")
      if(route==="/"){
        assert.equal(await page.locator(".portrait-intro").isVisible(),false)
        await page.locator(".portrait img").evaluate(img=>img.decode())
        assert.ok(await page.locator(".intro a").isVisible())
      }
      if(route.startsWith("/works/")){
        const screens=page.locator("article.page > .project-art img")
        assert.equal(await screens.count(),2)
        await screens.evaluateAll(images=>Promise.all(images.map(image=>image.decode())))
        assert.deepEqual(await screens.evaluateAll(images=>images.map(image=>image.naturalWidth)),[1280,390])
      }
      await page.keyboard.press("Tab")
      assert.equal(await page.evaluate(()=>document.activeElement.getAttribute("href")),"#main",route+" skip link")
      await page.keyboard.press("Enter")
      assert.equal(await page.evaluate(()=>document.activeElement.id),"main",route+" skips to main")
      await page.evaluate(()=>window.scrollTo(0,0))
      await page.screenshot({path:output+"/"+width+"-"+(route.slice(1).replaceAll("/","-")||"home")+".png",fullPage:true})
    }
    assert.deepEqual(errors,[])
    await page.close()
  }
  const page=await browser.newPage({viewport:{width:360,height:800},permissions:["clipboard-read","clipboard-write"]})
  await page.goto(base)
  await page.locator(".intro-digits b").filter({hasText:/^100$/}).waitFor()
  await page.locator(".portrait-intro").waitFor({state:"hidden"})
  assert.ok(await page.locator(".portrait img").isVisible())
  const sound=page.getByRole("button",{name:"Sound effects"})
  await sound.click()
  await page.waitForSelector('[data-sound][aria-pressed=true]')
  await sound.click()
  assert.equal(await sound.getAttribute("aria-pressed"),"false")
  assert.equal(await page.locator(".project-feature").count(),slugs.length)
  assert.deepEqual((await page.locator(".project-feature h3").allTextContents()).slice(0,3),["U.Do","Trailmark","Loggy Gig / GigTrack"])
  assert.equal(await page.locator(".hero-name > span").first().evaluate(el=>getComputedStyle(el).animationName),"hero-type")
  assert.equal(await page.locator(".hero").evaluate(el=>el.getBoundingClientRect().bottom >= innerHeight - 1),true)
  await page.getByRole("link",{name:"View work",exact:true}).click()
  await page.waitForURL("**/#selected-work")
  const feature=page.locator(".project-feature").first()
  await feature.scrollIntoViewIfNeeded()
  await page.waitForFunction(()=>document.querySelector(".project-feature")?.hasAttribute("data-arrived"))
  assert.equal(await feature.locator(".feature-preview").evaluate(el=>getComputedStyle(el).animationName),"feature-reveal")
  for(const width of [360,1440]){
    await page.setViewportSize({width,height:width===360?800:900})
    await page.waitForTimeout(150)
    for(const i of [...slugs.keys(),8,3,0]){
      await page.locator(".project-features").evaluate((grid,i)=>{
        const card=grid.firstElementChild
        const step=card.offsetHeight+parseFloat(getComputedStyle(grid).rowGap)
        window.scrollBy(0,grid.getBoundingClientRect().top+i*step-parseFloat(getComputedStyle(card).top))
      },i)
      await page.locator('[aria-label="Project '+(i+1)+' of '+slugs.length+'"]').waitFor({timeout:3000})
      const card=page.locator(".project-feature").nth(i)
      assert.equal(await card.evaluate(el=>getComputedStyle(el).position),"sticky")
      await card.locator("img").evaluateAll(images=>Promise.all(images.map(image=>image.decode())))
    }
  }
  await page.setViewportSize({width:360,height:800})
  const track=page.locator("#reel-track")
  await page.getByRole("button",{name:"Scroll previews right"}).click()
  await page.waitForFunction(()=>document.getElementById("reel-track").scrollLeft>0)
  assert.equal(await track.getByRole("link").count(),slugs.length)
  const services=page.getByRole("heading",{name:"What I do"})
  await services.scrollIntoViewIfNeeded()
  await services.locator("..").waitFor()
  await page.waitForFunction(()=>[...document.querySelectorAll(".section-heading[data-arrived]")].some(el=>el.textContent.includes("What I do")))
  await page.getByRole("button",{name:"Pause technology marquee"}).click()
  assert.equal(await page.locator(".marquee").getAttribute("data-paused"),"true")
  await page.getByRole("button",{name:"Menu",exact:true}).click()
  await page.getByRole("dialog",{name:"Navigation"}).getByRole("link",{name:"Work"}).click()
  await page.waitForURL("**/works")
  assert.equal(await page.locator(".project").count(),slugs.length)
  const numbers=slugs.map((_,i)=>(i+1)+"/"+slugs.length)
  assert.deepEqual(await page.locator(".project .project-number").allTextContents(),numbers)
  await page.getByRole("searchbox",{name:"Search projects"}).fill("chesli")
  assert.match(await page.locator(".project h3").innerText(),/Chesli/)
  await page.getByRole("searchbox",{name:"Search projects"}).clear()
  await page.getByRole("button",{name:"Fintech",exact:true}).click()
  assert.equal(await page.locator(".project").count(),1)
  await page.getByRole("searchbox",{name:"Search projects"}).fill("missing")
  assert.equal(await page.getByRole("status").textContent(),"No projects match.")
  await page.keyboard.press("Control+k")
  const palette=page.getByRole("dialog",{name:"Search portfolio"})
  await palette.getByRole("searchbox").fill("YourURL")
  await palette.getByRole("link",{name:"YourURL"}).click()
  await page.waitForURL("**/works/yoururl")
  await page.emulateMedia({colorScheme:"dark"})
  await page.evaluate(()=>localStorage.setItem("theme","dark"))
  await page.reload()
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),"light")
  assert.equal(await page.getByRole("button",{name:"Toggle color theme"}).count(),0)
  await page.goto(base+"/contact")
  await page.getByRole("button",{name:"Copy email"}).click()
  await page.getByText("Email copied.").waitFor()
  const pdf=await page.request.get(base+"/resume.pdf")
  assert.equal(pdf.ok(),true)
  assert.equal((await pdf.body()).subarray(0,4).toString(),"%PDF")
  const share=await page.request.get(base+"/share/Selected%20work")
  assert.equal(share.ok(),true)
  assert.match(share.headers()["content-type"],/^image\/png/)
  const invalid=await page.request.post(base+"/api/hire",{data:{name:"test"}})
  assert.equal(invalid.status(),400)
  const trap=await page.request.post(base+"/api/hire",{data:{name:"QA Check",email:"qa@example.com",type:"Job",message:"Local QA test message.",website:"bot"}})
  assert.equal(trap.status(),200)
  console.log("Verified",routes.length*3,"route screenshots and interaction checks.")
} finally {await browser.close()}
