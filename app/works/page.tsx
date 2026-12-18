import {Lettering} from "@/components/lettering"
import {WorkFilter} from "@/components/client"
import {copy} from "@/content/site"
import {metadataFor} from "@/lib/metadata"

export const metadata=metadataFor("All projects",copy.workIntro,"/works")
export default function Works() {
  return <section className="frame page"><header className="page-heading"><p className="eyebrow">Portfolio</p><h1><Lettering>All projects</Lettering><span>.</span></h1><p>{copy.workIntro}</p></header><WorkFilter/></section>
}
