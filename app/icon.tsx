import {ImageResponse} from "next/og"

export const size={width:64,height:64}
export const contentType="image/png"
export default function Icon(){
  return new ImageResponse(<div style={{display:"flex",width:"100%",height:"100%",alignItems:"center",justifyContent:"center",background:"#151411",color:"#dfb980",fontSize:23}}>RM.</div>,size)
}
