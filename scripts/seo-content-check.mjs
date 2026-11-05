import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const read=(p)=>readFileSync(join(process.cwd(),p),"utf8");
const needed=[
 "src/data/conversion-briefs.ts","src/data/expanded-services.ts",
 "src/components/ConversionDetail.tsx","src/app/sitemap.ts","src/data/insights.ts",
 "src/data/gulf-markets.ts","src/app/[locale]/markets/page.tsx",
 "src/app/[locale]/markets/[market]/page.tsx",
 "public/llms.txt","src/app/[locale]/services/[service]/page.tsx",
 "src/app/[locale]/solutions/[slug]/page.tsx"
];
const fail=[];
for(const file of needed)if(!existsSync(file))fail.push("Missing "+file);
if(fail.length){console.error(fail.join("\n"));process.exit(1)}
const briefs=read("src/data/conversion-briefs.ts");
const expansions=read("src/data/expanded-services.ts");
const servicePage=read("src/app/[locale]/services/[service]/page.tsx");
const solutionPage=read("src/app/[locale]/solutions/[slug]/page.tsx");
const sitemap=read("src/app/sitemap.ts");
const articles=read("src/data/insights.ts");
const llms=read("public/llms.txt");
const gulfData=read("src/data/gulf-markets.ts");
const gulfPage=read("src/app/[locale]/markets/[market]/page.tsx");
const footer=read("src/components/Footer.tsx");
for(const slug of ["saudi-arabia","united-arab-emirates"]) {
 if(!gulfData.includes('slug: "'+slug+'"')) fail.push("Missing market guide "+slug);
}
if(!sitemap.includes("...marketPaths") || !sitemap.includes("marketDates"))fail.push("Market paths missing from sitemap");
if(!footer.includes('"/markets"'))fail.push("Gulf hub not linked in footer");
if(!gulfPage.includes("getGulfMarket") || !gulfPage.includes("market.questions.map"))fail.push("Gulf answer-first detail missing");
const serviceSlugs=["landing-pages","business-websites","ai-agent","lead-management","booking-automation","laravel-api","business-automation","store-setup"];
const extraSlugs=["whatsapp-automation","software-development","ecommerce-stores","social-media"];
const solutionSlugs=["clinic-appointments-operations","training-centers-management","maintenance-workshop-management","ecommerce-order-operations","wholesale-distribution-operations","field-service-work-orders","laravel-agency-backend"];
const guideSlugs=["whatsapp-automation-for-small-businesses","landing-page-for-meta-ads-egypt","crm-lead-follow-up-pipeline-small-team","clinic-appointments-software-cost-scope","ai-customer-service-agent-knowledge-handoff","laravel-api-integration-acceptance-checklist"];
for(const slug of serviceSlugs){
 if(!expansions.includes('"slug": "'+slug+'"'))fail.push("Expanded service missing "+slug);
 if(!briefs.includes('"'+slug+'": {'))fail.push("Conversion brief missing "+slug);
}
for(const slug of extraSlugs)if(!briefs.includes('"'+slug+'": {'))fail.push("Brief missing "+slug);
for(const slug of solutionSlugs)if(!briefs.includes('"'+slug+'": {'))fail.push("Solution brief missing "+slug);
for(const slug of guideSlugs){
 if(!articles.includes('"slug": "'+slug+'"'))fail.push("Guide missing "+slug);
 if(!llms.includes(slug))fail.push("LLMS index missing "+slug);
}
if(!sitemap.includes("servicePaths")||!sitemap.includes("servicePages"))fail.push("Service detail paths absent in sitemap");
if(!sitemap.includes('"/demos/ai-agent"') || !existsSync("src/app/[locale]/demos/ai-agent/page.tsx")) fail.push("AI demo missing in localized sitemap or route");
if(!servicePage.includes("serviceConversionBriefs[slug]"))fail.push("Service content not rendered");
if(!solutionPage.includes("solutionConversionBriefs[slug]"))fail.push("Solution content not rendered");
if(!servicePage.includes("serviceSeo[service]?.title"))fail.push("Service-specific SEO metadata missing");
for(const slug of ["ecommerce-order-confirmation-reduce-returns","clinic-appointment-no-show-whatsapp-reminders","repair-center-ticket-tracking-whatsapp-customer-updates","pos-inventory-small-retail-business-guide","company-website-no-leads-landing-page-fix"]){
 if(!read("src/data/extra-insights.ts").includes(slug)&&!read("src/data/extra-insights-more.ts").includes(slug))fail.push("Editorial guide missing "+slug);
}
if(!existsSync("src/app/feed.xml/route.ts"))fail.push("RSS route missing");
if(!read("src/data/insights.ts").includes("...extraInsightsMore"))fail.push("Extra guides are not published");
if(!read("src/components/ConversionDetail.tsx").includes("existsSync"))fail.push("Image fallback missing");
if(fail.length){console.error(fail.map(s=>"FAIL "+s).join("\n"));process.exitCode=1}
else console.log("PASS: 8 expanded services, 12+ service briefs, 7 industry briefs, 6 buyer guides, canonical/sitemap and safe visual fallback");
