import {Lettering} from "@/components/lettering"
import {copy} from "@/content/site"
import {ButtonLink} from "@/components/ui"
export default function NotFound(){return <section className="frame page"><header className="page-heading"><p className="eyebrow">404</p><h1><Lettering>{copy.notFound}</Lettering></h1></header><ButtonLink href="/">Back home</ButtonLink></section>}
