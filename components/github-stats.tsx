import {Suspense} from "react"
import {site} from "@/content/site"
import {Counter} from "./client"

async function repositoryCount():Promise<number|undefined> {
  const token=process.env.GITHUB_TOKEN
  try {
    const response=await fetch("https://api.github.com/users/kalosproo",{headers:{Accept:"application/vnd.github+json",...(token ? {Authorization:"Bearer "+token} : {})},next:{revalidate:3600},signal:AbortSignal.timeout(2500)})
    if(response.ok){
      const user=await response.json()
      if(typeof user.public_repos==="number" && Number.isInteger(user.public_repos)) return user.public_repos
    }
  } catch {}
}
async function Stats() {
  const count=await repositoryCount()
  return <p>{count!==undefined && <><Counter value={count}/> public repositories · </>}<a href={site.github}>View GitHub ↗</a></p>
}
export function GithubStats(){return <div><p className="eyebrow">GitHub</p><Suspense fallback={<p><a href={site.github}>View GitHub ↗</a></p>}><Stats/></Suspense></div>}
