import {Lettering} from "@/components/lettering"
import {notFound} from "next/navigation"
import {Accordion,Badge,ButtonLink,ProjectCard,Resume,Rows,SectionHeader} from "@/components/ui"
import {CopyEmail,Counter} from "@/components/client"
import {faq,projects,services} from "@/content/site"

export default function DesignSystem(){
  if(process.env.NODE_ENV!=="development") notFound()
  return <div className="frame page"><div className="page-heading"><h1><Lettering>Design system</Lettering></h1></div>
    <div className="actions"><ButtonLink href="/">Button</ButtonLink><ButtonLink href="/" secondary>Secondary</ButtonLink><Badge>Badge</Badge><CopyEmail/><Counter value={6}/></div>
    <section className="section"><SectionHeader title="Type and color" label="Tokens"/><Rows items={services}/></section>
    <section className="section split"><ProjectCard project={projects[0]}/><Resume/></section>
    <section className="section"><SectionHeader title="Accordion"/><Accordion items={faq}/></section>
  </div>
}
