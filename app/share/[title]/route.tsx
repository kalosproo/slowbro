import {ImageResponse} from "next/og"
import {site} from "@/content/site"

export function GET(_request:Request,{params}:{params:Promise<{title:string}>}){
  return params.then(({title})=>new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:80,background:"#151411",color:"#f4ede0"}}>
      <span style={{fontSize:42,color:"#dfb980"}}>RM.</span><span style={{fontSize:78,maxWidth:1000}}>{title.slice(0,100)}</span><span style={{fontSize:28,color:"#dfb980"}}>{site.role}</span>
    </div>,{width:1200,height:630}))
}
