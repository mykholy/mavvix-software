import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight, CheckCircle2, Code2, GitPullRequest, Gauge,
  Handshake, Layers3, LockKeyhole, PlugZap, ShieldCheck,
} from "lucide-react";
import { PartnerInquiryForm } from "@/components/PartnerInquiryForm";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";
import { localizePath } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.partners);
}

const copy = {
  en: {
    eyebrow: "Agency delivery partnerships · Remote from Egypt",
    headingFirst: "Your agency. Your clients.",
    headingSecond: "Our backend expertise.",
    intro: "A focused engineering partner for agencies that need Laravel development, APIs and integrations delivered with clear scope, reviews and handovers. Work stays under your client relationship.",
    primaryCta: "Discuss a partnership",
    secondaryCta: "Explore the delivery model",
    promise: ["Your client relationship stays yours", "A scoped pilot before a long-term commitment", "Documented, reviewable handovers"],
    flowEyebrow: "Our delivery checklist",
    flowTitle: "delivery-checklist.md",
    flow: ["Scope and acceptance criteria", "Sprint plan and progress notes", "Pull request, tests and review", "Release notes and handover"],
    topNote: "Built for agencies that need reliable execution, not another competing agency.",
    sectionCapabilitiesEyebrow: "What we can own",
    sectionCapabilitiesTitle: "Backend work, without the delivery ambiguity.",
    sectionCapabilitiesLead: "Bring us a defined engineering problem. We agree on the boundaries, milestones and acceptance criteria before writing production code.",
    capabilities: [
      { title: "Laravel & PHP engineering", description: "Business logic, REST APIs, authentication, admin workflows and maintainable application architecture.", points: ["Existing application improvements", "API design and integrations", "Codebase extensions"] },
      { title: "Third-party integrations", description: "Connect platforms and operational systems through documented interfaces and clear failure-handling.", points: ["Payments and webhooks", "CRM and fulfillment APIs", "Reliable background jobs"] },
      { title: "Stability & performance", description: "Investigate slow endpoints and production issues, prioritize fixes and document the changes.", points: ["Bug analysis and remediation", "Queries and performance", "Logging and observability"] },
      { title: "Ongoing technical delivery", description: "Reserve an agreed amount of engineering capacity with a prioritized backlog and regular status updates.", points: ["Sprint execution", "Code reviews and QA notes", "Technical handover"] },
    ],
    fitEyebrow: "Who this is for",
    fitTitle: "An extension of your team, not a replacement for it.",
    goodFit: "Strong fit",
    goodFitItems: [
      "Digital agencies selling websites or platforms that need reliable backend delivery.",
      "Product studios with overflow work or integration-heavy milestones.",
      "Teams with an existing Laravel product and a prioritized technical backlog.",
    ],
    notFit: "Probably not the right fit",
    notFitItems: [
      "Unscoped work with an expectation of unlimited changes at a fixed fee.",
      "A request to guarantee revenue, rankings or commercial results from code alone.",
      "An urgent production takeover without access, verification or a discovery step.",
    ],
    processEyebrow: "How delivery works",
    processTitle: "From brief to a handover your team can use.",
    process: [
      { number: "01", title: "Discovery & fit", description: "Share the problem, stack, constraints and timeline. We identify unknowns before quoting." },
      { number: "02", title: "Scope & proposal", description: "Agree on deliverables, acceptance criteria, dependencies, change requests and commercial terms." },
      { number: "03", title: "Build & review", description: "Work in agreed milestones with repo-based reviews, progress notes and test evidence appropriate to the scope." },
      { number: "04", title: "Release & handover", description: "Deliver documentation, deployment notes and a mutually agreed post-delivery support window." },
    ],
    engagementEyebrow: "Ways to work together",
    engagementTitle: "Start small. Scale only when delivery works.",
    engagements: [
      { tag: "Entry point", title: "Paid pilot", description: "One narrowly scoped sprint to evaluate communication, code quality and handover.", bullets: ["One clear outcome", "Defined fee and timeline", "Acceptance checklist"], foot: "Quoted after the brief" },
      { tag: "For defined work", title: "Project delivery", description: "A larger backend or integration milestone with planned review points.", bullets: ["Milestone-based scope", "Explicit dependencies", "Change-control process"], foot: "Fixed or milestone-based proposal" },
      { tag: "For recurring work", title: "Reserved capacity", description: "An agreed monthly engineering allocation for a prioritized, evolving backlog.", bullets: ["Defined hours or capacity", "Backlog and status cadence", "Renewal and notice terms"], foot: "Custom monthly agreement" },
    ],
    trustEyebrow: "Built into the engagement",
    trustTitle: "Practical safeguards for your agency.",
    safeguards: [
      { title: "Confidentiality first", description: "NDA and white-label arrangements can be agreed before confidential information is shared." },
      { title: "No client poaching", description: "Client ownership and non-solicitation boundaries can be written into the partnership agreement." },
      { title: "Visible work", description: "Clear progress updates, reviewable commits and a documented definition of done." },
      { title: "Predictable scope", description: "Changes, integrations and out-of-scope requests are priced and approved before work starts." },
    ],
    faqEyebrow: "Frequently asked questions",
    faqTitle: "A few things agencies ask first.",
    faqs: [
      { q: "Will Mavvix contact our client directly?", a: "Not by default. You own the client relationship. Any joint calls or client-facing work happen only with your agreement." },
      { q: "Can delivery be fully white-label?", a: "Yes, the collaboration can be structured under your brand. Branding, communication rules and confidentiality are included in the written scope." },
      { q: "Do you sign NDAs and agree to IP terms?", a: "We can review and sign mutually agreed NDA, intellectual-property and handover clauses before the engagement begins." },
      { q: "How is the work priced?", a: "A pilot is quoted against one defined outcome. Larger work uses an agreed project scope or a specified monthly capacity. We do not sell unlimited development." },
      { q: "What if requirements change?", a: "We document the impact on time and fee and request approval before expanding scope. The original accepted scope remains clear." },
      { q: "Can you work with our existing repositories and tools?", a: "Usually, yes, subject to a technical review and appropriate permissions. We follow agreed branching, review, access and deployment practices." },
      { q: "What about time zones and communication?", a: "We work remotely from Egypt and agree on overlap hours, the reporting cadence and an escalation channel during onboarding." },
    ],
    contactEyebrow: "Let's check the fit",
    contactTitle: "Have a real project or recurring backend work?",
    contactLead: "Tell us what your agency needs. We will use your details to discuss scope and next steps — no promises of an instant quote without reviewing the brief.",
    contactAsideTitle: "A useful first message includes",
    contactAside: ["Your agency website and the technical stack", "The problem and what 'done' should look like", "Preferred timing and engagement model"],
    contactDirect: "Or email us directly",
    closing: "Your next release should be easier to deliver.",
    closingLead: "Start with a scoped conversation, then a paid pilot if there is a fit.",
    bottomCta: "Start a partner conversation",
    privacy: "Please do not include passwords, production keys, private user data or confidential client materials in your first message.",
  },
  ar: {
    eyebrow: "شراكات تنفيذ للوكالات · عن بُعد من مصر",
    headingFirst: "عملاؤك وعلامتك التجارية.",
    headingSecond: "وخبرتنا في الـBackend.",
    intro: "شريك تنفيذ هندسي لوكالات التصميم والتطوير التي تحتاج إلى Laravel وواجهات API والتكاملات. نتفق على النطاق والمراجعات والتسليم، وتبقى العلاقة مع العميل ملكًا لوكالتك.",
    primaryCta: "ناقش شراكة معنا",
    secondaryCta: "اكتشف طريقة التنفيذ",
    promise: ["العلاقة مع العميل تظل ملكًا لك", "مشروع تجريبي مدفوع قبل أي التزام طويل", "تسليمات موثقة قابلة للمراجعة"],
    flowEyebrow: "قائمة مراجعة التسليم",
    flowTitle: "delivery-checklist.md",
    flow: ["تحديد النطاق ومعايير القبول", "خطة التنفيذ وتحديثات التقدم", "مراجعة الكود والاختبارات", "ملاحظات الإطلاق والتسليم"],
    topNote: "للشركات التي تحتاج شريك تنفيذ موثوق، وليس وكالة جديدة تنافسها على العميل.",
    sectionCapabilitiesEyebrow: "ماذا ننفّذ؟",
    sectionCapabilitiesTitle: "شغل Backend بنطاق واضح وتسليم منظم.",
    sectionCapabilitiesLead: "نعمل على مشكلة هندسية محددة، ونتفق على الحدود والمراحل ومعايير القبول قبل تعديل كود الإنتاج.",
    capabilities: [
      { title: "Laravel وPHP", description: "منطق الأعمال وREST APIs والصلاحيات ولوحات الإدارة وبنية التطبيق القابلة للصيانة.", points: ["تطوير الأنظمة القائمة", "تصميم وربط APIs", "إضافة وظائف للمنتجات"] },
      { title: "تكاملات الأنظمة", description: "ربط المنصات عبر واجهات موثقة ومعالجة واضحة للأخطاء والحالات الاستثنائية.", points: ["بوابات الدفع والـWebhooks", "ربط CRM والشحن", "المهام الخلفية"] },
      { title: "الاستقرار والأداء", description: "فحص المشاكل والأداء البطيء وترتيب الإصلاحات وتوثيق أثر التغييرات.", points: ["تحليل وإصلاح الأعطال", "تحسين الاستعلامات", "التسجيل والمراقبة"] },
      { title: "قدرة تنفيذ مستمرة", description: "حجز سعة هندسية متفق عليها مع قائمة مهام وأولويات وتقارير متابعة.", points: ["تنفيذ دورات عمل", "مراجعات الكود", "التوثيق والتسليم"] },
    ],
    fitEyebrow: "لمن تناسب الشراكة؟",
    fitTitle: "امتداد لفريقك، وليس بديلًا عن شركتك.",
    goodFit: "مناسب غالبًا",
    goodFitItems: [
      "وكالات تصمم مواقع أو منصات وتحتاج تنفيذ Backend موثوقًا.",
      "فرق منتجات لديها ضغط تسليم أو تكاملات معقدة.",
      "فرق عندها مشروع Laravel قائم وقائمة مهام واضحة.",
    ],
    notFit: "غير مناسب غالبًا",
    notFitItems: [
      "مشروعات غير محددة تتوقع تعديلات بلا حدود بسعر ثابت.",
      "الوعود بضمان أرباح أو نتائج تجارية من البرمجة وحدها.",
      "استلام نظام إنتاج حساس فورًا بدون صلاحيات مناسبة أو فحص مبدئي.",
    ],
    processEyebrow: "طريقة التنفيذ",
    processTitle: "من وصف المهمة إلى تسليم يعتمد عليه فريقك.",
    process: [
      { number: "01", title: "اكتشاف المتطلبات", description: "نراجع المشكلة والتقنيات والقيود والتوقيت ونحدد النقاط المجهولة قبل التسعير." },
      { number: "02", title: "النطاق والعرض", description: "نتفق على المخرجات ومعايير القبول والاعتماديات والتغييرات والشروط التجارية." },
      { number: "03", title: "التنفيذ والمراجعة", description: "مراحل واضحة، ومراجعات للكود وتحديثات واختبارات مناسبة لنطاق المشروع." },
      { number: "04", title: "الإطلاق والتسليم", description: "توثيق وملاحظات نشر وفترة دعم لاحقة وفق الاتفاق المكتوب." },
    ],
    engagementEyebrow: "طرق التعاقد",
    engagementTitle: "نبدأ صغيرًا، ونتوسع بعد إثبات جودة التسليم.",
    engagements: [
      { tag: "للبداية", title: "مشروع تجريبي مدفوع", description: "مهمة محدودة لاختبار التواصل وجودة الكود والتسليم.", bullets: ["نتيجة واحدة واضحة", "سعر ومدة محددان", "قائمة قبول واضحة"], foot: "عرض سعر بعد مراجعة الطلب" },
      { tag: "لمشروع محدد", title: "تسليم مشروع", description: "مرحلة Backend أو تكامل متفق عليها بمواعيد مراجعة.", bullets: ["مراحل ونطاق واضح", "متطلبات معلنة", "إدارة تغيير النطاق"], foot: "سعر مشروع أو مراحل" },
      { tag: "للعمل المستمر", title: "سعة شهرية محجوزة", description: "قدرة تطوير متفق عليها شهريًا لقائمة مهام متجددة.", bullets: ["ساعات أو قدرة محددة", "متابعة دورية للمهام", "شروط التجديد والإخطار"], foot: "اتفاق شهري مخصص" },
    ],
    trustEyebrow: "ضوابط العمل",
    trustTitle: "حماية عملية لشراكتك.",
    safeguards: [
      { title: "سرية المعلومات", description: "يمكن الاتفاق على NDA وترتيبات White Label قبل مشاركة المعلومات السرية." },
      { title: "حماية علاقة العميل", description: "نحدد ملكية العلاقة وعدم التواصل التسويقي المباشر في اتفاق مكتوب." },
      { title: "شفافية التنفيذ", description: "تحديثات ومراجعة للكود ومعيار واضح لاكتمال كل مهمة." },
      { title: "نطاق يمكن توقعه", description: "أي تعديل خارج الاتفاق يُقدَّر ويُعتمد قبل التنفيذ." },
    ],
    faqEyebrow: "أسئلة شائعة",
    faqTitle: "أسئلة الوكالات قبل التعاقد.",
    faqs: [
      { q: "هل تتواصل Mavvix مع عملائنا؟", a: "ليس بشكل افتراضي. العلاقة ملك وكالتك، وأي اتصال مباشر أو اجتماع مشترك يتم بموافقتك." },
      { q: "هل يمكن العمل White Label؟", a: "نعم، وفق اتفاق يحدد استخدام العلامة التجارية وآلية التواصل والسرية." },
      { q: "هل توقعون NDA وبنود ملكية الكود؟", a: "يمكن مراجعة وتوقيع بنود السرية والملكية الفكرية والتسليم بعد الاتفاق عليها كتابيًا." },
      { q: "كيف يتم التسعير؟", a: "المشروع التجريبي له نتيجة وسعر محددان. المشروعات الأكبر بسعر مراحل أو سعة شهرية معلومة. لا نقدم تطويرًا بلا حدود." },
      { q: "ماذا لو تغيرت المتطلبات؟", a: "نوضح أثر التغيير على المدة والتكلفة ونطلب الموافقة قبل توسيع النطاق." },
      { q: "هل تعملون على مستودعاتنا وأدواتنا؟", a: "غالبًا نعم بعد مراجعة تقنية ومنح الصلاحيات الملائمة وفق سير العمل المتفق عليه." },
      { q: "ما مواعيد التواصل؟", a: "نعمل عن بُعد من مصر ونتفق على ساعات التداخل وتقارير المتابعة والتصعيد أثناء بدء الشراكة." },
    ],
    contactEyebrow: "هل نحن مناسبون؟",
    contactTitle: "عندك مشروع حقيقي أو احتياج Backend مستمر؟",
    contactLead: "احكِ لنا احتياج وكالتك، ونناقش معًا النطاق والخطوة التالية؛ تحديد السعر النهائي يحتاج مراجعة الطلب.",
    contactAsideTitle: "أفضل رسالة أولى تتضمن",
    contactAside: ["موقع الوكالة والتقنيات المستخدمة", "المشكلة والنتيجة المطلوبة", "التوقيت وطريقة التعاقد المناسبة"],
    contactDirect: "أو راسلنا بالبريد مباشرة",
    closing: "خلّي تسليم الإصدار القادم أسهل على فريقك.",
    closingLead: "نبدأ بمحادثة واضحة، ثم مهمة تجريبية مدفوعة لو مناسبين لبعض.",
    bottomCta: "ابدأ محادثة الشراكة",
    privacy: "لا ترسل كلمات مرور أو مفاتيح إنتاج أو بيانات مستخدمين حساسة أو ملفات سرية في الرسالة الأولى.",
  },
} as const;

const icons = [Code2, PlugZap, Gauge, Layers3];
const safeguardIcons = [LockKeyhole, Handshake, GitPullRequest, ShieldCheck];

export default async function PartnersPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const c = copy[locale];

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#080e1a]">
        <div aria-hidden="true" className="pointer-events-none absolute -end-40 -top-56 size-[38rem] rounded-full bg-blue-600/15 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 start-0 size-96 rounded-full bg-teal-500/10 blur-[110px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/[0.07] px-4 py-2 text-xs font-bold tracking-wide text-teal-200">
              <span className="size-2 rounded-full bg-teal-300" aria-hidden="true" />
              {c.eyebrow}
            </span>
            <h1 className="mt-7 max-w-4xl text-4xl font-black leading-[1.13] tracking-tight text-white sm:text-5xl xl:text-6xl">
              {c.headingFirst} <span className="block bg-gradient-to-r from-teal-300 via-cyan-200 to-blue-300 bg-clip-text text-transparent">{c.headingSecond}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{c.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#partner-inquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-300 px-6 py-3 text-sm font-black text-slate-950 transition hover:bg-teal-200">
                {c.primaryCta}<ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a href="#delivery" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                {c.secondaryCta}
              </a>
            </div>
            <ul className="mt-9 grid gap-3">
              {c.promise.map((line) => <li key={line} className="flex items-start gap-3 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-300" aria-hidden="true" />{line}</li>)}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/10 to-teal-400/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c1525] shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">
                <span className="size-2.5 rounded-full bg-rose-400/70"/><span className="size-2.5 rounded-full bg-amber-300/70"/><span className="size-2.5 rounded-full bg-teal-400/70"/>
                <span className="ms-3 font-mono text-xs text-slate-400">{c.flowTitle}</span>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">{c.flowEyebrow}</p>
                <div className="mt-7 space-y-5">
                  {c.flow.map((line, index) => (
                    <div key={line} className="flex items-start gap-4">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-teal-300/20 bg-teal-300/10 font-mono text-xs text-teal-200">0{index+1}</div>
                      <div className="flex-1 border-b border-white/[0.08] pb-5 text-sm font-medium leading-6 text-slate-100">{line}</div>
                      <CheckCircle2 aria-hidden="true" className="mt-1 size-4 text-teal-300/70" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="relative mx-auto max-w-7xl px-4 pb-8 text-center text-xs text-slate-400 sm:px-6 lg:px-8">{c.topNote}</p>
      </section>

      <section id="expertise" className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow={c.sectionCapabilitiesEyebrow} title={c.sectionCapabilitiesTitle} description={c.sectionCapabilitiesLead} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {c.capabilities.map((item, index) => {
              const Icon = icons[index];
              return <article key={item.title} className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 transition hover:border-teal-300/30 hover:bg-[var(--surface-deep)] sm:p-8">
                <span className="flex size-12 items-center justify-center rounded-xl border border-teal-300/15 bg-teal-300/10 text-[var(--ui-link)]"><Icon className="size-6" aria-hidden="true"/></span>
                <h3 className="mt-5 text-xl font-bold text-[var(--foreground)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{item.description}</p>
                <ul className="mt-6 space-y-2">
                  {item.points.map((point) => <li key={point} className="flex items-start gap-2 text-sm text-[var(--ui-muted)]"><CheckCircle2 className="mt-1 size-3.5 shrink-0 text-[var(--ui-link)]" aria-hidden="true"/>{point}</li>)}
                </ul>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-primary">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:px-8">
          <SectionIntro eyebrow={c.fitEyebrow} title={c.fitTitle} />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-teal-300/20 bg-teal-300/[0.05] p-6">
              <h3 className="text-lg font-bold text-[var(--ui-link)]">{c.goodFit}</h3>
              <ul className="mt-5 space-y-4">{c.goodFitItems.map((x)=><li key={x} className="flex items-start gap-3 text-sm leading-7 text-[var(--ui-muted)]"><CheckCircle2 className="mt-1 size-4 shrink-0 text-[var(--ui-link)]"/>{x}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
              <h3 className="text-lg font-bold text-[var(--foreground)]">{c.notFit}</h3>
              <ul className="mt-5 space-y-4">{c.notFitItems.map((x)=><li key={x} className="flex items-start gap-3 text-sm leading-7 text-[var(--ui-muted)]"><span className="mt-2 size-2 shrink-0 rounded-full bg-slate-500"/>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="delivery" className="section-pad border-y border-white/10 bg-[#0a1421]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow={c.processEyebrow} title={c.processTitle} dark />
          <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {c.process.map((step)=><article key={step.number} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <span className="font-mono text-3xl font-black text-teal-300/70">{step.number}</span>
              <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="engagements" className="section-pad bg-surface-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow={c.engagementEyebrow} title={c.engagementTitle} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.engagements.map((item,index)=><article key={item.title} className={"flex flex-col rounded-2xl border p-6 sm:p-7 " + (index===0?"border-teal-300/40 bg-gradient-to-b from-teal-300/[0.09] to-transparent":"border-[var(--card-border)] bg-[var(--card)]")}>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--ui-link)]">{item.tag}</span>
              <h3 className="mt-4 text-2xl font-black text-[var(--foreground)]">{item.title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-7 text-[var(--ui-muted)]">{item.description}</p>
              <ul className="mt-6 flex-1 space-y-3">{item.bullets.map((x)=><li key={x} className="flex items-start gap-2 text-sm text-[var(--ui-muted)]"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--ui-link)]"/>{x}</li>)}</ul>
              <p className="mt-8 border-t border-[var(--card-border)] pt-4 text-sm font-semibold text-[var(--foreground)]">{item.foot}</p>
              <a href="#partner-inquiry" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)] hover:text-[var(--foreground)]">{c.primaryCta}<ArrowUpRight className="size-4" aria-hidden="true"/></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow={c.trustEyebrow} title={c.trustTitle} />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {c.safeguards.map((item,index)=>{
              const Icon=safeguardIcons[index];
              return <article key={item.title} className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
                <Icon aria-hidden="true" className="size-6 text-[var(--ui-link)]"/>
                <h3 className="mt-5 font-bold text-[var(--foreground)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{item.description}</p>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad bg-surface-primary">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <SectionIntro eyebrow={c.faqEyebrow} title={c.faqTitle} />
          <div className="space-y-3">
            {c.faqs.map((item)=><details key={item.q} className="group rounded-xl border border-[var(--card-border)] bg-[var(--card)] open:border-teal-300/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-5 text-sm font-bold leading-6 text-[var(--foreground)] sm:text-base">
                {item.q}<span className="text-xl text-[var(--ui-link)] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="px-5 pb-6 text-sm leading-7 text-[var(--ui-muted)]">{item.a}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section id="partner-inquiry" className="section-pad scroll-mt-24 border-t border-white/10 bg-[#0a1421]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <SectionIntro eyebrow={c.contactEyebrow} title={c.contactTitle} description={c.contactLead} dark />
            <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.045] p-6">
              <p className="font-bold text-white">{c.contactAsideTitle}</p>
              <ul className="mt-4 space-y-3">{c.contactAside.map((x)=><li key={x} className="flex items-start gap-2 text-sm leading-6 text-slate-300"><CheckCircle2 aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-300"/>{x}</li>)}</ul>
              <a href={"mailto:"+siteConfig.email+"?subject="+encodeURIComponent("Agency partnership inquiry")} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-200 hover:text-white">{c.contactDirect}: {siteConfig.email}<ArrowUpRight className="size-4" aria-hidden="true"/></a>
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-400">{c.privacy}</p>
          </div>
          <PartnerInquiryForm locale={locale} />
        </div>
      </section>

      <section className="border-t border-[var(--card-border)] bg-surface-primary">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div><h2 className="text-xl font-black text-[var(--foreground)] sm:text-2xl">{c.closing}</h2><p className="mt-2 text-sm text-[var(--ui-muted)]">{c.closingLead}</p></div>
          <a href="#partner-inquiry" className="brand-button shrink-0">{c.bottomCta}<ArrowUpRight aria-hidden="true" className="size-4"/></a>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-7 text-xs text-slate-500 sm:px-6 lg:px-8">
          <Link href={localizePath(locale,"/privacy-policy")} className="underline underline-offset-4 hover:text-[var(--foreground)]">{locale==="ar"?"سياسة الخصوصية":"Privacy policy"}</Link>
        </div>
      </section>
    </>
  );
}

function SectionIntro({eyebrow,title,description,dark=false}:{eyebrow:string;title:string;description?:string;dark?:boolean}){
  return <div className="max-w-2xl">
    <p className={"text-xs font-black uppercase tracking-[0.18em] "+(dark?"text-teal-300":"text-[var(--ui-link)]")}>{eyebrow}</p>
    <h2 className={"mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl "+(dark?"text-white":"text-[var(--foreground)]")}>{title}</h2>
    {description?<p className={"mt-5 text-base leading-8 "+(dark?"text-slate-300":"text-[var(--ui-muted)]")}>{description}</p>:null}
  </div>;
}
