import type {Metadata} from "next"
export function metadataFor(title: string, description: string, path: string): Metadata {
  const image = "/share/" + encodeURIComponent(title)
  return {title, description, alternates:{canonical:path},
    openGraph:{title,description,url:path,images:[image],type:"website"},
    twitter:{card:"summary_large_image",title,description,images:[image]}}
}
