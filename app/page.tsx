import {Accordion, Badge, ButtonLink, ProjectFeature, Resume, Rows, SectionHeader} from "@/components/ui"
import {TechMarquee,WorkRail} from "@/components/work-rail"
import {copy, faq, now, process, selectedWork, services, site} from "@/content/site"

export default function Home() {
  return <>
    <section className="frame hero">
      <div className="hero-orbit" aria-hidden="true">
        <div className="sculpture">{Array.from({length:18},(_,index)=>
          <i key={index} style={{transform:"rotateY("+index*10+"deg) rotateX(24deg)"}}/>
        )}</div>
      </div>
      <div className="hero-meta"><p className="eyebrow">{site.role}</p><Badge>{site.availability}</Badge></div>
      <h1><span className="hero-name"><span>Rahul</span></span><em className="hero-name"><span>Muttukuru<b>.</b></span></em></h1>
      <div className="hero-base"><div><p className="tagline">{site.tagline}</p><p className="eyebrow">{site.location}</p></div><div className="actions"><a className="button" href="#selected-work">View work <span aria-hidden="true">↓</span></a><ButtonLink href="/contact" secondary>Hire me</ButtonLink></div></div>
    </section>
    <section className="frame section showcase" id="selected-work" tabIndex={-1}>
      <SectionHeader title={copy.workTitle} label="Portfolio"/>
      <div className="project-features">{selectedWork.map(project=><ProjectFeature key={project.slug} project={project}/>)}</div>
      <ButtonLink href="/works" secondary>All projects</ButtonLink>
    </section>
    <WorkRail/>
    <TechMarquee/>
    <section className="frame section"><SectionHeader title="What I do"/><Rows items={services}/></section>
    <section className="frame section split"><div><SectionHeader title={copy.aiTitle}/><p>{copy.aiBody}</p></div><div><SectionHeader title="Process"/><ol>{process.map(step=><li key={step}>{step}</li>)}</ol></div></section>
    <section className="frame section"><SectionHeader title="Now" label="Bujji"/><Rows items={now}/></section>
    <section className="frame section split"><div><SectionHeader title={copy.aboutTitle}/><p>{site.summary}</p><ButtonLink href="/about" secondary>More about me</ButtonLink></div><Resume/></section>
    <section className="frame section"><SectionHeader title="FAQ"/><Accordion items={faq}/></section>
    <section className="frame section cta"><SectionHeader title={copy.contactTitle}/><ButtonLink href="/contact">Get in touch</ButtonLink></section>
  </>
}
