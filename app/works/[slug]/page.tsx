import {Lettering} from "@/components/lettering"
import {readFile} from "node:fs/promises"
import {join} from "node:path"
import {compileMDX} from "next-mdx-remote/rsc"
import {notFound} from "next/navigation"
import {projects} from "@/content/site"
import {ButtonLink} from "@/components/ui"
import {ProjectArt} from "@/components/project-art"
import {metadataFor} from "@/lib/metadata"

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){
  const {slug}=await params
  const project=projects.find(p=>p.slug===slug)
  if(!project) notFound()
  return metadataFor(project.name,project.description,"/works/"+slug)
}
export default async function CaseStudy({params}:Props){
  const {slug}=await params
  const index=projects.findIndex(p=>p.slug===slug)
  if(index<0) notFound()
  const project=projects[index]
  const next=projects[(index+1)%projects.length]
  const source=await readFile(join(process.cwd(),"content","case-studies",project.slug+".mdx"),"utf8")
  const {content}=await compileMDX({source,components:{h2:({children})=><h2>{typeof children==="string"?<Lettering>{children}</Lettering>:children}</h2>},options:{parseFrontmatter:true}})
  return <article className="frame page">
    <header className="page-heading"><p className="eyebrow"><b className="project-number">{project.number}</b>{project.category}</p><h1><Lettering>{project.name}</Lettering></h1><p>{project.description}</p></header>
    <ProjectArt slug={project.slug}/>
    <p className="stack">{project.stack.join(" · ")}</p>
    <div className="actions">{project.live && <ButtonLink href={project.live}>Live site</ButtonLink>}{project.repo && <ButtonLink href={project.repo} secondary>GitHub</ButtonLink>}</div>
    <div className="case-body">
      <div className="prose">{content}</div>
      <aside>
        <h2 className="eyebrow"><Lettering>Project workflow</Lettering></h2>
        <ol className="architecture">{project.flow.map((step,i)=>
          <li key={step}><span>{i+1}. </span>{step}</li>
        )}</ol>
      </aside>
    </div>
    <div className="case-next"><ButtonLink href={"/works/"+next.slug}>Next · {next.number}<span className="sr-only"> {next.name}</span></ButtonLink></div>
  </article>
}
