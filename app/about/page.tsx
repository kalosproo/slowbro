import {Lettering} from "@/components/lettering"
import {Counter} from "@/components/client"
import {Resume, Rows, SectionHeader} from "@/components/ui"
import {copy, milestones, projects, site, skills} from "@/content/site"
import {metadataFor} from "@/lib/metadata"
import {GithubStats} from "@/components/github-stats"

export const metadata=metadataFor(copy.aboutTitle,site.summary,"/about")
export default function About() {
  return <div className="frame page"><header className="page-heading"><p className="eyebrow">{site.role}</p><h1><Lettering>{copy.aboutTitle}</Lettering><span>.</span></h1><p>{site.summary}</p></header>
    <section className="section split"><div><SectionHeader title="Values"/><p>{copy.values}</p></div><div className="stat"><strong><Counter value={projects.length}/></strong> projects in this portfolio</div></section>
    <section className="section"><SectionHeader title="Timeline"/><Rows items={milestones}/></section>
    <section className="section"><SectionHeader title="Skills"/><Rows items={skills}/></section>
    <section className="section split"><GithubStats/><Resume/></section>
  </div>
}
