import PDFDocument from "pdfkit"
import {milestones,projects,site,skills} from "@/content/site"

export const dynamic="force-static"
export async function GET(){
  const pdf=new PDFDocument({size:"A4",margin:48,info:{Title:site.name+" · Résumé",Author:site.name}})
  const chunks:Buffer[]=[]
  const finished=new Promise<Buffer>((resolve,reject)=>{
    pdf.on("data",chunk=>chunks.push(chunk))
    pdf.on("error",reject)
    pdf.on("end",()=>resolve(Buffer.concat(chunks)))
  })
  pdf.font("Times-Bold").fontSize(30).text(site.name)
  pdf.font("Helvetica").fontSize(11).text(site.role).text(site.location).text(site.email)
  pdf.text(site.url,{link:site.url}).moveDown()
  pdf.fontSize(10).text(site.summary)
  pdf.moveDown().font("Times-Bold").fontSize(16).text("Education")
  pdf.font("Helvetica").fontSize(10).text(site.education)
  pdf.moveDown().font("Times-Bold").fontSize(16).text("Selected projects")
  for(const project of projects.slice(0,6)) pdf.font("Helvetica").fontSize(10).text(project.name+" · "+project.description,{paragraphGap:3})
  pdf.moveDown().font("Times-Bold").fontSize(16).text("Leadership and achievements")
  for(const [,milestone] of milestones.slice(1)) pdf.font("Helvetica").fontSize(10).text(milestone,{paragraphGap:3})
  pdf.moveDown().font("Times-Bold").fontSize(16).text("Skills")
  for(const [label,skill] of skills) pdf.font("Helvetica").fontSize(9).text(label+" · "+skill,{paragraphGap:2})
  pdf.end()
  return new Response(new Uint8Array(await finished),{headers:{"Content-Type":"application/pdf","Content-Disposition":'attachment; filename="Rahul-Muttukuru-Resume.pdf"'}})
}
