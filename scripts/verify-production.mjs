/**
 * Read-only production release gate. Does not submit contact forms or mutate the Lead API.
 *
 * Usage:
 *   npm run verify:production
 *   EXPECTED_COMMIT=<40-character-main-SHA> npm run verify:production
 *   SITE_ORIGIN=https://staging.mavvix.com npm run verify:production
 *
 * A pass proves representative HTML and build identity at the origin from the
 * execution network, NOT all-browser QA or server-side lead delivery.
 */
const origin=(process.env.SITE_ORIGIN??"https://mavvix.com").replace(/\/$/,"");
const expected=process.env.EXPECTED_COMMIT?.trim().toLowerCase();
const issues=[];
let accessDenied=false;
function checkResponse(resp,path){
  if(resp.status===200)return;
  if(resp.status===401||resp.status===403)accessDenied=true;
  const diagnostics=Object.fromEntries(["server","via","cf-ray","cf-mitigated","x-cache","content-type","retry-after"].map(k=>[k,resp.headers.get(k)]).filter(([,v])=>v!==null));
  console.error("HTTP diagnostic:",JSON.stringify({path:path.split("?")[0],status:resp.status,finalOrigin:new URL(resp.url).origin,headers:diagnostics}));
  throw Error(path.split("?")[0]+" HTTP "+resp.status);
}
async function request(path,kind="html"){
  const u=origin+path;
  const resp=await fetch(u,{redirect:"follow",cache:"no-store",headers:{Accept:kind==="json"?"application/json":"text/html"},signal:AbortSignal.timeout(20000)});
  checkResponse(resp,path);
  const text=await resp.text();
  return {text,headers:resp.headers,url:resp.url};
}
function assert(label,condition){if(!condition)issues.push(label);}
try{
  const {text}=await request("/release.json?release_audit="+Date.now(),"json");
  const release=JSON.parse(text);
  console.log("Deployed commit:",release.commit,"Build time:",release.builtAt);
  assert("release metadata has full git SHA",/^[0-9a-f]{40}$/i.test(String(release.commit)));
  assert("release metadata has build timestamp",!Number.isNaN(Date.parse(release.builtAt)));
  if(expected)assert("wrong deployed commit (expected "+expected+", got "+release.commit+")",release.commit===expected);
}catch(error){issues.push("Cannot read release marker: "+String(error))}
const localizations=[["ar","مشاركة المقال","شارك الدليل"],["en","Share article","Share this guide"]];
for(const [locale,shareNav,shareText] of localizations){
  try {
    const home=await request("/"+locale);
    assert(locale+" homepage lang",new RegExp('<html\\b[^>]*\\blang="'+locale+'"').test(home.text));
    assert(locale+" accessibility skip link",home.text.includes('href="#main-content"'));
    for(const path of ["about","process","faq","privacy-policy","terms","refund-policy"])
      assert(locale+" missing footer route "+path,home.text.includes('href="/'+locale+'/'+path+'"'));
    for(const sector of ["home-care","travel","construction"]){
      const campaign=await request("/"+locale+"/campaigns/"+sector);
      assert(locale+" "+sector+" interactive preview",campaign.text.includes("data-campaign-preview"));
      assert(locale+" "+sector+" form",campaign.text.includes('id="request"'));
    }
    const referral=await request("/"+locale+"/referral-partners");
    assert(locale+" referral application form",referral.text.includes('id="apply"'));
    const portfolio=await request("/"+locale+"/portfolio");
    assert(locale+" portfolio gallery",portfolio.text.includes('id="project-experiences"'));
    const article=await request("/"+locale+"/insights/ecommerce-order-confirmation-reduce-returns");
    assert(locale+" article share present",article.text.includes(shareNav)||article.text.includes(shareText));
    const solutions=await request("/"+locale+"/solutions/ecommerce-order-operations");
    assert(locale+" solution local artwork",solutions.text.includes("ecommerce-hero-storefront-cart-checkout.webp"));
    assert(locale+" solution duplicate generic CTA",!solutions.text.includes(locale==="ar"?"نبدأ بتقييم الموجود قبل ما نبني جديد":"Assess existing software before building more"));
  }catch(error){issues.push(locale+": "+String(error))}
}
try {
  const robots=await fetch(origin+"/robots.txt",{cache:"no-store",signal:AbortSignal.timeout(20000)});
  checkResponse(robots,"/robots.txt");
  const txt=await robots.text();
  assert("robots has canonical XML sitemap",/^Sitemap:\s*https:\/\/mavvix\.com\/sitemap\.xml\s*$/mi.test(txt));
  assert("robots does not advertise RSS as a sitemap",!/^Sitemap:.*\/feed\.xml\s*$/mi.test(txt));
  const feed=await fetch(origin+"/feed.xml",{cache:"no-store",signal:AbortSignal.timeout(20000)});
  checkResponse(feed,"/feed.xml");
}catch(error){issues.push("Crawler metadata: "+String(error))}
try {
  const {text}=await request("/api/leads","json");
  const capability=JSON.parse(text);
  assert("Lead intake capability enabled",capability.enabled===true);
  console.log("Lead intake capability:",capability.enabled===true?"enabled":"disabled");
}catch(error){issues.push("Lead intake read-only capability: "+String(error))}
if(issues.length){for(const i of issues)console.error("FAIL:",i);process.exitCode=accessDenied?3:1;if(accessDenied)console.error("ACCESS DENIED: check hosting/CDN access logs and deployment from an authorized network; this is not proof of a failed deployment. Do not disable protection or bypass the challenge.");}
else console.log("PASS: deployed revision, bilingual content, CTA, sharing and robots");
