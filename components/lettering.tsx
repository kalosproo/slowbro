// Preserve word boundaries and native text selection in animated headings.
export function Lettering({children}:{children:string}){
  return <>{children.split(/(\s+)/).map((word,i)=>word.trim()
    ? <span className="word" key={i}>{Array.from(word,(char,j)=><i key={j}>{char}</i>)}</span>
    : word)}</>
}
