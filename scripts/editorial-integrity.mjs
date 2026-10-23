import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = path => readFileSync(path,"utf8");

function decodeExport(file, marker) {
 const source = read(file);
 const start = source.indexOf(marker);
 assert.ok(start>=0,"Unable to find serialized export in "+file);
 return JSON.parse(source.slice(start+marker.length).trim().replace(/;\s*$/,""));
}
const newGuides=[
 ...decodeExport("src/data/extra-insights.ts"," = "),
 ...decodeExport("src/data/extra-insights-more.ts"," = "),
];
const expanded=decodeExport("src/data/expanded-services.ts","ServicePage[]=");
const serviceSeo=decodeExport("src/data/service-seo.ts"," = ");
const serviceSource=read("src/data/services.ts");
const solutionSource=read("src/data/solutions.ts");
const guideSource=read("src/data/insights.ts");
const slugPattern=/slug:\s*"([^"]+)"/g;
const serviceSlugs=new Set([...serviceSource.matchAll(slugPattern)].map(x=>x[1]));
expanded.forEach(item=>serviceSlugs.add(item.slug));
const solutionSlugs=new Set([...solutionSource.matchAll(slugPattern)].map(x=>x[1]));

assert.equal(newGuides.length,5,"Five researched industry guides expected");
assert.equal(new Set(newGuides.map(x=>x.slug)).size,newGuides.length,"Duplicate article slugs");
for(const article of newGuides) {
 assert.match(article.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/,"Invalid article slug");
 assert.ok(serviceSlugs.has(article.relatedService),"Unknown service in "+article.slug);
 assert.ok(solutionSlugs.has(article.relatedSolution),"Unknown solution in "+article.slug);
 assert.ok(article.sections.length>=5,"Too little guidance in "+article.slug);
 assert.ok(!Number.isNaN(Date.parse(article.date+"T00:00:00Z")),"Invalid date in "+article.slug);
 for(const locale of ["ar","en"]) {
  assert.ok(article.title[locale].length>=35,"Weak title: "+article.slug+"/"+locale);
  assert.ok(article.description[locale].length>=50,"Missing description: "+article.slug+"/"+locale);
  assert.ok(article.intro[locale].length>=140,"Short introduction: "+article.slug+"/"+locale);
  const bodyLength=article.sections.reduce((n,x)=>n+x.body[locale].length,0);
  assert.ok(bodyLength>=1400,"Short article: "+article.slug+"/"+locale+" ("+bodyLength+")");
  assert.ok(article.sections.every(x=>x.heading[locale]?.length>=10),"Short section heading "+article.slug);
 }
}
assert.match(guideSource,/\.\.\.extraInsights\b/);
assert.match(guideSource,/\.\.\.extraInsightsMore\b/);
assert.equal(expanded.length,8,"Eight differentiated service details expected");
assert.equal(new Set(expanded.map(x=>x.suitedFor.ar.join("|"))).size,expanded.length,
 "Generic duplicated customer-audience sections found");
for(const item of expanded)for(const locale of ["ar","en"]) {
 assert.ok(item.body[locale]?.length>=120,"Short service intro "+item.slug+"/"+locale);
 assert.ok(item.suitedFor[locale]?.length>=3,"Weak buyer qualification "+item.slug+"/"+locale);
}
assert.equal(Object.keys(serviceSeo).length,12,"Expected twelve commercial SEO packages");
for(const [slug,entry] of Object.entries(serviceSeo)) {
 assert.ok(serviceSlugs.has(slug),"Unknown SEO service: "+slug);
 for(const locale of ["ar","en"]){
  assert.ok(entry.title[locale]?.length>=25,"Weak SEO title "+slug+"/"+locale);
  assert.ok(entry.description[locale]?.length>=75,"Weak SEO description "+slug+"/"+locale);
 }
}
const feed=read("src/app/feed.xml/route.ts");
assert.match(feed,/application\/rss\+xml/);
assert.match(feed,/escapeXml/);
assert.match(feed,/insights\.map|updated\.flatMap/);
assert.match(read("src/app/sitemap.ts"),/insights\.map/);
assert.match(read("src/app/[locale]/layout.tsx"),/application\/rss\+xml/);
assert.ok(!read("src/components/CaseModelCard.tsx").includes("الصورة:"),
 "Remove visible image caption label from portfolio");
assert.match(read("src/data/portfolio-visuals.ts"),/images\/mavvix/);
assert.match(read("src/app/[locale]/services/[service]/page.tsx"),/relatedGuides/);
console.log("PASS 5 long-form Arabic/English guides, 8 differentiated services, 12 commercial SEO entries, RSS, sitemap, image descriptions and relevant internal links");
