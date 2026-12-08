import type {NextConfig} from "next"
const config: NextConfig = {
  outputFileTracingRoot:process.cwd(),
  turbopack:{root:process.cwd()},
  serverExternalPackages:["pdfkit"],
  outputFileTracingIncludes:{"/works/*":["./content/case-studies/*.mdx"]},
}
export default config
