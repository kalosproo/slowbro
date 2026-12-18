import type {Metadata} from "next"
export function metadataFor(title: string, description: string, path: string): Metadata {
  const image = path==="/" ? "/rahul-muttukuru-amethyst.jpg" : "/share/" + encodeURIComponent(title)
  const preview = path==="/" ? "Explore Rahul Muttukuru’s 13 projects, from personal finance and travel planning to productivity tools." : description
  return {title, description, alternates:{canonical:path},
    openGraph:{title,description:preview,url:path,images:[{url:image,width:1200,height:630,alt:title+" — Product & Systems Builder"}],type:"website"},
    twitter:{card:"summary_large_image",title,description:preview,images:[image]}}
}
