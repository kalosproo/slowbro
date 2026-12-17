import type {NextConfig} from "next"
const config: NextConfig = {
  async redirects(){
    return [{
      source:"/:path*",
      has:[{type:"host",value:"muttukururahul\\.vercel\\.app"}],
      destination:"https://rahulmuttukuru.vercel.app/:path*",
      permanent:true,
    }]
  },
  outputFileTracingRoot:process.cwd(),
  turbopack:{root:process.cwd()},
  serverExternalPackages:["pdfkit"],
  outputFileTracingIncludes:{"/works/*":["./content/case-studies/*.mdx"]},
}
export default config
