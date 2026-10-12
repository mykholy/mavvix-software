import type { Localized } from "@/lib/types";

export type SolutionGuide = {
  slug: string;
  icon: "wrench" | "calendar" | "graduation" | "truck" | "factory" | "workflow" | "store" | "code";
  title: Localized;
  description: Localized;
  headline: Localized;
  intro: Localized;
  problem: Localized;
  scope: Localized<string[]>;
  decisions: Localized<string[]>;
  rollout: Localized;
  caution: Localized;
};

export const solutionGuides: SolutionGuide[] = [
  {
    slug: "maintenance-workshop-management", icon: "wrench",
    title: { ar: "أنظمة إدارة مراكز الصيانة", en: "Repair & Maintenance Workshop Systems" },
    description: { ar: "دليل تحديد احتياجات مركز الصيانة من استلام الأجهزة وتتبع الإصلاح وحتى الضمان، مع مقارنة الحل الجاهز والمخصص.", en: "Scope a repair workshop workflow from intake to repair status, handover and warranty—and decide when off-the-shelf software is enough." },
    headline: { ar: "برنامج مركز الصيانة لازم يخدم حركة الجهاز، مش يعقّدها", en: "Track the repair, not just the invoice" },
    intro: { ar: "أي نظام صيانة يبدأ من السؤال البسيط: العميل سلّم إيه، وإمتى، ومين ماسك الجهاز حاليًا؟ الفاتورة جزء من الرحلة، لكنها مش الرحلة كلها. ممكن يطلع الحل برنامج جاهز، أو تكامل صغير، أو تطوير خاص إذا فيه خطوات استثنائية.", en: "A repair workflow starts when a device arrives, long before the final invoice. Intake, technician assignment, parts, approval and pickup should agree on one source of truth. Sometimes existing software is sufficient; sometimes a small integration is the right answer." },
    problem: { ar: "أكثر نقطة تسبب ارتباكًا ليست نقص التقارير؛ إنها فقدان سياق الجهاز بين الاستقبال والفني والتسليم، خصوصًا عندما يُسجّل رقم الهاتف وحده أو تُكتب الحالة في محادثة شخصية.", en: "The costly gap is often the handoff between front desk, technician and pickup—not an absent dashboard. Notes in private chats and incomplete serial numbers make status difficult to trust." },
    scope: {
      ar: ["تذكرة استلام تتضمن نوع الجهاز والرقم التسلسلي والحالة الظاهرة والإكسسوارات.", "انتقال الحالات بين الاستقبال والتشخيص وموافقة العميل والإصلاح والتسليم.", "تسجيل قطع الغيار والتكلفة قبل الموافقة مع صلاحيات الموظفين.", "إيصال استلام وتسليم وسجل ضمان واستعلام سريع عن حالة الجهاز."],
      en: ["Intake record with device details, serial number, condition and accessories.", "States for diagnosis, customer approval, repair, quality check and collection.", "Parts and estimate approval tracked with staff permissions.", "Receipt, handover record, warranty history and status lookup."],
    },
    decisions: {
      ar: ["هل المشكلة أصلًا في البرنامج الحالي أم في طريقة تسجيل البيانات؟", "هل محتاج تشغيل على جهاز أو شبكة داخلية بدون إنترنت؟", "هل العميل عايز إشعارات واتساب أم متابعة داخل المحل تكفي؟", "هل البيانات القديمة قابلة للاستيراد بدون فقد تذاكر الصيانة؟"],
      en: ["Is the issue software capability or inconsistent data entry?", "Must intake continue when internet connectivity drops?", "Do customers need automated updates or will internal follow-up suffice?", "Can historical tickets and warranties be migrated safely?"],
    },
    rollout: { ar: "نبدأ بخريطة حالات التذكرة ونختبرها على 10 عمليات حقيقية، ثم نقارن تكلفة التخصيص مع برنامج جاهز قبل اتخاذ قرار البناء.", en: "Map ticket statuses and validate them against ten real repair journeys before deciding whether to configure, integrate or build." },
    caution: { ar: "ما بنفترضش إن كل مركز محتاج نظام خاص؛ برامج الصيانة الجاهزة قد تكون أوفر وأسرع. التنفيذ المخصص يستحق فقط عند وجود فجوة تشغيلية موثقة.", en: "A custom application is not the default. Mature repair software can be cheaper and faster; custom development requires a documented operational gap." },
  },
  {
    slug: "clinic-appointments-operations", icon: "calendar",
    title: { ar: "أنظمة الحجز وإدارة مواعيد العيادات", en: "Clinic Booking & Appointment Workflows" },
    description: { ar: "كيف تصمم رحلة حجز وتأكيد ومتابعة للعيادة دون شراء نظام أكبر من الاحتياج أو تعريض بيانات المرضى للخطر.", en: "Design appointment booking, confirmations and rescheduling without overbuilding or exposing patient information." },
    headline: { ar: "الحجز الناجح يبدأ قبل الموعد وينتهي بعد المتابعة", en: "An appointment is a workflow, not a calendar box" },
    intro: { ar: "الحجز بيبدأ باستفسار، ثم تحديد خدمة ومدة مناسبة، ثم تأكيد وحضور أو إعادة جدولة. لما البيانات تتوزع بين دفتر واستقبال ورسائل، بتظهر الازدواجية والمواعيد الضائعة.", en: "Booking starts with a request, proceeds through service selection and availability, then ends with attendance or rescheduling. Disconnected notebooks and personal messaging threads create double bookings and unclear ownership." },
    problem: { ar: "أحيانًا النظام الحالي عنده تقويم ممتاز لكن الموظف بيؤكد الحجوزات خارج النظام؛ هنا تحسين الخطوات والتذكيرات أوضح من إعادة كتابة منصة كاملة.", en: "The existing calendar might be perfectly usable while confirmations happen outside it. Workflow changes and reminders may solve more than a replacement platform." },
    scope: {
      ar: ["تقويم للخدمات والأطباء ومدد المواعيد وفترات الراحة.", "تسجيل حالة الموعد: طلب، مؤكَّد، حضر، اعتذر، أو يحتاج إعادة جدولة.", "تذكير مبني على موافقة العميل واستخدام مزود رسائل معتمد عند الحاجة.", "صلاحيات للموظفين وحماية بيانات الاتصال وتاريخ التعديل."],
      en: ["Time slots per provider, service duration, buffers and holidays.", "Clear statuses: requested, confirmed, arrived, canceled and rescheduled.", "Consent-aware reminders through an appropriate messaging provider.", "Role-based access to contact details and an audit trail."],
    },
    decisions: {
      ar: ["هل الحجز علني أم يتم فقط عن طريق الاستقبال؟", "هل البيانات طبية حساسة أم مجرد بيانات مواعيد؟", "هل فيه فروع أو أكثر من طبيب على نفس التقويم؟", "ما سياسة الإلغاء والاسترجاع والتذكير المتفق عليها؟"],
      en: ["Can patients book directly, or does reception confirm every request?", "Are medical records in scope, or only scheduling details?", "Do multiple providers or branches share capacity?", "What is the policy for cancellation, no-shows and consent?"],
    },
    rollout: { ar: "نختبر رحلة حجز واحدة على خدمة واحدة ثم نضيف إعادة الجدولة وتذكيرات المواعيد بعد التأكد من دقة السعة.", en: "Pilot one service type first. Add self-service changes and reminders only after slot accuracy is proven." },
    caution: { ar: "مش هنقدّم نظامًا طبيًا أو ندّعي امتثالًا تنظيميًا من غير تحليل أمني وقانوني مناسب.", en: "Scheduling software is not automatically a compliant medical-record system. Sensitive health information needs a dedicated privacy and security assessment." },
  },
  {
    slug: "training-centers-management", icon: "graduation",
    title: { ar: "أنظمة إدارة مراكز التدريب والأكاديميات", en: "Training Center & Academy Management" },
    description: { ar: "تنظيم الدورات والمجموعات والحضور والأقساط والمدربين، وتحديد متى تحتاج الأكاديمية منصة جديدة.", en: "Organize cohorts, trainers, attendance, instalments and enrollment before committing to a new learning platform." },
    headline: { ar: "نظّم رحلة المتدرب من التسجيل لآخر قسط", en: "One journey: enrollment, cohorts, attendance and payments" },
    intro: { ar: "أكاديمية صغيرة ممكن تدير الدروس بجدول وجروب واتساب، لكن أول ما تتعدد المجموعات والمدربين والدفعات تظهر فجوات في الحضور والتحصيل. الحل الصح يعتمد على عدد المجموعات وطريقة التشغيل.", en: "A small academy can often run with a spreadsheet. As cohorts, trainers and payment plans grow, attendance and outstanding balances become harder to reconcile. The right system depends on operating complexity." },
    problem: { ar: "المشكلة ليست غياب فيديوهات LMS دائمًا؛ في مراكز كثيرة هي معرفة المتدرب مسجل في أي مجموعة ودافع كام وفاضل عليه كام ومين حضر آخر حصة.", en: "The immediate gap is frequently not video lessons or an LMS; it is knowing which cohort a student belongs to, which sessions they attended and what remains unpaid." },
    scope: {
      ar: ["ملف متدرب موحّد يشمل البيانات والدورة والمجموعة.", "جدول حصص وسعة مدربين وقاعات ومراجعة التعارض.", "كشف حضور وحالة أقساط وسداد وإشعارات متابعة.", "تقارير المجموعة والمتأخرات والصلاحيات والتصدير."],
      en: ["Student record linked to course, cohort and enrollment status.", "Session calendar with trainers, rooms and capacity conflicts.", "Attendance and installment ledger with follow-up flags.", "Cohort reports, overdue balances, permissions and export."],
    },
    decisions: {
      ar: ["هل التدريب حضوري أم أونلاين أم مختلط؟", "هل رسوم الدورات ثابتة أم أقساط ومدفوعات مختلفة؟", "هل فيه أولياء أمور يحتاجون تحديثات؟", "هل منصة المحتوى مهمة دلوقتي أم التشغيل والتحصيل أولى؟"],
      en: ["Is training in person, online or hybrid?", "Are fees fixed or collected in flexible installments?", "Are guardian notifications required?", "Is an LMS necessary now, or should operations come first?"],
    },
    rollout: { ar: "نبدأ بدورة واحدة ومجموعة واحدة، ثم نتحقق من الحضور والأقساط والتقارير قبل تعميم النظام.", en: "Launch one course and cohort first; reconcile attendance and balances before rolling out wider." },
    caution: { ar: "لازم نراجع متطلبات الخصوصية، خصوصًا لو النظام بيخزن بيانات قُصَّر.", en: "Privacy and access controls need special attention if learner records include minors." },
  },
  {
    slug: "field-service-work-orders", icon: "truck",
    title: { ar: "إدارة فرق الصيانة والخدمات الميدانية", en: "Field Service & Work Order Systems" },
    description: { ar: "من البلاغ لتوزيع الفنيين وإثبات الزيارة وقطع الغيار والفاتورة: خريطة عملية لتطوير أو ربط الأنظمة.", en: "From job intake to dispatch, field evidence, parts and invoicing: a practical field-service software scope." },
    headline: { ar: "كل زيارة ميدانية لازم يكون ليها طلب واضح وحالة قابلة للمتابعة", en: "Give every site visit an owner, status and traceable outcome" },
    intro: { ar: "الشركات اللي بتبعت فنيين لمواقع العملاء بتحتاج تربط البلاغ والموعد والموقع والقطع المستخدمة. لو كل فني بيشتغل من محادثة شخصية، الإدارة بتفقد رؤية التأخير والتكرار.", en: "Businesses dispatching technicians need the complaint, time slot, location and used materials to stay linked. When every engineer operates from private chats, dispatch and follow-up become opaque." },
    problem: { ar: "التحدي الأكبر أحيانًا هو التأكد إن طلب الخدمة لم يختفِ بين خدمة العملاء والفني، وإن العميل استلم نتيجة مكتوبة بعد الزيارة.", en: "The critical gap is often losing work orders between customer support and the technician, with no documented outcome delivered back to the customer." },
    scope: {
      ar: ["رقم طلب وخط زمني للحالة وتاريخ تواصل العميل.", "توزيع طلبات حسب المنطقة والمهارة والمواعيد.", "تقرير زيارة بصور أو ملاحظات وموافقة العميل عند الحاجة.", "استهلاك قطع الغيار والمتابعة وفاتورة أو عرض إضافي."],
      en: ["Ticket number, status timeline and contact history.", "Dispatch by geography, availability and technician skill.", "Visit checklist, photos or notes and customer sign-off where needed.", "Parts usage, follow-up actions and invoice handoff."],
    },
    decisions: {
      ar: ["هل المندوب يحتاج يشتغل خارج التغطية ثم يزامن لاحقًا؟", "هل فيه SLA أو وقت استجابة متفق عليه؟", "هل المركبات والمخزون جزء من النطاق؟", "هل الشركة محتاجة تتكامل مع نظام حسابات موجود؟"],
      en: ["Must the mobile workflow work offline and sync later?", "Are response times or SLAs contractual?", "Are vans and inventory within scope?", "Does the job handoff need to integrate with accounting software?"],
    },
    rollout: { ar: "نختبر حالة طلب خدمة واحدة من استقبال البلاغ إلى تقرير الزيارة والاعتماد، وبعدها نضيف التوزيع التلقائي لو كان مفيدًا فعلًا.", en: "Follow one job from first call through signed-off visit, then automate dispatch only when the base workflow is dependable." },
    caution: { ar: "التتبع الجغرافي المستمر يحتاج ضرورة تشغيلية وموافقة وسياسة خصوصية واضحة؛ مش ميزة نضيفها بشكل تلقائي.", en: "Continuous location tracking requires a legitimate operational purpose and suitable privacy safeguards; it is not a default feature." },
  },
  {
    slug: "wholesale-distribution-operations", icon: "factory",
    title: { ar: "أنظمة شركات الجملة والتوزيع", en: "Wholesale & Distribution Operations" },
    description: { ar: "كيفية ربط الطلبات وأرصدة العملاء ومخزون المستودع والتحصيل دون استبدال برنامج الحسابات الجاهز.", en: "Connect orders, account balances, warehouse updates and collections without replacing a functioning accounting system." },
    headline: { ar: "متابعة الطلبيات والتحصيل أهم من بناء محاسبة جديدة", en: "Keep orders and collections visible without rebuilding accounting" },
    intro: { ar: "في شركات الجملة برنامج الحسابات قد يكون ممتاز لكن عملية البيع تبدأ على الواتساب وتنتهي عند مندوب التوزيع. المسافة بين الطلب والتسليم والتحصيل هي اللي تحتاج تنظيمًا.", en: "A wholesaler may have excellent accounting software while orders start on WhatsApp and payments end with the driver. The gap lies between order intake, delivery exceptions and collection confirmation." },
    problem: { ar: "الطلبات المكتوبة في كراسات أو رسائل منفصلة تسبب تضارب الكميات، اختلاف أسعار العملاء، وتأخر تحديث حالة التسليم.", en: "Orders scattered across messages and paper lead to quantity mismatches, customer-specific pricing errors and late delivery status updates." },
    scope: {
      ar: ["استلام طلبية مرتبطة بعميل وقائمة أسعار وصلاحية اعتماد.", "حالة تجهيز وتسليم ومرتجع وأسباب اختلاف الكميات.", "سجل تحصيل المندوب وتسوية مع النظام المحاسبي القائم.", "تكامل API أو استيراد وتصدير محكوم إذا النظام لا يملك API."],
      en: ["Sales order tied to customer, price list and approval role.", "Picking, dispatch, returns and quantity exception reasons.", "Driver collection records reconciled with existing accounting.", "API integration or controlled import/export where APIs are unavailable."],
    },
    decisions: {
      ar: ["هل نظام الحسابات بيوفر API أو تصدير Excel موثوق؟", "هل فيه تسعير خاص بكل عميل أو حد ائتماني؟", "هل التسليم على مركبة واحدة أم عدة خطوط توزيع؟", "من المسؤول عن اعتماد المرتجعات والتسويات؟"],
      en: ["Can the accounting system expose APIs or trustworthy exports?", "Are there customer-specific prices or credit limits?", "Is distribution single-route or multi-vehicle?", "Who approves returns and financial adjustments?"],
    },
    rollout: { ar: "نبدأ بخط توزيع واحد، ونعمل مصالحة يومية بين حركة الطلبات والتحصيل قبل تعميم الحل.", en: "Pilot one route with a daily reconciliation between order status and collections before scaling." },
    caution: { ar: "لا ننصح ببناء محاسبة أو مخازن جديدة إذا النظام الحالي يلبي احتياجها؛ التكامل المحدد أفضل اقتصاديًا عادة.", en: "Avoid replacing a working ledger or stock system. A focused integration can be the safer commercial choice." },
  },
  {
    slug: "ecommerce-order-operations", icon: "store",
    title: { ar: "أنظمة إدارة طلبات المتاجر الإلكترونية", en: "E-commerce Order Operations" },
    description: { ar: "دليل عملي لربط المتجر والطلبات والشحن والمرتجعات وخدمة العملاء بدل إعادة بناء متجر يعمل بالفعل.", en: "Connect storefront orders, fulfillment, returns and service without replacing a functional e-commerce platform." },
    headline: { ar: "الطلب الناجح مش مجرد ضغط زر «اشتري»", en: "An order is not finished at checkout" },
    intro: { ar: "متاجر كثيرة عندها منصة بيع بالفعل، لكن المشاكل تظهر بعد الطلب: عنوان ناقص، حالة شحنة مش متحدثة، مرتجع أو رسالة عميل لا أحد يتابعها.", en: "A store might already convert visitors well while downstream operations lag: incomplete addresses, stale tracking updates, returns and unresolved customer messages." },
    problem: { ar: "غالبًا المشكلة مش نقص متجر جديد، بل غياب طريقة موحدة لربط حالة الأوردر مع شركة الشحن وخدمة العملاء والمخزون.", en: "The issue is often not another storefront; it is an unreliable connection among order state, shipping carrier, service team and inventory." },
    scope: {
      ar: ["ربط حالات الطلب من الدفع للتجهيز والتسليم والمرتجع.", "التحقق من البيانات واكتشاف حالات الفشل في Webhooks.", "لوحة استثناءات للطلبات التي تحتاج متابعة بشرية.", "تقارير أسباب الإلغاء والمرتجعات بدون الادعاء بتحسين مؤكد."],
      en: ["Map order states from payment through fulfillment and returns.", "Validate inputs and handle failed or duplicated webhooks.", "Exception queue for orders needing human intervention.", "Cancellation and return reason reports without unsupported outcome claims."],
    },
    decisions: {
      ar: ["هل المتجر Shopify أو WooCommerce أو منصة محلية؟", "هل شركة الشحن تدعم API حقيقيًا؟", "من يحدّث الحالة لو فشل التزامن؟", "هل الرسائل الآلية قانونية ومصرح بها من العميل؟"],
      en: ["Which storefront platform is in place?", "Does the carrier offer a reliable API?", "Who corrects state when synchronization fails?", "Are automated messages consented to and supported by the provider?"],
    },
    rollout: { ar: "نبدأ بمشكلة واحدة قابلة للقياس: مثل الحالات المتأخرة أو Webhooks المفقودة، ونثبت الدقة قبل توسيع التكامل.", en: "Start with one measurable failure mode—delayed status or missed webhook events—then prove data accuracy before adding scope." },
    caution: { ar: "لا نعِد بنسب تحويل أو تقليل مرتجعات قبل وجود بيانات وتجربة، ولا نطلب نقل المتجر دون سبب تقني واضح.", en: "No conversion or return-rate guarantees without baseline data. Migration is not recommended without a specific technical reason." },
  },
  {
    slug: "laravel-agency-backend", icon: "code",
    title: { ar: "شراكات Laravel وBackend للوكالات", en: "White-label Laravel & Backend Delivery" },
    description: { ar: "كيف تختار الوكالة شريك تطوير خلفي بعقد White Label، مع اختبار مدفوع ومعايير جودة وتسليم.", en: "A practical way for agencies to commission backend work through a scoped paid pilot and clear code handover." },
    headline: { ar: "شريك Backend جيد يحمي علاقتك بالعميل", en: "Backend capacity that protects your agency's client relationship" },
    intro: { ar: "لما وكالة تصميم تبيع منصة أو تكامل تقني، التحدي مش كتابة الكود فقط؛ المهم إن المشروع يتسلم بصلاحيات صحيحة واختبارات وتوثيق، من غير ما يتأثر اسم الوكالة أو علاقتها بالعميل.", en: "When a design agency sells an application or integration, code alone is not the deliverable. Reviewability, access controls, deployment and client ownership need to be managed as part of delivery." },
    problem: { ar: "أكثر خلافات التعهيد يمكن تفاديها بتحديد معنى «اكتمل» ومَن يراجع الكود ومَن يمتلك التواصل مع العميل، بدل الاتفاق على ساعات مبهمة.", en: "Outsourcing breaks down when 'done' is undefined, responsibilities for code review are unclear and communication reaches the end client without an agreed process." },
    scope: {
      ar: ["مهمة Pilot مدفوعة بمخرج واحد قابل للاختبار.", "مستودع Git وفروع ومراجعات وملخص تغييرات لكل تسليم.", "بنود NDA وملكية الكود والتواصل وطلبات التغيير.", "تقدير سعة شهرية وتقرير استخدام بدلاً من ساعات بلا سقف."],
      en: ["A paid pilot centered on one testable outcome.", "Git-based workflow with code review and change summaries.", "NDA, ownership, client-contact and change-request terms.", "Bounded monthly engineering capacity and transparent allocation."],
    },
    decisions: {
      ar: ["هل الشريك يشتغل باسم الوكالة فقط؟", "هل متطلبات الوصول وبيئة الاختبار متاحة؟", "مين مسؤول عن DevOps وQA ونشر الإنتاج؟", "هل فيه حد أقصى للأعمال المستعجلة؟"],
      en: ["Should all delivery be white-label?", "Are access and a test environment ready?", "Who owns DevOps, QA and production deployment?", "How are urgent requests and capacity limits handled?"],
    },
    rollout: { ar: "نبدأ بمراجعة نطاق ومهمة صغيرة، نراجعها سويًا، ثم نحدد إن كانت الشراكة الشهرية مناسبة للطرفين.", en: "Review one small scope together, deliver it with acceptance criteria, then consider a retained-capacity arrangement." },
    caution: { ar: "لا يصح تقديم وعود ضمان تسليم أو دعم بلا حدود؛ الجودة تبدأ بعقد واضح وحدود للمسؤوليات.", en: "Avoid unlimited support and delivery guarantees detached from scope, prerequisites and resourcing." },
  },
];

export function getSolution(slug: string) {
  return solutionGuides.find((item) => item.slug === slug);
}
