import Link from "@/components/ink-link"
import {Lettering} from "@/components/lettering"
import PortraitIntro from "@/components/portrait-intro"
import ProjectStack from "@/components/project-stack"
import Image from "next/image"
import {Accordion, ButtonLink, ProjectFeature, Resume, Rows, SectionHeader} from "@/components/ui"
import {TechMarquee,WorkRail} from "@/components/work-rail"
import {copy, faq, now, process, projects, services, site} from "@/content/site"

function Signature(){
  return <>{"Rahul".split("").map((letter,index)=><i key={index}>{letter}</i>)}</>
}

export default function Home() {
  return <>
    <PortraitIntro/>
    <section className="hero">
      <div className="poster">
        <h1 className="hero-name" aria-label={site.name}><span><Signature/></span></h1>
        <div className="portrait"><Image priority unoptimized src="/rahul.webp" width={1254} height={1254} alt="Illustration of Rahul Muttukuru"/></div>
        <div className="poster-links">
          <p>{site.role}</p>
          <a href="#selected-work">View work <b aria-hidden="true">↗</b></a>
          <Link href="/contact">Get in touch</Link>
        </div>
      </div>
      <aside className="intro">
        <p>Hi, I’m <strong>Rahul.</strong> I design and build <strong>web apps</strong> for everyday tasks, from managing money to planning trips.</p>
        <div className="cv">
          <span>Résumé</span>
          <div>Rahul Muttukuru<small>{site.role}</small><a href="/resume.pdf" download>Download CV <b aria-hidden="true">↓</b></a></div>
          <span>{site.availability}</span>
        </div>
      </aside>
    </section>
    <section className="frame statement">
      <h2><Lettering>I build tools for the things I do every day.</Lettering> <span className="statement-detail"><Lettering>Track my work, plan a trip, or make time to focus.</Lettering></span></h2>
      <div>{["Next.js","React","TypeScript","Firebase","MongoDB","Vercel"].map(skill=><span key={skill}>{skill}</span>)}</div>
    </section>
    <section className="frame section showcase" id="selected-work" tabIndex={-1}>
      <ProjectStack total={projects.length}>
      <div className="project-features">{projects.map(project=><ProjectFeature key={project.slug} project={project}/>)}</div>
      </ProjectStack>
    </section>
    <WorkRail/>
    <TechMarquee/>
    <section className="frame section"><SectionHeader title="What I do"/><Rows items={services}/></section>
    <section className="frame section split"><div><SectionHeader title={copy.aiTitle}/><p>{copy.aiBody}</p></div><div><SectionHeader title="Process"/><ol>{process.map(step=><li key={step}>{step}</li>)}</ol></div></section>
    <section className="frame section"><SectionHeader title="Now"/><Rows items={now}/></section>
    <section className="frame section split profile"><Image unoptimized src="/photo.webp" width={720} height={720} alt="Rahul Muttukuru"/><div><SectionHeader title={copy.aboutTitle}/><p>{site.summary}</p><ButtonLink href="/about" secondary>More about me</ButtonLink><Resume/></div></section>
    <section className="frame section"><SectionHeader title="FAQ"/><Accordion items={faq}/></section>
    <section className="closing"><a href={"mailto:"+site.email}>{site.email} ↗</a><ButtonLink href="/contact">Get in touch</ButtonLink><div className="signature" aria-hidden="true"><Signature/></div></section>
  </>
}
