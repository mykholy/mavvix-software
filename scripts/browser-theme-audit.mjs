/**
 * Production-grade browser contrast audit over all localized sitemap URLs.
 *
 * Setup: npm install --no-save playwright && npx playwright install chromium
 * Run:   SITE_AUDIT_ORIGIN=https://mavvix.com npm run browser:check
 * Optional: SITE_AUDIT_MAX=20 SITE_AUDIT_CONCURRENCY=2
 *
 * Skips text above CSS images/gradients because a solid background cannot be
 * inferred reliably; these regions need visual QA using screenshots.
 */
let chromium;
try { ({chromium}=await import("playwright")); }
catch {
  console.error("Install Playwright for this optional audit: npm install --no-save playwright && npx playwright install chromium");
  process.exit(2);
}
const origin=(process.env.SITE_AUDIT_ORIGIN??"http://127.0.0.1:3000").replace(/\/$/,"");
const max=Number(process.env.SITE_AUDIT_MAX??"0");
const concurrency=Math.max(1,Math.min(4,Number(process.env.SITE_AUDIT_CONCURRENCY??"2")));
const errors=[],warnings=[],coverage={pages:0,measured:0,skippedGradients:0,skippedHidden:0};
const targets=[{name:"mobile",width:390,height:844},{name:"desktop",width:1440,height:900}];
const xml=await fetch(origin+"/sitemap.xml",{signal:AbortSignal.timeout(20000)}).then(async r=>{
 if(!r.ok)throw Error("sitemap HTTP "+r.status);
 return r.text();
});
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1].replaceAll("&amp;","&")).filter(u=>{
 try{return ["ar","en"].includes(new URL(u).pathname.split("/")[1]);}catch{return false;}
}).slice(0,max||undefined);
if(urls.length<2)throw Error("Sitemap has too few localized URLs: "+urls.length);
const jobs=urls.flatMap(url=>targets.flatMap(view=>["light","dark"].map(theme=>({url,view,theme}))));
const browser=await chromium.launch({headless:true});
let next=0;
async function work() {
 const context=await browser.newContext({ignoreHTTPSErrors:false,reducedMotion:"reduce",deviceScaleFactor:1});
 while(next<jobs.length){
  const job=jobs[next++];
  const page=await context.newPage();
  await page.setViewportSize({width:job.view.width,height:job.view.height});
  try {
   await page.addInitScript(value=>{
    localStorage.setItem("mavvix-theme",value);
    localStorage.setItem("mavvix-analytics-consent-v1","rejected");
   },job.theme);
   const targetUrl=new URL(job.url);const path=targetUrl.pathname+targetUrl.search;
   const response=await page.goto(origin+path,{waitUntil:"domcontentloaded",timeout:25000});
   if(!response || response.status()!==200)throw Error("HTTP "+response?.status());
   await page.waitForTimeout(120);
   const result=await page.evaluate(expected=>{
    const issues=[],stats={measured:0,skippedGradients:0,skippedHidden:0};
    const selectedTheme=document.documentElement.dataset.theme;
    if(selectedTheme!==expected.theme)issues.push({kind:"theme",value:selectedTheme});
    if(document.documentElement.lang!==expected.locale)issues.push({kind:"language",value:document.documentElement.lang});
    const srgb=v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;
    function rgba(str){
      const m=str?.match(/rgba?\(([^)]+)\)/);
      if(!m)return null;
      const p=m[1].replaceAll(","," ").replace("/"," ").split(/\s+/).filter(Boolean).map(Number);
      return p.length>=3&&p.slice(0,3).every(Number.isFinite)?[...p.slice(0,3),p.length>3?p[3]:1]:null;
    }
    function blend(top,bottom){
      return top.slice(0,3).map((x,i)=>x*top[3]+bottom[i]*(1-top[3]));
    }
    function bgColor(el){
      const chain=[];for(let node=el;node&&node.nodeType===1;node=node.parentElement)chain.unshift(node);
      let background=[255,255,255];let hasGradient=false;
      for(const node of chain){
        const st=getComputedStyle(node);
        if(st.backgroundImage!=="none" && st.backgroundImage!=="")hasGradient=true;
        const val=rgba(st.backgroundColor);
        if(val)background=blend(val,background);
      }
      return hasGradient?null:background;
    }
    const lum=color=>{
      const c=color.map(x=>srgb(Math.min(255,Math.max(0,x))/255));
      return c[0]*0.2126+c[1]*0.7152+c[2]*0.0722;
    };
    const candidates=document.querySelectorAll("h1,h2,h3,h4,p,li,a,button,label,small,summary,figcaption,td,th,span");
    for(const el of candidates){
      if(el.closest("[aria-hidden='true']")||!el.textContent?.trim()||!Array.from(el.childNodes).some(n=>n.nodeType===3&&n.textContent?.trim()))continue;
      const style=getComputedStyle(el),rect=el.getBoundingClientRect();
      if(style.visibility==="hidden"||style.display==="none"||rect.width<1||rect.height<1||Number(style.opacity)<0.99){stats.skippedHidden++;continue}
      const bg=bgColor(el);if(!bg){stats.skippedGradients++;continue;}
      const fg=rgba(style.color);if(!fg||fg[3]<0.98)continue;
      const l1=lum(fg.slice(0,3)),l2=lum(bg);
      const ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
      const size=parseFloat(style.fontSize),weight=parseInt(style.fontWeight,10)||400;
      const minimum=size>=24||(size>=18.66&&weight>=700)?3:4.5;
      stats.measured++;
      if(ratio+0.015<minimum)issues.push({
        kind:"contrast",tag:el.tagName,text:el.textContent?.trim().slice(0,85),
        ratio:Number(ratio.toFixed(2)),minimum,
        foreground:style.color,background:bg.map(x=>Math.round(x)).join(","),
        selector:(el.id?"#"+el.id:el.className?.toString()?.slice(0,140)??"")
      });
    }
    return {issues,stats};
   },{theme:job.theme,locale:new URL(job.url).pathname.startsWith("/ar")?"ar":"en"});
   coverage.pages++;coverage.measured+=result.stats.measured;
   coverage.skippedGradients+=result.stats.skippedGradients;
   coverage.skippedHidden+=result.stats.skippedHidden;
   for(const issue of result.issues.slice(0,30))errors.push({...job,issue});
   if(result.issues.length>30)warnings.push({...job,note:"More than 30 issues; showing first 30"});
  }catch(e){errors.push({...job,error:String(e)});}
  finally {await page.close();}
 }
 await context.close();
}
try {await Promise.all(Array.from({length:concurrency},()=>work()));}
finally {await browser.close();}
const report={origin,sitemapUrls:urls.length,scenarios:jobs.length,coverage,errors:errors.length,warnings:warnings.length,topErrors:errors.slice(0,80)};
console.log(JSON.stringify(report,null,2));
if(errors.length){console.error("FAIL: Browser contrast audit found "+errors.length+" issues");process.exitCode=1;}
else console.log("PASS: no measurable low-contrast text on solid surfaces across both themes/locales and mobile/desktop");
