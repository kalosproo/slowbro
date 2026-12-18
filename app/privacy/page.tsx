import {Lettering} from "@/components/lettering"
import {copy,site} from "@/content/site"
import {metadataFor} from "@/lib/metadata"
export const metadata=metadataFor("Privacy","How this portfolio handles inquiry data.","/privacy")
export default function Privacy() {return <section className="frame page"><header className="page-heading"><h1><Lettering>Privacy</Lettering><span>.</span></h1></header><div className="prose"><p>{copy.privacy}</p><p>For questions, email <a href={'mailto:'+site.email}>{site.email}</a>.</p></div></section>}
