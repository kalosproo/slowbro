import type {MetadataRoute} from "next"
import {projects,site} from "@/content/site"
export default function sitemap():MetadataRoute.Sitemap {return ["","/works","/about","/contact","/privacy",...projects.map(p=>"/works/"+p.slug)].map(path=>({url:site.url+path}))}
