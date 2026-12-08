import Link from "next/link"
import {Accordion, Badge, ButtonLink, ProjectCard, Resume, Rows, SectionHeader} from "@/components/ui"
import {copy, faq, now, process, projects, services, site} from "@/content/site"

export default function Home() {
  return <>
    <section className="frame hero">
      <div className="hero-meta"><p className="eyebrow">{site.role}</p><Badge>{site.availability}</Badge></div>
      <h1>Rahul<br/><em>Muttukuru<span>.</span></em></h1>
      <div className="hero-base"><div><p className="tagline">{site.tagline}</p><p className="eyebrow">{site.location}</p></div><div className="actions"><ButtonLink href="/works">View work</ButtonLink><ButtonLink href="/contact" secondary>Hire me</ButtonLink></div></div>
    </section>
    <section className="work-strip" aria-label="Project shortcuts"><div className="frame strip-inner">{projects.map(p=><Link key={p.slug} href={'/works/'+p.slug} prefetch={false}>{p.name} <span aria-hidden="true">↗</span></Link>)}</div></section>
    <section className="frame section"><SectionHeader title={copy.workTitle} label="Portfolio"/><div className="projects featured">{projects.slice(0,3).map(p=><ProjectCard key={p.slug} project={p}/>)}</div><ButtonLink href="/works" secondary>All projects</ButtonLink></section>
    <div className="marquee"><span className="sr-only">React, Firebase, Next.js, TypeScript, Claude Code and Vercel</span><div aria-hidden="true">{Array.from({length:4},(_,i)=><span key={i}>React ◆ Firebase ◆ Next.js ◆ TypeScript ◆ Claude Code ◆ Vercel ◆ </span>)}</div></div>
    <section className="frame section"><SectionHeader title="What I do"/><Rows items={services}/></section>
    <section className="frame section split"><div><SectionHeader title={copy.aiTitle}/><p>{copy.aiBody}</p></div><div><SectionHeader title="Process"/><ol>{process.map(step=><li key={step}>{step}</li>)}</ol></div></section>
    <section className="frame section"><SectionHeader title="Now" label="Bujji"/><Rows items={now}/></section>
    <section className="frame section split"><div><SectionHeader title={copy.aboutTitle}/><p>{site.summary}</p><ButtonLink href="/about" secondary>More about me</ButtonLink></div><Resume/></section>
    <section className="frame section"><SectionHeader title="FAQ"/><Accordion items={faq}/></section>
    <section className="frame section cta"><SectionHeader title={copy.contactTitle}/><ButtonLink href="/contact">Get in touch</ButtonLink></section>
  </>
}
