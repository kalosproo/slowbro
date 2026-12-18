import Image from "next/image"

export function ProjectArt({slug}:{slug:string}) {
  return <div className="project-art" aria-hidden="true">
    <div className="devices">
      <div className="laptop">
        <Image unoptimized src={`/previews/${slug}-desktop.webp`} alt="" width={1280} height={800}/>
      </div>
      <div className="phone">
        <Image unoptimized src={`/previews/${slug}-mobile.webp`} alt="" width={390} height={844}/>
      </div>
    </div>
  </div>
}
