import Link from "next/link"
import {copy, projects} from "@/content/site"

export function ButtonLink({href, children, secondary=false}: {href:string,children:React.ReactNode,secondary?:boolean}) {
  return <Link href={href} prefetch={false} className={secondary ? "button secondary" : "button"}>{children}<span aria-hidden="true">↗</span></Link>
}

export function SectionHeader({label, title}: {label?:string,title:string}) {
  return <header className="section-heading">{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2></header>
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
    <div className={'art '+project.slug} aria-hidden="true">
      <div className="art-window"><div className="art-bar"><i/><i/><i/></div><span>{project.name}</span><div className="art-lines"><i/><i/><i/><i/><i/><i/><i/></div></div>
    </div>
    <div className="project-info"><div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3></div><span aria-hidden="true">↗</span></div>
    <p className="muted">{project.description}</p>
  </Link>
}

export function ProjectFeature({project}: {project:typeof projects[number]}) {
  return <article className={"project-feature "+project.slug}>
    <Link className="feature-preview" href={"/works/"+project.slug} prefetch={false} aria-label={project.name+" case study"}>
      <div className="feature-art" aria-hidden="true">
        <div className="feature-window">
          <div className="art-bar"><i/><i/><i/></div>
          <strong>{project.name}</strong>
          <div className="feature-layout"><i/><i/><i/><i/><i/><i/><i/></div>
        </div>
      </div>
      <span className="feature-arrow" aria-hidden="true">↗</span>
    </Link>
    <div className="feature-notes"><div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3></div><p>{project.description}</p><ButtonLink href={"/works/"+project.slug} secondary>View case study<span className="sr-only"> for {project.name}</span></ButtonLink></div>
  </article>
}

export function Resume() {
  return <aside className="resume"><div><p className="eyebrow">PDF</p><h3>Résumé</h3></div><ButtonLink href="/resume.pdf" secondary>{copy.resume}</ButtonLink></aside>
}
