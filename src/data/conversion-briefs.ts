import type { Localized } from "@/lib/types";
export type ConversionBrief={eyebrow:Localized;hook:Localized;pain:Localized<string[]>;journey:Localized<string[]>;deliver:Localized<string[]>;limits:Localized<string[]>;cta:Localized;image:string;alt:Localized};
export const serviceConversionBriefs:Record<string,ConversionBrief>={
  "whatsapp-automation": {
    "eyebrow": {
      "ar": "الرد والمتابعة",
      "en": "Messaging & follow-up"
    },
    "hook": {
      "ar": "الرسالة اللي ما اتردش عليها في وقتها ممكن تكون فرصة بيع ضاعت.",
      "en": "An unanswered inquiry is a sales opportunity you might never recover."
    },
    "pain": {
      "ar": [
        "استفسارات جاية من إعلان وصفحة ومحادثة من غير مسؤول واضح.",
        "الموظف بيسأل نفس الأسئلة كل مرة والبيانات ناقصة.",
        "مفيش متابعة محددة للعميل اللي سأل ومقررّش."
      ],
      "en": [
        "Leads arrive from ads and chat without an owner.",
        "Staff repeat intake questions and lose key details.",
        "Interested prospects disappear without a scheduled next step."
      ]
    },
    "journey": {
      "ar": [
        "العميل يبدأ المحادثة من رابط رسمي أو إعلان مناسب.",
        "تدفق أسئلة قصيرة يجمع نوع الخدمة والموعد والمدينة والموافقة المطلوبة.",
        "التكامل يسجل الاستفسار في CRM أو وجهة متفق عليها وينبه الموظف.",
        "الموظف يتابع ويتولى الحالات الحساسة؛ النظام يسجل الحالة ولا يتعهد بإرسال رسائل خارج موافقة العميل."
      ],
      "en": [
        "Customer starts from an approved entry point.",
        "A short intake asks for service, timing, city and relevant consent.",
        "The approved integration routes the inquiry to a CRM or agreed destination and notifies staff.",
        "A human handles sensitive questions; follow-up is subject to opt-in and platform rules."
      ]
    },
    "deliver": {
      "ar": [
        "خريطة Conversation Flow ونسخة الرسائل بالعربي أو الإنجليزي.",
        "تعريف الحقول والحالات ومسؤول المتابعة.",
        "تكامل وحيد مع وجهة استقبال موثوقة واختبار طرف لطرف.",
        "دليل تشغيل وتسليم يوضح الرسائل القالبية والرسوم إن انطبقت."
      ],
      "en": [
        "Conversation map and localized message scripts.",
        "Field schema, lead stages and ownership rules.",
        "One scoped durable destination and end-to-end test.",
        "Handover notes about templates, opt-ins and potential provider fees."
      ]
    },
    "limits": {
      "ar": [
        "التشغيل الرسمي يحتاج موافقات Meta والقوالب إن انطبقت؛ ما بنضمنش قبول القالب أو تسليم كل رسالة.",
        "الردود المعتمدة على AI أو نظام CRM متكامل لها نطاق وتسعير منفصل."
      ],
      "en": [
        "Official WhatsApp requires eligible account setup and Meta-approved templates where applicable; message delivery is not guaranteed.",
        "AI reasoning and full CRM builds require a separate defined scope."
      ]
    },
    "cta": {
      "ar": "اطلب تقييم مسار واتساب",
      "en": "Scope my WhatsApp workflow"
    },
    "image": "/images/mavvix/01-whatsapp-automation/whatsapp-automation-hero-inquiry-workflow.webp",
    "alt": {
      "ar": "مسار ربط محادثات واتساب ببيانات العملاء والمتابعة",
      "en": "Illustrative WhatsApp inquiry flow and lead capture"
    }
  },
  "software-development": {
    "eyebrow": {
      "ar": "أنظمة تشغيل حقيقية",
      "en": "Business software delivery"
    },
    "hook": {
      "ar": "لو الموظف بيكتب نفس البيانات مرتين، المشكلة غالبًا في العملية مش في عدد الشاشات.",
      "en": "If staff enter the same information twice, fixing the workflow matters more than adding screens."
    },
    "pain": {
      "ar": [
        "ملفات Excel وواتساب وبرنامج حسابات من غير مصدر واحد للحقيقة.",
        "طلبات وموافقات بتتأخر لأن كل واحد شايف جزء من العملية.",
        "مفيش صلاحيات وتاريخ تعديل واضح للمسؤوليات."
      ],
      "en": [
        "Spreadsheets, chat and accounting tools hold conflicting versions of data.",
        "Approvals stall because each role sees only part of a workflow.",
        "Permissions and audit history do not match actual responsibilities."
      ]
    },
    "journey": {
      "ar": [
        "نرسم 3 عمليات يومية ونعرف نقاط ضياع البيانات.",
        "نقرر نهيئ نظام جاهز أو نربط الموجود أو نبني جزء مخصص.",
        "نبني صلاحيات وسجلات تشغيل وتجارب قبول ببيانات واقعية.",
        "نسلم نسخ قابلة للاختبار مع توثيق وتشغيل ودعم محدد."
      ],
      "en": [
        "Map three real daily workflows and locate hand-off failures.",
        "Choose configuration, integration or scoped custom development.",
        "Implement role access, audit trails and business-specific acceptance cases.",
        "Deliver testable milestones with documentation and a defined support window."
      ]
    },
    "deliver": {
      "ar": [
        "وثيقة نطاق وشاشات رحلة المستخدم ومعايير قبول.",
        "واجهات بحسب الصلاحيات وبيانات رئيسية وتقارير لازمة للتشغيل.",
        "API وتكاملات متفق عليها، اختبارات وتسليم بيئة النشر.",
        "توثيق للصيانة والنسخ الاحتياطي وتسليم ملكية البيانات حسب العقد."
      ],
      "en": [
        "Scope and journey flows with acceptance criteria.",
        "Role-aware screens, master data and operational reports.",
        "Agreed APIs, integration tests and deployment handover.",
        "Runbook, backup responsibilities and contractual data ownership."
      ]
    },
    "limits": {
      "ar": [
        "منصات الدفع، الرسائل، الاستضافة وتراخيص الطرف الثالث خارج عرض التطوير ما لم تُذكر صراحة.",
        "البيانات القديمة تُقيّم قبل الوعد بترحيلها."
      ],
      "en": [
        "Payment, messaging, hosting and vendor licenses are separate unless included explicitly.",
        "Legacy data must be assessed before promising migration."
      ]
    },
    "cta": {
      "ar": "حلل مشكلة التشغيل",
      "en": "Diagnose an operating bottleneck"
    },
    "image": "/images/mavvix/00-homepage/home-real-product-deliverables-showcase.webp",
    "alt": {
      "ar": "عرض توضيحي لنظام أعمال وواجهات تسليم",
      "en": "Illustrative business software interface deliverables"
    }
  },
  "ecommerce-stores": {
    "eyebrow": {
      "ar": "من التصفح إلى الطلب",
      "en": "E-commerce operations"
    },
    "hook": {
      "ar": "العميل شاف المنتج ولسه مش عارف الشحن أو الدفع؟ غالبًا مش هيكمل.",
      "en": "If shipping and payment are unclear, shoppers often abandon before checkout."
    },
    "pain": {
      "ar": [
        "منتجات وصور غير موحدة بتصعب المقارنة.",
        "رسوم الشحن وسياسة الاسترجاع مش واضحة.",
        "الطلبات بتدخل بدون حالة متابعة أو اختبار دفع فعلي."
      ],
      "en": [
        "Inconsistent product data undermines comparison.",
        "Shipping costs and returns are hidden too late.",
        "Orders arrive without tested payment and fulfillment states."
      ]
    },
    "journey": {
      "ar": [
        "نراجع الكتالوج والقنوات وطريقة الشحن والدفع.",
        "نبني الأقسام وصفحات المنتج ونسخة موبايل واضحة.",
        "نختبر سلة شراء، دفع تجريبي، فشل دفع، واسترجاع حسب المنصة.",
        "نضبط الإشعارات والتتبع ونسلم طريقة إضافة المنتجات وإدارة الطلبات."
      ],
      "en": [
        "Audit catalog, channels, shipping and payment rules.",
        "Build mobile-first catalog, product detail and checkout.",
        "Test order creation, failed payments and refund paths where supported.",
        "Configure notifications, analytics and staff handover."
      ]
    },
    "deliver": {
      "ar": [
        "صفحة رئيسية وفئات وصفحات منتجات وسلة ودفع حسب النطاق.",
        "إعداد سياسات الشحن والاستبدال وبيانات التواصل.",
        "اختبار طلب حقيقي أو في بيئة Sandbox وتوثيق النتيجة.",
        "دليل موظف لإضافة المنتجات وتحديث حالة الطلب."
      ],
      "en": [
        "Home, collections, product pages, cart and checkout as scoped.",
        "Clear shipping, returns and contact information.",
        "Sandbox/controlled test order and documented results.",
        "Operations guide for product and order updates."
      ]
    },
    "limits": {
      "ar": [
        "رسوم المنصة والبوابة والشحن والتصوير والكتابة الموسعة قد تكون منفصلة.",
        "لا نعد بنسبة تحويل معينة دون بيانات واختبارات."
      ],
      "en": [
        "Platform, payment, shipping, photography and content fees may be separate.",
        "Conversion gains cannot be promised without controlled evidence."
      ]
    },
    "cta": {
      "ar": "راجع تجربة متجرك",
      "en": "Review my checkout"
    },
    "image": "/images/mavvix/06-ecommerce/ecommerce-orders-fulfillment-dashboard.webp",
    "alt": {
      "ar": "نموذج توضيحي لإدارة طلبات متجر وحالات الشحن",
      "en": "Illustrative store order and fulfillment dashboard"
    }
  },
  "social-media": {
    "eyebrow": {
      "ar": "محتوى له وظيفة",
      "en": "Social media with purpose"
    },
    "hook": {
      "ar": "عدد المنشورات مش مقياس النجاح لو محدش فهم العرض أو سأل عنه.",
      "en": "Posting frequently is not useful if visitors cannot understand the offer."
    },
    "pain": {
      "ar": [
        "صفحة شكلها غير ثابت والخدمات مش واضحة.",
        "كل منشور كلام عام من غير مشكلة ملموسة.",
        "الرسائل والتعليقات محتاجة حدود ومسؤول رد واضح."
      ],
      "en": [
        "Inconsistent branding makes the offer hard to understand.",
        "Generic posts do not answer buyer objections.",
        "Inquiry ownership and response hours are undefined."
      ]
    },
    "journey": {
      "ar": [
        "نحدد الشرائح والعروض والأسئلة الشائعة من مبيعاتك.",
        "نخطط زوايا للمحتوى: ألم العميل، توضيح الخدمة، اعتراض، تجربة.",
        "نكتب ونصمم ونراجع ثم ننشر بجدول واضح.",
        "نراجع الاستفسارات وما تعلّمناه قبل خطة الشهر الجديد."
      ],
      "en": [
        "Define buyer segments, offers and actual objections.",
        "Plan pain, education, proof and objection-handling content angles.",
        "Produce, approve and publish to a realistic calendar.",
        "Review inquiries and learnings before the next cycle."
      ]
    },
    "deliver": {
      "ar": [
        "تقويم محتوى وأهداف كل منشور.",
        "تصميمات وكابشن ومراجعات محددة بالباقة.",
        "تنسيق صفحة وإدارة نشر وتقارير دورية.",
        "قواعد اعتماد وجدول أدوار الرد على الرسائل."
      ],
      "en": [
        "Calendar with post objectives.",
        "Designs, captions and agreed revision limits.",
        "Page hygiene, publishing and scheduled reporting.",
        "Approval process and response ownership rules."
      ]
    },
    "limits": {
      "ar": [
        "تصوير المنتجات، ميزانية الإعلانات، إدارة خدمة العملاء الكاملة منفصلة.",
        "لا ندعي مبيعات أو نسب نمو بدون تتبع."
      ],
      "en": [
        "Product photography, ad spend and full customer support are separate.",
        "No unsupported sales or follower-growth claims."
      ]
    },
    "cta": {
      "ar": "اطلب مراجعة صفحتك",
      "en": "Audit my social presence"
    },
    "image": "/images/mavvix/00-homepage/home-solutions-four-categories.webp",
    "alt": {
      "ar": "صورة مفاهيمية لخدمات الويب والمحتوى والأنظمة",
      "en": "Illustrative website content and digital services"
    }
  },
  "landing-pages": {
    "eyebrow": {
      "ar": "حملة واحدة — خطوة واحدة",
      "en": "Focused campaign landing pages"
    },
    "hook": {
      "ar": "بتدفع على الزيارات ومفيش طلبات؟ المشكلة ممكن تكون في اللي الزائر بيشوفه بعد الإعلان.",
      "en": "Paying for traffic without inquiries? The page after the click might be the issue."
    },
    "pain": {
      "ar": [
        "الإعلان بوعد والصفحة بتتكلم في موضوع تاني.",
        "الزائر محتاج يدور على السعر والثقة وطريقة التواصل.",
        "النموذج طويل أو ما بيحفظش الطلبات."
      ],
      "en": [
        "Ad promise and landing page offer do not match.",
        "Pricing context, proof and action are buried.",
        "Long forms or broken delivery lose qualified leads."
      ]
    },
    "journey": {
      "ar": [
        "نختار عرض واحد وجمهور واحد وCTA أساسي.",
        "نكتب Hook وفوائد واعتراضات ودليل ثقة حسب البيانات المتاحة.",
        "نصمم موبايل أولًا ونربط نموذجًا بوجهة حفظ حقيقية أو تسليم يدوي واضح.",
        "نختبر UTM والأحداث والرسائل ومعدل إكمال الطلب بعد الإطلاق."
      ],
      "en": [
        "Pick one offer, audience and primary action.",
        "Write a hook, buyer objections and grounded proof.",
        "Build mobile-first UX, connect a verified lead destination or clearly labeled manual handoff.",
        "Test UTMs, events and form completion after launch."
      ]
    },
    "deliver": {
      "ar": [
        "صفحة متجاوبة وأقسام عرض ومميزات وFAQ.",
        "نموذج مؤهل مع مسار تسليم مُختبر أو زر واتساب واضح.",
        "Metadata وOpen Graph وقياس أحداث أساسية عند توافر الحسابات.",
        "اختبارات موبايل وسرعة ومسارات أخطاء وإصلاحها قبل الإعلانات."
      ],
      "en": [
        "Responsive page with offer narrative and objection-focused FAQ.",
        "Qualified form with tested delivery or explicit WhatsApp handoff.",
        "Page metadata, social sharing image and agreed event tracking.",
        "Mobile, performance and error-path checks before paid traffic."
      ]
    },
    "limits": {
      "ar": [
        "الاستضافة والدومين وأدوات الدفع ورسوم الإعلانات حسب العرض.",
        "ما نضمنش رقم Leads ثابت؛ بنتفق على قياس وتحسين."
      ],
      "en": [
        "Domain, hosting, vendor and ad spend are scoped separately.",
        "No guaranteed lead count; measurement and iteration must be agreed."
      ]
    },
    "cta": {
      "ar": "اطلب صفحة لحملتك",
      "en": "Plan my campaign page"
    },
    "image": "/images/mavvix/04-landing-pages/landing-pages-hero-responsive-lead-form.webp",
    "alt": {
      "ar": "واجهة صفحة هبوط متجاوبة على الهاتف والكمبيوتر",
      "en": "Illustrative responsive campaign landing page and lead form"
    }
  },
  "business-websites": {
    "eyebrow": {
      "ar": "موقع يجاوب العميل",
      "en": "Business websites that explain"
    },
    "hook": {
      "ar": "الموقع الحلو مش كفاية لو العميل مش عارف بتخدمه إزاي.",
      "en": "A polished website does not sell if visitors cannot find the service they need."
    },
    "pain": {
      "ar": [
        "خدمات مختلفة محشورة في صفحة واحدة.",
        "العميل مش لاقي أمثلة أو تفاصيل التسليم.",
        "الموقع مش واضح على الموبايل أو جوجل."
      ],
      "en": [
        "Multiple services are crammed into one generic page.",
        "No use cases, handover details or meaningful evidence.",
        "Mobile readability and search snippets lack clarity."
      ]
    },
    "journey": {
      "ar": [
        "نعمل خريطة صفحات مبنية على الخدمات والأسئلة اللي العميل بيسألها.",
        "نكتب محتوى متخصص لكل خدمة مع تعريف النطاق وحدوده.",
        "نبني الصفحات بالعربي/الإنجليزي حسب الاتفاق ونضيف CTA مناسب.",
        "نختبر SEO التقني والموبايل والفورم وملفات المشاركة."
      ],
      "en": [
        "Build service architecture around real buyer questions.",
        "Write service-specific scope, use cases and exclusions.",
        "Develop localized pages with relevant calls to action.",
        "Verify technical SEO, mobile usability, forms and social previews."
      ]
    },
    "deliver": {
      "ar": [
        "Home وAbout وخدمات وصفحات تواصل واضحة.",
        "تصميم متجاوب، هيكل H1/H2، صور محسنة، وسكيما مناسبة.",
        "سيو تقني وموقع وخريطة روابط ومحتوى تسليم.",
        "قائمة تشغيل وتدريب إداري حسب نطاق المشروع."
      ],
      "en": [
        "Home, About, service and contact pages.",
        "Responsive design, logical headings, optimized images and valid schema.",
        "Technical SEO, sitemap and maintainable content structure.",
        "Launch checklist and administrative handover as scoped."
      ]
    },
    "limits": {
      "ar": [
        "نتائج ترتيب جوجل ليست مضمونة؛ المحتوى يحتاج تحديثًا وتوثيقًا.",
        "تصوير الفريق والشهادات والمراجعات لا نختلقها."
      ],
      "en": [
        "Search rankings are not guaranteed and content needs ongoing evidence.",
        "Team portraits and testimonials must be real and approved."
      ]
    },
    "cta": {
      "ar": "حلل موقع شركتك",
      "en": "Review my business website"
    },
    "image": "/images/mavvix/05-business-websites/business-websites-hero-desktop-mobile.webp",
    "alt": {
      "ar": "واجهة موقع شركة متجاوبة على الكمبيوتر والهاتف",
      "en": "Illustrative responsive corporate website"
    }
  },
  "ai-agent": {
    "eyebrow": {
      "ar": "مساعد ذكي بمصدر موثوق",
      "en": "Grounded AI support agent"
    },
    "hook": {
      "ar": "AI يرد بثقة على إجابة غلط ممكن يضر سمعة الشركة أكتر من التأخير.",
      "en": "A confident but wrong AI answer can cost more than a delayed human reply."
    },
    "pain": {
      "ar": [
        "استفسارات متكررة بتستهلك وقت الفريق.",
        "سياسات وأسعار بتتغير من غير تحديث الردود.",
        "أسئلة حساسة تحتاج تحويل لموظف ومراجعة السجل."
      ],
      "en": [
        "Repeated questions consume staff time.",
        "Prices and policies change without a trusted knowledge source.",
        "Sensitive scenarios require escalation and auditability."
      ]
    },
    "journey": {
      "ar": [
        "نراجع FAQ والسياسات ومصادر البيانات المعتمدة.",
        "نحدد ما الذي يجيب عنه المساعد وما الذي يرفضه أو يحوله للبشر.",
        "ننظم المعرفة والاسترجاع واختبارات إجابات صعبة.",
        "نفعّل سجلات تقييم وتنبيه للمحادثات التي تحتاج موظفًا."
      ],
      "en": [
        "Audit approved FAQs, prices and policies.",
        "Define safe response boundaries and human escalation.",
        "Build retrieval and evaluate difficult questions.",
        "Set up quality review, escalation and update procedures."
      ]
    },
    "deliver": {
      "ar": [
        "قاعدة معرفة ومصادر معتمدة مع تحديثات موثقة.",
        "سيناريوهات اختبار تتضمن أسئلة مجهولة وملتبسة.",
        "تدفق تحويل لموظف وجمع بيانات موافق عليها.",
        "وثيقة حدود جودة ودعم وتكلفة استهلاك APIs."
      ],
      "en": [
        "Governed knowledge sources with update instructions.",
        "Evaluation set including unknown and ambiguous queries.",
        "Human handoff and consent-aware contact capture.",
        "Quality boundaries, operational support and API usage cost notes."
      ]
    },
    "limits": {
      "ar": [
        "لا نعد بدقة 100% أو استبدال العنصر البشري.",
        "ربط أنظمة العملاء الطبية والمالية يحتاج مراجعة خصوصية وصلاحيات إضافية."
      ],
      "en": [
        "We do not promise perfect accuracy or zero human oversight.",
        "Medical/financial data integrations require additional privacy and access review."
      ]
    },
    "cta": {
      "ar": "ناقش مساعد لعملك",
      "en": "Scope an AI agent"
    },
    "image": "/images/mavvix/03-ai-chatbot-agent/ai-agent-knowledge-retrieval-human-handoff.webp",
    "alt": {
      "ar": "واجهة توضيحية لقاعدة معرفة ووكيل ذكي مع تحويل لموظف",
      "en": "Illustrative grounded AI support and human handoff"
    }
  },
  "lead-management": {
    "eyebrow": {
      "ar": "كل استفسار له حالة ومسؤول",
      "en": "Lead operations"
    },
    "hook": {
      "ar": "الليد مش مجرد رقم تليفون؛ لازم تعرف مين هيرد عليه وإمتى.",
      "en": "A lead is not just a phone number: who owns the next response, and when?"
    },
    "pain": {
      "ar": [
        "المتابعات بتضيع بين الموظفين.",
        "نفس العميل بيتكرر في ملفين ومفيش مصدر استفساره.",
        "مفيش قائمة واضحة لليد المتأخر."
      ],
      "en": [
        "Handoffs get lost between team members.",
        "Duplicate contacts appear without source attribution.",
        "Overdue follow-ups disappear from view."
      ]
    },
    "journey": {
      "ar": [
        "نحدد مصادر الاستفسارات وحقول التأهيل.",
        "نضيف حالة ومسؤول وموعد متابعة لكل Lead.",
        "نعمل Pipeline واضح لفرق المبيعات الصغيرة.",
        "نراجع قائمة المتأخر والمهتم ونقيس اكتمال البيانات مش رقم مبهر."
      ],
      "en": [
        "Map lead sources and qualifying fields.",
        "Assign each lead a stage, owner and next follow-up date.",
        "Configure a usable pipeline for the actual team.",
        "Review overdue and qualified items with defensible metrics."
      ]
    },
    "deliver": {
      "ar": [
        "لوحة Leads وفلاتر حالة ومسؤول ومصدر.",
        "إجراءات تغيير الحالة وملاحظات محفوظة.",
        "تنبيه أو جدولة بسيطة حسب التكامل المتاح.",
        "صلاحيات وتقارير وتصدير وتسليم حسب النطاق."
      ],
      "en": [
        "Lead list with filters by source, stage and owner.",
        "Status transitions with timestamped notes.",
        "Scoped reminders where integration supports them.",
        "Permissions, reporting, export and handover."
      ]
    },
    "limits": {
      "ar": [
        "تعقيد الواتساب أو التنبؤ الذكي يحتاج نطاقًا إضافيًا.",
        "نحدد حفظ الطلبات والصلاحيات والتكاملات ضمن نطاق التنفيذ قبل إطلاق النظام."
      ],
      "en": [
        "Official WhatsApp and AI scoring require extra scope.",
        "Live CRM storage, access controls and integrations are defined in the agreed implementation scope."
      ]
    },
    "cta": {
      "ar": "استكشف رحلة العملاء ثم ناقش الربط",
      "en": "Explore the journey and discuss integration"
    },
    "image": "/images/mavvix/02-lead-management/lead-management-detailed-pipeline-dashboard.webp",
    "alt": {
      "ar": "لوحة متابعة مراحل العملاء المحتملين ومهام الفريق",
      "en": "Illustrative CRM leads pipeline dashboard"
    }
  },
  "booking-automation": {
    "eyebrow": {
      "ar": "حجز واضح للفريق والعميل",
      "en": "Booking and scheduling"
    },
    "hook": {
      "ar": "لو المواعيد بتتسجل في الشات، تعارض واحد ممكن يضيّع الثقة.",
      "en": "When appointments live only in chat, a single clash can damage trust."
    },
    "pain": {
      "ar": [
        "موعد يتأكد شفهيًا من غير سجل.",
        "موظف يحجز نفس الفترة مرتين.",
        "العميل بينسى المواعيد أو مش عارف يغيرها."
      ],
      "en": [
        "Bookings rely on verbal confirmation without a source of truth.",
        "Staff double-book the same time slot.",
        "Customers lack clear cancellation and reschedule rules."
      ]
    },
    "journey": {
      "ar": [
        "نحدد الخدمات والمدة والطاقة الاستيعابية وقواعد الإلغاء.",
        "نصمم مسار اختيار الخدمة والموعد وبيانات التواصل.",
        "الطلب يظهر للموظف بحالة مؤكدة أو معلقة حسب آلية التأكيد.",
        "نجرب التعارض والإلغاء والتعديل والرسائل إن كانت متاحة."
      ],
      "en": [
        "Define services, durations, capacity and cancellation policies.",
        "Design service/date/contact intake.",
        "Staff sees a pending or confirmed booking according to the approval model.",
        "Test conflicts, cancellations, rescheduling and permitted notifications."
      ]
    },
    "deliver": {
      "ar": [
        "نموذج حجز وتقويم تشغيل.",
        "حالات تأكيد وإلغاء وتعديل وصلاحيات الموظفين.",
        "تكامل محدد مع تقويم أو نظام موجود.",
        "سيناريوهات اختبار وتسليم وتعليمات تشغيل."
      ],
      "en": [
        "Booking form and staff calendar.",
        "Confirmation, cancellation and reschedule states with roles.",
        "One scoped calendar or existing system integration.",
        "Acceptance scenarios and operational handover."
      ]
    },
    "limits": {
      "ar": [
        "توفر الموعد الحقيقي يحتاج مصدر توافر محدث؛ لا نخترع أوقاتًا.",
        "الرسائل والتكاملات الخارجية تخضع لاعتماد وتكلفة المزود."
      ],
      "en": [
        "Availability must be read from a trusted source; never invent free slots.",
        "External messaging and integrations are subject to provider approval and fees."
      ]
    },
    "cta": {
      "ar": "ناقش رحلة الحجوزات",
      "en": "Plan my booking flow"
    },
    "image": "/images/mavvix/08-booking-automation/booking-automation-admin-calendar-dashboard.webp",
    "alt": {
      "ar": "تقويم تنظيم المواعيد وتأكيد الحجوزات للفريق",
      "en": "Illustrative booking calendar and staff dashboard"
    }
  },
  "laravel-api": {
    "eyebrow": {
      "ar": "تسليم Backend قابل للمراجعة",
      "en": "Laravel & API engineering"
    },
    "hook": {
      "ar": "عندك مهمة API واقفة؟ محتاج حد يقفلها باختبارات مش بس Commit.",
      "en": "A blocked API ticket needs a tested deliverable—not just a commit."
    },
    "pain": {
      "ar": [
        "APIs من غير عقد بيانات واضح بين الفرونت والباك.",
        "تكاملات الدفع والويبهوك تعيد العملية مرتين.",
        "مشاكل أداء أو Queue بتبان بعد نشر التغيير."
      ],
      "en": [
        "No clear response contract between front and back ends.",
        "Payment webhooks can create duplicate effects.",
        "Performance and queue failures appear after deployment."
      ]
    },
    "journey": {
      "ar": [
        "نراجع التذكرة وCodebase والقيود الأمنية ومخاطر التغيير.",
        "نثبت عقد API وحالات الخطأ ومعايير القبول.",
        "ننّفذ باختبارات وحدود معاملات وإعادة محاولات مناسبة.",
        "نسلم PR وReview Notes وتشغيل مراقب حسب الاتفاق."
      ],
      "en": [
        "Review the ticket, codebase, constraints and change risk.",
        "Agree on API contracts, errors and acceptance criteria.",
        "Implement with focused tests, transactional boundaries and retry-safe behavior.",
        "Deliver a reviewable PR, notes and scoped rollout."
      ]
    },
    "deliver": {
      "ar": [
        "عقد Endpoint واختبارات حالات نجاح وفشل.",
        "تنفيذ Laravel/queues/integration بحسب التذكرة.",
        "Pull Request وشرح Migration وتأثير النشر.",
        "تسليم توثيق ومخاطر معلقة صريحة."
      ],
      "en": [
        "Endpoint contracts and positive/negative tests.",
        "Laravel/queue/integration changes within scope.",
        "Pull request and migration/deployment impact notes.",
        "Documented handover and known residual risks."
      ]
    },
    "limits": {
      "ar": [
        "البداية Pilot مدفوع ومحدد؛ لا يعد تطويرًا مفتوحًا بلا حدود.",
        "صلاحيات المستودع والإنتاج تخضع لإجراءات أمان العميل."
      ],
      "en": [
        "Start with a paid, bounded pilot—not unlimited engineering.",
        "Repository and production access remain under client security controls."
      ]
    },
    "cta": {
      "ar": "أرسل تذكرة Backend",
      "en": "Share an API ticket"
    },
    "image": "/images/mavvix/07-laravel-api/laravel-api-hero-development-workspace.webp",
    "alt": {
      "ar": "مخطط بيئة تطوير واجهات البرمجة وتكاملات Laravel",
      "en": "Illustrative Laravel API engineering workspace"
    }
  },
  "business-automation": {
    "eyebrow": {
      "ar": "تنظيم العمليات والتسليم بين الفرق",
      "en": "Business workflow reliability"
    },
    "hook": {
      "ar": "الأتمتة مش مجرد رسالة تلقائية؛ هي حالة واضحة ومسؤول وخطوة متابعة.",
      "en": "Automation matters when every request has a state, an owner and a next step."
    },
    "pain": {
      "ar": [
        "طلب العميل بيتنسخ بين Excel وواتساب بدون حالة واحدة موثوقة.",
        "الموافقات والتسليم بتتأخر بسبب نقل البيانات يدويًا.",
        "الأخطاء بتتكرر لأن مفيش سجل يوضح سبب فشل التكامل."
      ],
      "en": [
        "Customer requests are copied between spreadsheets and chat without a single state.",
        "Approvals and handoffs stall on manual re-entry.",
        "Integration failures repeat without a traceable error or retry record."
      ]
    },
    "journey": {
      "ar": [
        "نختار عملية واحدة قابلة للقياس ونحدد بدايتها ونهايتها.",
        "نعرّف الحقول والحالات والصلاحيات واستثناءات التشغيل.",
        "نربط الأدوات المتاحة أو نضيف Backend صغيرًا عندما يلزم.",
        "نختبر انقطاع الخدمة وتكرار الطلب قبل التسليم."
      ],
      "en": [
        "Choose one measurable workflow with a clear start and completion state.",
        "Define fields, roles, transitions and exception paths.",
        "Integrate current tools or implement a narrow backend where needed.",
        "Test outages, duplicate requests and manual recovery before handover."
      ]
    },
    "deliver": {
      "ar": [
        "خريطة العملية والحالات وشروط التشغيل.",
        "ربط واحد أو أكثر حسب النطاق وصلاحيات الطرف الثالث.",
        "اختبارات حالات النجاح والفشل والتكرار.",
        "دليل متابعة الأخطاء ومسؤوليات التشغيل."
      ],
      "en": [
        "Workflow map, state model and acceptance criteria.",
        "Documented connector scope and permission requirements.",
        "Tests for success, failure, retries and duplicates.",
        "Operational handover with recovery responsibilities."
      ]
    },
    "limits": {
      "ar": [
        "قد تكون تهيئة نظام موجود أوفر من بناء تطبيق جديد.",
        "تراخيص الربط ورسوم مزودي الرسائل والاستضافة خارج السعر ما لم تُذكر."
      ],
      "en": [
        "Configuring an existing tool may be preferable to custom development.",
        "Third-party subscription, messaging and hosting fees are separate unless included."
      ]
    },
    "cta": {
      "ar": "اعرض عملية محتاجة أتمتة",
      "en": "Scope an automation bottleneck"
    },
    "image": "/images/mavvix/00-homepage/home-real-product-deliverables-showcase.webp",
    "alt": {
      "ar": "واجهة توضيحية لحالات العمليات ومهام الفريق",
      "en": "Illustrative workflow and team handoff view"
    }
  },
  "store-setup": {
    "eyebrow": {
      "ar": "تجهيز المتجر للتشغيل",
      "en": "Store launch readiness"
    },
    "hook": {
      "ar": "المتجر مش جاهز للبيع لمجرد إن الصور والأسعار ظهرت.",
      "en": "A published catalog is not the same as an order-ready store."
    },
    "pain": {
      "ar": [
        "سياسات الشحن والدفع والاستبدال غير واضحة وقت الطلب.",
        "تغيرات المنتجات والمخزون بتظهر بصورة غير متسقة.",
        "المالك مش متأكد إن إشعارات الطلبات بتوصل للفريق."
      ],
      "en": [
        "Shipping, payment and returns terms are unclear at checkout.",
        "Product variants and inventory do not stay consistent.",
        "The team has not tested its order and notification journey end to end."
      ]
    },
    "journey": {
      "ar": [
        "نراجع فئات المنتجات والخيارات وأسعار الشحن والدفع.",
        "نجهز صفحات المنتج والموبايل والسياسات وفق المعلومات المؤكدة.",
        "نختبر طلبًا تجريبيًا وإشعار الاستلام وحالات الفشل.",
        "نسلّم دليل إدارة المنتجات والطلبات والصلاحيات."
      ],
      "en": [
        "Review categories, variants, fulfillment, payment and shipping requirements.",
        "Configure product pages, mobile usability and verified store policies.",
        "Run test orders, notification delivery and failure scenarios.",
        "Hand over admin access, catalog and order management procedures."
      ]
    },
    "deliver": {
      "ar": [
        "قائمة تحقق قبل الإطلاق تشمل الشحن والدفع والمرتجعات.",
        "تهيئة أساسية للمنتجات والأقسام ضمن حجم متفق عليه.",
        "اختبار إتمام الطلب من الهاتف حتى إشعار المسؤول.",
        "خطوات تشغيل للتحديث والمتابعة والنسخ الاحتياطي عند توفرها."
      ],
      "en": [
        "Launch checklist for payment, delivery and returns.",
        "Agreed catalog and category setup scope.",
        "Mobile end-to-end order and staff notification checks.",
        "Handover steps for ongoing catalog and order maintenance."
      ]
    },
    "limits": {
      "ar": [
        "تصوير المنتجات وكتابة مئات الأوصاف ليست ضمن التهيئة الأساسية تلقائيًا.",
        "المنصة وبوابة الدفع والشحن ورسوم الاشتراكات تابعة لمزود الخدمة."
      ],
      "en": [
        "Photography and large-scale product copywriting require separate scope.",
        "Platform, payment, fulfillment and subscription charges are vendor-dependent."
      ]
    },
    "cta": {
      "ar": "راجع جاهزية متجرك",
      "en": "Review my store launch"
    },
    "image": "/images/mavvix/06-ecommerce/ecommerce-orders-fulfillment-dashboard.webp",
    "alt": {
      "ar": "لوحة توضيحية لمتابعة الطلبات وتجهيز المتجر",
      "en": "Illustrative e-commerce order and fulfillment dashboard"
    }
  }
};
export const solutionConversionBriefs:Record<string,ConversionBrief>={
  "clinic-appointments-operations": {
    "eyebrow": {
      "ar": "تشغيل استقبال العيادات",
      "en": "Clinic front-desk operations"
    },
    "hook": {
      "ar": "المكالمة لوحدها مش حجز مؤكد؛ لازم يظهر الطلب وحالته ومسؤول الرد.",
      "en": "A phone inquiry is not a confirmed appointment without an owner and status."
    },
    "pain": {
      "ar": [
        "طلبات من واتساب وفيسبوك بدون توثيق.",
        "تضارب بين جدول الطبيب والموظف.",
        "صعوبة متابعة الإلغاء والتحويل دون بيانات طبية زائدة."
      ],
      "en": [
        "Requests scattered across channels.",
        "Reception schedule conflicts with provider capacity.",
        "Cancellation and follow-up handled without minimal-data rules."
      ]
    },
    "journey": {
      "ar": [
        "المريض يختار التخصص ووسيلة التواصل دون مشاركة تشخيص.",
        "الاستقبال يسجل طلب الحجز ويتحقق من فترة متاحة فعليًا.",
        "موظف مخول يؤكد أو يعدل أو يلغي؛ الحالة تُحدث للجميع.",
        "تظهر قائمة طلبات اليوم والطلبات التي تحتاج اتصالًا."
      ],
      "en": [
        "Patient requests specialty and contact method without diagnosis.",
        "Reception checks actual slots and creates a pending request.",
        "Authorized staff confirm, change or cancel with clear status.",
        "Today’s queue shows pending calls and confirmed appointments."
      ]
    },
    "deliver": {
      "ar": [
        "سجل طلبات وقائمة حجوزات وتصنيف تخصصات.",
        "تقويم بحسب الطبيب ومدة الجلسة والطاقة الاستيعابية.",
        "صلاحيات للاستقبال ومسار إشعار بالتأكيد إن كان متاحًا.",
        "سياسة حذف/وصول وحماية للبيانات الشخصية."
      ],
      "en": [
        "Request inbox with specialties and status.",
        "Provider calendars, slot duration and capacity.",
        "Role permissions and optional approved confirmations.",
        "Data minimization, retention and access policies."
      ]
    },
    "limits": {
      "ar": [
        "ده مش ملف طبي إلكتروني أو تشخيص آلي.",
        "أي بيانات صحية تحتاج تدقيق خصوصية وأمن قبل التنفيذ."
      ],
      "en": [
        "Not an electronic health record or medical diagnosis tool.",
        "Health data needs a separate privacy and security review."
      ]
    },
    "cta": {
      "ar": "اطلب خطة لتنظيم حجوزات عيادتك",
      "en": "Scope clinic appointments"
    },
    "image": "/images/mavvix/10-clinics-appointments/clinics-appointments-front-desk-dashboard.webp",
    "alt": {
      "ar": "لوحة استقبال وتنظيم طلبات حجز العيادات",
      "en": "Illustrative clinic front desk and appointment dashboard"
    }
  },
  "training-centers-management": {
    "eyebrow": {
      "ar": "إدارة دفعات وأقساط",
      "en": "Training center operations"
    },
    "hook": {
      "ar": "طالب دخل دفعة غلط أو قسطه اتنسي؟ دي مشكلة تشغيل مش محتوى كورسات.",
      "en": "A learner in the wrong cohort or missing payment record is an operations issue, not a course-content issue."
    },
    "pain": {
      "ar": [
        "مجموعات مختلفة في ملفات متفرقة.",
        "الحضور والتحصيل بيتسجلوا يدويًا.",
        "ولي الأمر أو الطالب بيسأل ومفيش إجابة موحدة."
      ],
      "en": [
        "Cohorts sit in disconnected spreadsheets.",
        "Attendance and installments are updated manually.",
        "Students and parents cannot get consistent status."
      ]
    },
    "journey": {
      "ar": [
        "استفسار طالب جديد يتحول لتسجيل مناسب.",
        "توزيع الطالب على مجموعة بمدرب وسعة متاحة.",
        "الحضور والأقساط يتحدثوا لكل لقاء أو دفعة.",
        "التقارير تظهر المجموعة والمتأخرات وحالات المتابعة."
      ],
      "en": [
        "Inquiry becomes course selection and enrollment.",
        "Place learner in an available cohort and trainer group.",
        "Track per-session attendance and due payments.",
        "Reports show group occupancy, balances and follow-up."
      ]
    },
    "deliver": {
      "ar": [
        "ملف طالب ودورات ومجموعات وجدول مدربين.",
        "سجل حضور وأقساط مع تنبيهات حسب الاتفاق.",
        "صلاحيات لموظف التسجيل والمدرب والإدارة.",
        "تقرير دفعات ومتأخرات وتصدير بيانات."
      ],
      "en": [
        "Student records, courses, cohorts and trainer schedules.",
        "Attendance and installment tracking with scoped reminders.",
        "Registrar, trainer and manager permissions.",
        "Cohort and overdue-balance reporting and exports."
      ]
    },
    "limits": {
      "ar": [
        "بوابة فيديو LMS مش ضرورية لكل مركز وقد تُسعّر منفصلة.",
        "يُحدد نظام التسجيل والأقساط والحضور المطلوب حسب احتياجات المركز."
      ],
      "en": [
        "An LMS/video portal is not required for every center and may be separate.",
        "Enrollment, installments and attendance features are agreed in the training center implementation scope."
      ]
    },
    "cta": {
      "ar": "استكشف مسار تسجيل المتدربين",
      "en": "Explore student enrollment"
    },
    "image": "/images/mavvix/09-training-centers/training-centers-students-courses-payments-dashboard.webp",
    "alt": {
      "ar": "لوحة إدارة الطلاب والمجموعات والأقساط",
      "en": "Illustrative training center operations dashboard"
    }
  },
  "maintenance-workshop-management": {
    "eyebrow": {
      "ar": "من استلام الجهاز للضمان",
      "en": "Repair shop workflow"
    },
    "hook": {
      "ar": "الجهاز اتسلّم ومحدش عارف حالته أو مين وافق على التكلفة؟",
      "en": "A repair ticket without status and customer approval creates avoidable disputes."
    },
    "pain": {
      "ar": [
        "تذكرة استلام فيها بيانات ناقصة.",
        "قطع غيار وتكلفة إصلاح من غير اعتماد.",
        "عميل يسأل عن حالة الجهاز ومفيش سجل موحد."
      ],
      "en": [
        "Incomplete intake slips.",
        "Part costs and repair approvals are undocumented.",
        "Customers ask for status with no shared source of truth."
      ]
    },
    "journey": {
      "ar": [
        "إنشاء تذكرة برقم مرجعي ووصف حالة الاستلام.",
        "فني يشخص ويطلب موافقة سعر قبل الإصلاح.",
        "تسجيل قطع الغيار والتسليم والضمان.",
        "تقرير تذاكر مفتوحة وتأخير وكلفة تقديرية."
      ],
      "en": [
        "Register numbered intake tickets with condition notes.",
        "Technician diagnoses and requests price approval.",
        "Log parts, handover and warranty details.",
        "Review unresolved tickets, delays and estimated costs."
      ]
    },
    "deliver": {
      "ar": [
        "نموذج استلام وإقرار حالة الجهاز.",
        "لوحة تذاكر ومراحل وفني مسؤول.",
        "موافقات وتكلفة وقطع غيار وربط عميل.",
        "تقرير وتسليم وتدريب وإجراءات إلغاء."
      ],
      "en": [
        "Intake record with device condition.",
        "Tickets dashboard, statuses and assigned technician.",
        "Approval, cost, parts and customer linkage.",
        "Reporting, handover and cancellation procedures."
      ]
    },
    "limits": {
      "ar": [
        "إدارة المخزون المتقدمة والمحاسبة الكاملة نطاق منفصل.",
        "لا نعتبر تقدير الصيانة سعرًا نهائيًا بلا موافقة."
      ],
      "en": [
        "Full inventory and accounting need separate scope.",
        "Repair estimates are not final prices without authorization."
      ]
    },
    "cta": {
      "ar": "راجع سير عمل مركزك",
      "en": "Review workshop flow"
    },
    "image": "/images/mavvix/00-homepage/home-real-product-deliverables-showcase.webp",
    "alt": {
      "ar": "سجل صيانة وتذاكر متابعة العملاء والأجهزة",
      "en": "Illustrative repair ticket workflow"
    }
  },
  "ecommerce-order-operations": {
    "eyebrow": {
      "ar": "بعد زر «اشتري»",
      "en": "Order operations after checkout"
    },
    "hook": {
      "ar": "لو الطلب نجح على المتجر وفشل في المخزن، العميل مش هيفرق معاه السبب.",
      "en": "If checkout succeeds and fulfillment fails, the customer still sees a broken purchase."
    },
    "pain": {
      "ar": [
        "طلبات مكررة بسبب Webhook.",
        "حالة الشحن لا تتحدث مع المتجر.",
        "إرجاع منتج بدون تسوية حالة ودفعة."
      ],
      "en": [
        "Duplicated orders from webhook retries.",
        "Shipping status diverges from store status.",
        "Returns lack reconciliation across systems."
      ]
    },
    "journey": {
      "ar": [
        "نحدد مصدر الطلب ومفتاح منع التكرار.",
        "نربط حالة الطلب بالمخزن والتجهيز.",
        "نحدث الشحن والمرتجعات مع سجلات أخطاء.",
        "نراجع الحالات التي تحتاج تدخل بشري."
      ],
      "en": [
        "Define the source of truth and idempotency key.",
        "Connect orders to picking and packing states.",
        "Track shipping, returns and failed handoffs.",
        "Surface exceptions for staff reconciliation."
      ]
    },
    "deliver": {
      "ar": [
        "خريطة تكامل Orders وFulfillment.",
        "حالات نجاح وفشل وإعادة محاولة واضحة.",
        "سجل عمليات ومراقبة أخطاء وتصدير.",
        "اختبارات سيناريو تأخر مزود الدفع أو الشحن."
      ],
      "en": [
        "Order and fulfillment integration map.",
        "Success, failure and retry semantics.",
        "Audit events, exception queue and exports.",
        "Tests for delayed payment and shipping events."
      ]
    },
    "limits": {
      "ar": [
        "لا نستبدل نظام تجارة ناجحًا تلقائيًا.",
        "تسجيل بيانات دفع حساسة خارج نطاق نظام المتجر غير مقبول."
      ],
      "en": [
        "Existing storefront replacement is not assumed.",
        "Sensitive cardholder data must stay with compliant payment providers."
      ]
    },
    "cta": {
      "ar": "حل مشكلة الطلبات",
      "en": "Fix order handoffs"
    },
    "image": "/images/mavvix/06-ecommerce/ecommerce-orders-fulfillment-dashboard.webp",
    "alt": {
      "ar": "جدول إدارة الطلبات والتجهيز والشحن",
      "en": "Illustrative order fulfillment dashboard"
    }
  },
  "wholesale-distribution-operations": {
    "eyebrow": {
      "ar": "مبيعات ومخزن وتحصيل",
      "en": "Wholesale distribution"
    },
    "hook": {
      "ar": "المندوب باع، والمخزن سلّم، والحسابات عندها رقم تاني؟",
      "en": "Sales, warehouse and collections cannot operate from competing ledgers."
    },
    "pain": {
      "ar": [
        "طلبات موزعين خارج النظام.",
        "رصيد مخزن ومندوب غير متزامنين.",
        "أقساط وتحصيل غير مرتبطة بطلب أصلي."
      ],
      "en": [
        "Field sales orders are entered outside the system.",
        "Warehouse and sales reps see conflicting stock.",
        "Collections are not linked to original invoices."
      ]
    },
    "journey": {
      "ar": [
        "مندوب يسجل طلبًا واعتماد سعر وحد ائتمان.",
        "المخزن يراجع التوافر ويجهز إذن صرف.",
        "التوصيل يؤكد الكميات الفعلية.",
        "التحصيل يحدث حساب العميل أو التكامل المحاسبي."
      ],
      "en": [
        "Rep submits order subject to pricing and credit rules.",
        "Warehouse confirms stock and creates pick tasks.",
        "Delivery confirms fulfilled quantities.",
        "Collections update receivables or existing accounting integration."
      ]
    },
    "deliver": {
      "ar": [
        "طلب مبيعات وموافقات وأسعار شرائح.",
        "تكامل مخزون مع حجز كميات حسب النطاق.",
        "سجل توصيل وتحويلات وعهد موظفين.",
        "تقرير أرصدة وحالات نزاع وتسويات."
      ],
      "en": [
        "Sales order and tiered pricing approvals.",
        "Inventory reservation integration as scoped.",
        "Delivery confirmation and staff custody trail.",
        "Balance, exception and reconciliation reports."
      ]
    },
    "limits": {
      "ar": [
        "برنامج المحاسبة الحالي قد يبقى المصدر الرسمي للأرصدة.",
        "المزامنة ثنائية الاتجاه تتطلب قواعد واضحة لمنع تضارب البيانات."
      ],
      "en": [
        "Existing accounting may remain the ledger of record.",
        "Bi-directional sync needs explicit conflict rules."
      ]
    },
    "cta": {
      "ar": "ناقش دورة طلبات التوزيع",
      "en": "Review wholesale workflow"
    },
    "image": "/images/mavvix/02-lead-management/lead-management-detailed-pipeline-dashboard.webp",
    "alt": {
      "ar": "لوحة عمليات الطلبات ومتابعة العملاء",
      "en": "Illustrative distribution operations UI"
    }
  },
  "field-service-work-orders": {
    "eyebrow": {
      "ar": "أوامر عمل للفرق الميدانية",
      "en": "Field service work orders"
    },
    "hook": {
      "ar": "بلاغ اتفتح وفني نزل، لكن محدش عارف اتعمل إيه؟",
      "en": "Dispatch is not completion unless the visit and outcome are recorded."
    },
    "pain": {
      "ar": [
        "البلاغات تتوزع في محادثات.",
        "الفني لا يملك قائمة مهام واضحة.",
        "القطع والصور وتوقيع الاستلام غير مترابطة."
      ],
      "en": [
        "Work orders get dispatched through chat.",
        "Technicians lack an accountable task list.",
        "Parts, evidence and approval are scattered."
      ]
    },
    "journey": {
      "ar": [
        "نستقبل بلاغًا ونحدد الأولوية والموقع.",
        "نعيّن الفني ونؤكد الزيارة.",
        "الفني يحدث الحالة ويرفق التقرير والأجزاء.",
        "العميل أو المشرف يعتمد وتظهر المهمة في التقارير."
      ],
      "en": [
        "Log request, priority and service location.",
        "Assign technician and confirm visit.",
        "Record work performed, parts and evidence.",
        "Customer/supervisor accepts and reports update."
      ]
    },
    "deliver": {
      "ar": [
        "نموذج طلب صيانة وأوامر عمل.",
        "لوحة توزيع وجدولة فنيين.",
        "تقرير زيارة وحالات اعتماد وفواتير حسب النطاق.",
        "تقارير التأخر وتكرار الأعطال."
      ],
      "en": [
        "Service request and work order intake.",
        "Dispatcher and technician calendar.",
        "Visit outcome, approval and optional invoicing.",
        "Overdue and repeat-issue reports."
      ]
    },
    "limits": {
      "ar": [
        "تتبع GPS أو العمل Offline المتقدم يحتاج نطاقًا إضافيًا.",
        "الصور والتوقيعات تحتاج سياسة خصوصية واضحة."
      ],
      "en": [
        "Advanced GPS/offline support requires separate scope.",
        "Photos and signatures require clear privacy policy."
      ]
    },
    "cta": {
      "ar": "راجع نظام بلاغاتك",
      "en": "Review service dispatch"
    },
    "image": "/images/mavvix/08-booking-automation/booking-automation-admin-calendar-dashboard.webp",
    "alt": {
      "ar": "لوحة جدولة مهام الفرق الميدانية",
      "en": "Illustrative service scheduling dashboard"
    }
  },
  "laravel-agency-backend": {
    "eyebrow": {
      "ar": "Backend للوكالات",
      "en": "White-label engineering"
    },
    "hook": {
      "ar": "مش لازم تعيّن Backend جديد علشان تسلّم تكامل واقف.",
      "en": "You do not need another permanent hire to unblock a bounded backend delivery."
    },
    "pain": {
      "ar": [
        "مهمة API محتاجة معايير قبول ووثائق.",
        "Backend مش جاهز لتسليم الفرونت.",
        "تغيير Production حساس وبدون خطة Rollback."
      ],
      "en": [
        "Unclear API ticket contracts.",
        "Frontend work blocked by backend dependencies.",
        "Risky rollout with no rollback plan."
      ]
    },
    "journey": {
      "ar": [
        "استلام Ticket وقراءة قيود الكود.",
        "تثبيت عقد ووثائق وحالات Error.",
        "تنفيذ Laravel مع اختبارات ومراجعة.",
        "تسليم PR وشرح عمله ومخاطره."
      ],
      "en": [
        "Review ticket and codebase conventions.",
        "Define contract and error behavior.",
        "Implement Laravel change with tests.",
        "Deliver reviewable PR and rollout notes."
      ]
    },
    "deliver": {
      "ar": [
        "تطوير مهمة Backend محددة Pilot.",
        "توثيق Swagger/OpenAPI لو متاح.",
        "اختبارات وملاحظات نشر.",
        "سرية وتنظيم حسابات الوصول."
      ],
      "en": [
        "Scoped paid backend pilot.",
        "Swagger/OpenAPI contract where supported.",
        "Tests and deployment notes.",
        "Access control and confidentiality."
      ]
    },
    "limits": {
      "ar": [
        "الباقات ليست التزامًا بدعم مفتوح 24/7.",
        "تعمل Mavvix كشريك تنفيذ ولا ننتحل اسم وكالة عميلة."
      ],
      "en": [
        "Not an unlimited 24/7 engineering commitment.",
        "Partner attribution and white-label rights are contractually agreed."
      ]
    },
    "cta": {
      "ar": "شارك تذكرة Backend",
      "en": "Discuss an API ticket"
    },
    "image": "/images/mavvix/07-laravel-api/laravel-api-architecture-and-integrations.webp",
    "alt": {
      "ar": "مخطط تكاملات Laravel وواجهات API",
      "en": "Illustrative Laravel integration architecture"
    }
  }
};
