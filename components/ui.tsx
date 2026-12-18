import {Lettering} from "@/components/lettering"
import Link from "@/components/ink-link"
import {ProjectArt} from "./project-art"
import {copy, projects} from "@/content/site"

export function ButtonLink({href, children, secondary=false}: {href:string,children:React.ReactNode,secondary?:boolean}) {
  return <Link href={href} prefetch={false} className={secondary ? "button secondary" : "button"}>{children}<span aria-hidden="true">↗</span></Link>
}

export function SectionHeader({label, title}: {label?:string,title:string}) {
  return <header className="section-heading">{label && <p className="eyebrow">{label}</p>}<h2><Lettering>{title}</Lettering></h2></header>
}

export function Badge({children}: {children:React.ReactNode}) {
  return <span className="badge"><i aria-hidden="true"/>{children}</span>
}

export function Rows({items}: {items:readonly (readonly string[])[]}) {
  return <dl className="rows">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

export function Accordion({items}: {items:readonly (readonly string[])[]}) {
  return <div className="accordion">{items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
}

export function ProjectCard({project}: {project:typeof projects[number]}) {
  return <Link href={'/works/'+project.slug} prefetch={false} className="project">
    <ProjectArt slug={project.slug}/>
    <div className="project-info"><div><p className="eyebrow"><b className="project-number">{project.number}</b>{project.category}</p><h2><Lettering>{project.name}</Lettering></h2></div><span aria-hidden="true">↗</span></div>
    <p className="muted">{project.description}</p>
  </Link>
}

export function ProjectFeature({project}: {project:typeof projects[number]}) {
  return <article className={"project-feature "+project.slug}>
    <Link className="feature-preview" href={"/works/"+project.slug} prefetch={false} aria-label={project.name+" case study"}>
      <ProjectArt slug={project.slug}/>
      <span className="feature-arrow" aria-hidden="true">↗</span>
    </Link>
    <div className="feature-notes"><div><p className="eyebrow"><b className="project-number">{project.number}</b>{project.category}</p><h3><Lettering>{project.name}</Lettering></h3></div><p>{project.description}</p><ButtonLink href={"/works/"+project.slug} secondary>View case study<span className="sr-only"> for {project.name}</span></ButtonLink></div>
  </article>
}

export function Resume() {
  return <aside className="resume"><div><p className="eyebrow">PDF</p><h3><Lettering>Résumé</Lettering></h3></div><ButtonLink href="/resume.pdf" secondary>{copy.resume}</ButtonLink></aside>
}
