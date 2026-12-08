import {createHash,randomUUID} from "node:crypto"
import {cert,getApps,initializeApp} from "firebase-admin/app"
import {getFirestore, Timestamp} from "firebase-admin/firestore"
import {Resend} from "resend"
import {z} from "zod"
import {site,types} from "@/content/site"

const schema=z.object({
  name:z.string().trim().min(2).max(100).regex(/^[^\r\n]+$/),
  email:z.email().max(254),
  type:z.enum(types),
  message:z.string().trim().min(10).max(4000),
  website:z.string().max(500).optional(),
}).strict()
const windowMs=15*60*1000

export async function POST(request:Request) {
  const respond=(message:string,status=200)=>Response.json({message},{status})
  if (!request.headers.get("content-type")?.startsWith("application/json")) return respond("Send your inquiry as JSON.",415)
  const reader=request.body?.getReader()
  if (!reader) return respond("Inquiry is missing.",400)
  const decoder=new TextDecoder()
  let bytes=0
  let input=""
  try {
    for (;;) {
      const {done,value}=await reader.read()
      if(done) break
      bytes+=value.length
      if(bytes>24_000){await reader.cancel();return respond("Your inquiry is too long.",413)}
      input+=decoder.decode(value,{stream:true})
    }
    input+=decoder.decode()
  } catch {return respond("Couldn’t read your inquiry.",400)}
  let data:unknown
  try {data=JSON.parse(input)} catch {return respond("Invalid inquiry.",400)}
  const parsed=schema.safeParse(data)
  if(!parsed.success) return respond("Check your name, email, inquiry type, and message.",400)
  const {website,...inquiry}=parsed.data
  if(website) return respond("Thanks for reaching out.")
  const {FIREBASE_PROJECT_ID:projectId,FIREBASE_CLIENT_EMAIL:clientEmail,FIREBASE_PRIVATE_KEY:privateKey,RESEND_API_KEY:apiKey,RESEND_FROM:from}=process.env
  if(!projectId || !clientEmail || !privateKey || !apiKey || !from) return respond("The form is unavailable. Please email me directly.",503)
  try {
    const app=getApps()[0] ?? initializeApp({credential:cert({projectId,clientEmail,privateKey:privateKey.replace(/\\n/g,"\n")})})
    const db=getFirestore(app)
    const now=Date.now()
    const ip=(process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() : undefined) || "local"
    const rateKey=createHash("sha256").update(ip).digest("hex")
    const bucket=db.collection("hireRateLimits").doc(rateKey)
    const record=db.collection("hireSubmissions").doc(randomUUID())
    const accepted=await db.runTransaction(async transaction=>{
      const saved=(await transaction.get(bucket)).data()
      const active=saved && now < saved.expiresAt.toMillis()
      const count=active ? Number(saved.count) : 0
      if(count>=4) return false
      transaction.set(bucket,{count:count+1,expiresAt:active ? saved.expiresAt : Timestamp.fromMillis(now+windowMs)})
      transaction.create(record,{...inquiry,createdAt:Timestamp.fromMillis(now),notification:"pending"})
      return true
    })
    if(!accepted) return respond("Too many inquiries. Try again in a few minutes.",429)
    try {
      const result=await new Resend(apiKey).emails.send({from,to:site.email,replyTo:inquiry.email,
        subject:"Portfolio inquiry · "+inquiry.type,
        text:inquiry.name+" <"+inquiry.email+">\n\n"+inquiry.message},{idempotencyKey:record.id})
      await record.update({notification:result.error ? "failed" : "sent"})
    } catch (error) {
      console.error("Inquiry notification failed",error instanceof Error ? error.name : "unknown")
    }
    return respond("Thanks for reaching out. Your inquiry was saved.")
  } catch (error) {
    console.error("Inquiry storage failed",error instanceof Error ? error.name : "unknown")
    return respond("The form is unavailable. Please email me directly.",503)
  }
}
