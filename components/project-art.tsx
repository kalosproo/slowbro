import Image from "next/image"

const colors = {
  finvace: "#e7ba77",
  "my-trip-bud": "#93d2ca",
  "b-log-tracker": "#ffad89",
  chesli: "#b5b3ea",
  "life-os": "#e8a9bc",
  "lifeos-graphy": "#9ec3ec",
  trailmark: "#adc897",
  "loggy-gig": "#e8aa97",
  biblibox: "#e5a4ad",
  "iete-forum-desk": "#9acbdc",
  "u-do": "#b6c99e",
  yoururl: "#c5aedc",
  upfix: "#c7be93",
}

export function ProjectArt({slug}:{slug:string}) {
  const color=colors[slug as keyof typeof colors]
  return <div className="project-art" style={{backgroundColor:color}} aria-hidden="true">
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
