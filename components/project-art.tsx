const scenes = {
  finvace: ["#e7ba77","M24 145L85 105L122 122L173 63L208 89L274 27M239 27H274V62"],
  "my-trip-bud": ["#93d2ca","M34 126C54 32 135 166 151 83S228 19 264 56M25 126a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M241 48L272 58L260 25"],
  "b-log-tracker": ["#ffad89","M150 25a65 65 0 1 1 -1 0M150 42V90L184 110M142 10H158"],
  chesli: ["#b5b3ea","M92 148H209L194 132C215 79 182 36 138 41L119 21L116 50L79 94L99 108L137 88Q141 110 107 132ZM106 133H194M126 66H129"],
  "life-os": ["#e8a9bc","M21 112Q48 12 78 85T139 88T205 83T278 61M18 145H282"],
  "lifeos-graphy": ["#9ec3ec","M150 24a66 66 0 1 1 -1 0M124 69V75M176 69V75M117 106Q150 148 183 106"],
  trailmark: ["#adc897","M29 148H89V115H149V80H209V44H270M210 43V12L244 22L210 32"],
  "loggy-gig": ["#e8aa97","M63 144V96H92V144ZM111 144V63H140V144ZM159 144V85H188V144ZM207 144V31H236V144Z"],
  biblibox: ["#e5a4ad","M60 78H240V151H60ZM60 78L52 47L226 13L234 44ZM94 39L119 66M151 28L176 55M137 95L171 115L137 135Z"],
  "iete-forum-desk": ["#9acbdc","M71 41H229V150H71ZM71 71H229M104 23V52M196 23V52M119 110L141 129L184 88"],
  "u-do": ["#b6c99e","M62 44L71 53L89 31M113 44H232M62 91L71 100L89 78M113 91H211M62 139L71 148L89 126M113 139H183"],
  yoururl: ["#c5aedc","M138 112L117 133A32 32 0 0 1 72 88L104 56Q124 36 149 59M162 68L183 47A32 32 0 0 1 228 92L196 124Q176 144 151 121M117 113L183 67"],
  upfix: ["#c7be93","M50 145H250M74 145V68H226V145M54 68L150 20L246 68ZM123 110L142 129L179 89"],
}

export function ProjectArt({slug}:{slug:string}) {
  const [color,path]=scenes[slug as keyof typeof scenes]
  return <div className="project-art" style={{backgroundColor:color}} aria-hidden="true">
    <svg viewBox="0 0 300 180" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path className="art-shadow" d={path} strokeWidth="9" transform="translate(3 5)"/>
      <path className="art-trace" d={path} pathLength="1" strokeWidth="6"/>
    </svg>
  </div>
}
