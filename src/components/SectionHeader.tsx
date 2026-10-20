export function SectionHeader({eyebrow,title,text,align="start"}:{eyebrow?:string;title:string;text?:string;align?:"start"|"center"}) {
 return <div className={align==="center"?"mx-auto max-w-3xl text-center":"max-w-3xl"}>
  {eyebrow?<p className="brand-eyebrow mb-4">{eyebrow}</p>:null}
  <h2 className="brand-heading">{title}</h2>
  {text?<p className="brand-body mt-4 text-base">{text}</p>:null}
 </div>;
}
