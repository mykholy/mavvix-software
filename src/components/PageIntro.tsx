import Link from "next/link";
import { localizePath } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
type Crumb={label:string;href?:string};
export function PageIntro({eyebrow,title,text,breadcrumbs,locale,compact=false}:{eyebrow?:string;title:string;text:string;breadcrumbs?:Crumb[];locale?:Locale;compact?:boolean}) {
 return <section className="site-intro" style={compact?{paddingBlock:"clamp(2rem,4vw,3.5rem)"}:undefined}>
  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
   {breadcrumbs?.length && locale ? <nav aria-label={locale==="ar"?"مسار التنقل":"Breadcrumb"} className="mb-7"><ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-100/80">{breadcrumbs.map((c,i)=><li key={c.label} className="inline-flex items-center gap-2">{c.href?<Link href={localizePath(locale,c.href)} className="hover:text-white">{c.label}</Link>:<span aria-current="page" className="text-white">{c.label}</span>}{i<breadcrumbs.length-1?<span aria-hidden="true">/</span>:null}</li>)}</ol></nav>:null}
   {eyebrow?<p className="text-xs font-bold uppercase tracking-[.19em] text-cyan-300">{eyebrow}</p>:null}
   <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">{title}</h1>
   <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{text}</p>
  </div>
 </section>;
}
