export const site = {
  name: "Rahul Muttukuru",
  role: "Product & Systems Builder",
  tagline: "Not building apps. Building solutions.",
  location: "Tirupati, Andhra Pradesh, India",
  email: "Muttukururahul@gmail.com",
  url: "https://rahulmuttukuru.vercel.app",
  github: "https://github.com/kalosproo",
  linkedin: "https://linkedin.com/in/muttukururahul",
  instagram: "https://www.instagram.com/rahul_muttukuru/",
  summary: "I design, build, and deploy web applications end to end. I use Claude and Claude Code in my development workflow and lead technical events at SVCE.",
  footer: "built solo, shipped anyway.",
  availability: "Open to inquiries",
  education: "B.Tech, Electronics & Communication Engineering · SVCE Tirupati · 2024–2028 (expected)",
  nav: [{label:"Work", href:"/works"}, {label:"About", href:"/about"}, {label:"Contact", href:"/contact"}],
} as const

export const categories = ["Fintech", "Productivity", "Civic-tech", "SaaS", "Mobile", "Travel", "Games", "Entertainment"] as const
type Project = {
  slug: string
  name: string
  category: typeof categories[number]
  description: string
  stack: string[]
  live?: string
  repo?: string
  flow: string[]
}

const catalog: Project[] = [
  {slug:"finvace",name:"Finvace",category:"Fintech",description:"One portfolio for crypto, funds, and stocks, with a trade journal alongside your holdings.",stack:["React","Firebase","CoinGecko","mfapi.in","Twelve Data"],repo:"https://github.com/kalosproo/Finvace",live:"https://finvace.vercel.app",flow:["Market data APIs","Normalized prices","Portfolio + journal"]},
  {slug:"u-do",name:"U.Do",category:"Productivity",description:"Tasks, habits, money and planning in one place. Browse before signing in.",stack:["React","Firebase Auth","Firestore","Cloud Functions"],repo:"https://github.com/kalosproo/u-do",live:"https://u-do-sigma.vercel.app",flow:["React workspace","Firebase Auth","Cloud Functions + Firestore"]},
  {slug:"yoururl",name:"YourURL",category:"SaaS",description:"A URL shortener with accounts, link management, billing and a custom domain.",stack:["Next.js 15","MongoDB","NextAuth v5","Razorpay"],live:"https://yoururl.in",repo:"https://github.com/kalosproo/your-url",flow:["Dashboard or short link","Next.js","MongoDB / NextAuth / Razorpay"]},
  {slug:"loggy-gig",name:"Loggy Gig / GigTrack",repo:"https://github.com/kalosproo/Loggy-gig",category:"Mobile",description:"Gig earnings tracking for the web and Android.",stack:["JavaScript","Firebase","Firestore","Google Auth","Android WebView"],flow:["Record earnings","Firestore","Daily and weekly totals"]},
  {slug:"lifeos-graphy",name:"LifeOS Graphy",category:"Productivity",description:"A mood tracker with Google sign-in.",stack:["Next.js","Firebase","Firestore"],live:"https://lifeos-graphy.vercel.app",flow:["Next.js mood tracker","Google sign-in","Firestore"]},
  {slug:"upfix",name:"Upfix / CampusFix",category:"Civic-tech",description:"Report campus issues, assign responsibility, and confirm resolutions.",stack:["Next.js","TypeScript","Tailwind","shadcn/ui","PostgreSQL","Drizzle"],repo:"https://github.com/kalosproo/UpFix",live:"https://upfix.vercel.app",flow:["Student report","Staff assignment and resolution","Confirm or reopen"]},
  {
    slug: "my-trip-bud", name: "MyTripBud", category: "Travel",
    description: "Track savings for a solo trip or a shared goal with friends.",
    stack: ["Next.js","React","Firebase Authentication","Firestore","Anime.js"],
    repo: "https://github.com/kalosproo/My-Trip-Bud",
    flow: ["Choose a trip","Record savings","Review progress"],
  },
  {
    slug: "b-log-tracker", name: "B-log Tracker", category: "Productivity",
    description: "Clock in and out, then review total working hours by day.",
    stack: ["HTML","CSS","JavaScript","Firebase Authentication","Firestore"],
    repo: "https://github.com/kalosproo/B-log-Tracker",
    flow: ["Check in","Run timer","Group sessions by day"],
  },
  {
    slug: "chesli", name: "Chesli", category: "Games",
    description: "Review chess games with Stockfish and practise the moves you missed.",
    stack: ["Next.js","React","Stockfish","WebAssembly","chess.js"],
    repo: "https://github.com/kalosproo/chesli",
    flow: ["Import a game","Analyse in the browser","Practise mistakes"],
  },
  {
    slug: "life-os", name: "Life OS", category: "Productivity",
    description: "Chart daily emotion ratings and export a monthly view.",
    stack: ["React","Vite","Firebase","Firestore"],
    repo: "https://github.com/kalosproo/Life-Os",
    flow: ["Rate a day","Sync monthly records","Export chart"],
  },
  {
    slug: "trailmark", name: "Trailmark", category: "Productivity",
    description: "Connect product management skills to evidence, case studies and interview practice.",
    stack: ["Next.js","Supabase","Motion","Gemini"],
    repo: "https://github.com/kalosproo/trailmark",
    flow: ["Collect evidence","Track skills","Publish case studies"],
  },
  {
    slug: "biblibox", name: "Biblibox", category: "Entertainment",
    description: "Log movies, series and anime as you finish them, even without an account.",
    stack: ["Next.js","TypeScript","Supabase","Firebase Auth","TMDB"],
    live: "https://biblibox.vercel.app",
    repo: "https://github.com/kalosproo/biblibox",
    flow: ["Log a finished title","Review watch history","Share a public list"],
  },
  {
    slug: "iete-forum-desk", name: "IETE Forum Desk", category: "Civic-tech",
    description: "Coordinate meetings, attendance, events and follow-ups at SVCE’s IETE Student Forum.",
    stack: ["HTML","Firebase","Firestore","Google sign-in"],
    repo: "https://github.com/kalosproo/iete-forum-desk",
    flow: ["Plan agenda","Record decisions","Assign follow-ups"],
  },
]
const featured = ["u-do","trailmark","loggy-gig","biblibox"]
const ordered = featured.map(slug=>{
  const project=catalog.find(item=>item.slug===slug)
  if(!project) throw new Error("Unknown selected project "+slug)
  return project
})

export const projects = [...ordered,...catalog.filter(p=>!featured.includes(p.slug))]
  .map((project,index)=>({...project,number:(index+1)+"/"+catalog.length}))
export const selectedWork = projects.slice(0,featured.length)

export const services = [
  ["Build","Full-stack web applications with authentication, storage and integrations."],
  ["Design","Product flows, prototypes and interfaces built around the task at hand."],
  ["Ship","Take a working prototype through deployment and iteration."],
] as const
export const process = ["Define the problem and the smallest useful workflow.","Prototype the interface and model the data.","Build, test, and deploy the complete workflow."]
export const now = [["Building","Full-stack web products"],["Learning","AI-assisted development"],["Leading","IETE Student Chapter · SVCE"]]
export const faq = [
  ["What can I contact you about?","Use the contact form for a job, internship, freelance project, or collaboration."],
  ["How do you use AI in development?","I use Claude and Claude Code for spec-driven builds, debugging, and code review."],
  ["Where are you based?",site.location],
]
export const milestones = [
  ["2024–2028 (expected)",site.education],
  ["2026","Advanced at the national level in the 5G Innovation Hackathon with 5G-enabled pest detection for rice farmers."],
  ["2026–27","Chapter Leader & Planner, IETE Student Chapter, SVCE. Planned a 16-event calendar, an induction plan, and membership registration materials."],
  ["MSME Idea Hackathon 6.0","Submitted SMART BEAM, an adaptive headlight retrofit."],
  ["Community service","Nutrition awareness programme at a school in Tirupati."],
]
export const skills = [
  ["AI-assisted development","Claude, Claude Code, prompt engineering, spec-driven builds, debugging and review"],
  ["Frontend","React, Next.js App Router, TypeScript, Tailwind, shadcn/ui, HTML, CSS, JavaScript"],
  ["Backend and data","Firebase, MongoDB, PostgreSQL, Drizzle, Auth.js, Node.js, FastAPI, REST"],
  ["Tools and design","Git, GitHub, Vercel, Razorpay, Android WebView, CoinGecko, Twelve Data, mfapi.in, Canva, CapCut, UI/UX"],
  ["Product and leadership","Product thinking, rapid prototyping, event planning and coordination"],
]
export const types = ["Job","Internship","Freelance","Collab"] as const
export const copy = {
  workTitle:"Selected work", workIntro:"The applications and systems I’ve built.", aboutTitle:"About me",
  contactTitle:"Let’s build something.", contactIntro:"Tell me what you’re working on and where I can help.",
  aiTitle:"How I build with AI", aiBody:"I work from a spec, use Claude and Claude Code to accelerate implementation, and review the resulting changes as part of the build.",
  privacy:"The hire form uses your name, email, inquiry type, and message to handle and respond to your inquiry. Submissions are stored in Firebase and delivered through Resend. Vercel Analytics and Speed Insights measure visits and site performance.",
  notFound:"This page couldn’t be found.", resume:"Download résumé", values:"I value clear problem definitions, useful prototypes, and seeing a product through deployment.",
}
