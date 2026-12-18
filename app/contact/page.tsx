import {Lettering} from "@/components/lettering"
import {CopyEmail,HireForm} from "@/components/client"
import {SectionHeader} from "@/components/ui"
import {copy,site} from "@/content/site"
import {metadataFor} from "@/lib/metadata"

export const metadata=metadataFor("Contact",copy.contactIntro,"/contact")
export default function Contact(){
  const channels=[["Instagram",site.instagram,"@rahul_muttukuru"],["LinkedIn",site.linkedin,"Rahul Muttukuru"],["GitHub",site.github,"@kalosproo"]]
  return <section className="frame page"><header className="page-heading"><p className="eyebrow">Contact</p><h1><Lettering>{copy.contactTitle}</Lettering></h1><p>{copy.contactIntro}</p></header>
    <div className="split"><section><SectionHeader title="Find me"/><dl className="rows contact-rows"><div><dt>Email</dt><dd><a href={'mailto:'+site.email}>{site.email}</a><CopyEmail/></dd></div>
    {channels.map(([label,href,value])=><div key={label}><dt>{label}</dt><dd><a href={href}>{value} <span aria-hidden="true">↗</span></a></dd></div>)}</dl></section>
    <section><SectionHeader title="Hire me"/><HireForm/></section></div></section>
}
