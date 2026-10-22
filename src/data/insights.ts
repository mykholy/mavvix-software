import type { Localized } from "@/lib/types";
import { extraInsights } from "@/data/extra-insights";
import { extraInsightsMore } from "@/data/extra-insights-more";

type ArticleSection = { heading: Localized; body: Localized; checklist?: Localized<string[]> };
export type InsightArticle = {
  slug: string;
  category: Localized;
  title: Localized;
  description: Localized;
  intro: Localized;
  date: string;
  minutes: number;
  relatedSolution: string;
  relatedService?: string;
  sections: ArticleSection[];
  takeaway: Localized;
};

export const insights: InsightArticle[] = [
  ...extraInsights,
  ...extraInsightsMore,
{
  "slug": "whatsapp-automation-for-small-businesses",
  "category": {
    "ar": "واتساب وأتمتة",
    "en": "WhatsApp operations"
  },
  "title": {
    "ar": "رسائل واتساب بتضيع منك؟ دليل تنظيم أول استفسار لحد المتابعة",
    "en": "WhatsApp lead automation: from first inquiry to human follow-up"
  },
  "description": {
    "ar": "خريطة عملية لتنظيم استفسارات واتساب للشركات: أسئلة التأهيل، مسؤول الرد، الموافقات، الـCRM، والتكاليف المخفية.",
    "en": "A practical WhatsApp lead-flow checklist covering qualification, ownership, permissions, CRM handoff and operational limits."
  },
  "intro": {
    "ar": "عميل بيسأل عن الخدمة، الموظف يرد بعد ساعات، وعميل تاني يبدأ المحادثة من إعلان مختلف. الحل مش إننا نبعت نفس الرسالة أوتوماتيك لكل الناس. لازم نعرف بيانات الاستفسار، مين مسؤول عنه، وإمتى المفروض يحصل رد تاني. هنا خطوات تطبيق تقدر تختبرها قبل ما تدفع في بوت أو منصة.",
    "en": "A prospect asks about a service; the answer comes hours later. Another arrives from a different campaign and neither has a clear owner. The solution is not an auto-reply blasted to everybody. Start with a workable intake, a responsible teammate and an observable next step."
  },
  "date": "2026-10-22",
  "minutes": 8,
  "relatedSolution": "clinic-appointments-operations",
  "sections": [
    {
      "heading": {
        "ar": "ابدأ بأربع بيانات لا بعشرين سؤالًا",
        "en": "Start with four useful fields"
      },
      "body": {
        "ar": "حدّد نوع الخدمة والمدينة والوقت المتوقع وطريقة التواصل المناسبة. لو بتجمع اسم أو رقم أو معلومات حساسة، اشرح الهدف واحتفظ بالبيانات بأقل قدر لازم. أسئلة كتير بتوقف المحادثة؛ اسأل اللي هيفرق فعلًا في الخطوة التالية.",
        "en": "Ask for the requested service, service area, expected timing and preferred channel. If personal data is collected, be transparent and avoid unnecessary sensitive information. Each question should change a real next action."
      },
      "checklist": {
        "ar": [
          "نوع الخدمة",
          "مسؤول المتابعة",
          "موافقة التواصل"
        ],
        "en": [
          "Service intent",
          "Lead owner",
          "Communication preference"
        ]
      }
    },
    {
      "heading": {
        "ar": "مسار بسيط بـ 5 حالات",
        "en": "A five-stage pipeline"
      },
      "body": {
        "ar": "ابدأ بـ«جديد، مؤهل، تم التواصل، يحتاج متابعة، مغلق». المهم تعريف الانتقال بينهم: مين بيقرر إن العميل مؤهل؟ هل لازم موعد متابعة؟ لما موظف يسيب العمل، مين يستلم الحالات المفتوحة؟ اختبر الحالات دي ببيانات تجريبية قبل شراء CRM كبير.",
        "en": "Try New, Qualified, Contacted, Follow-up, Closed. Define who can change a stage, whether a due date is mandatory, and what happens to an open lead when an employee is absent. Validate against fake but representative cases before buying a large CRM."
      }
    },
    {
      "heading": {
        "ar": "الربط الرسمي والقوالب ليسا اختياريين دائمًا",
        "en": "Official setup and messaging approvals matter"
      },
      "body": {
        "ar": "لو هتبعت رسائل على WhatsApp Business Platform خارج نافذة خدمة العملاء، غالبًا هتحتاج قوالب معتمدة ومراعاة الموافقات والتسعير الحالي للمزود. لازم تتأكد من أحدث الشروط عند التفعيل. ما تعتمدش على وعد من منصة غير رسمية بأنها مستحيل تتوقف.",
        "en": "Official WhatsApp Business Platform flows may require approved templates, opt-in and current provider pricing for proactive outreach. Verify current rules at implementation. A third-party tool cannot honestly guarantee uninterrupted messaging."
      }
    },
    {
      "heading": {
        "ar": "إزاي تختبر التفعيل قبل الإعلانات؟",
        "en": "Test the full journey before launching ads"
      },
      "body": {
        "ar": "ارسل استفسارًا تجريبيًا من جهاز خارجي. تأكد من وصوله لوجهة بيانات تحفظه، ظهور المصدر، إسناده لموظف، إمكانية تغيير الحالة، وخطأ واضح لو الوجهة مش شغالة. شاشة نجاح فورم وحدها مش إثبات وصول.",
        "en": "Send a test inquiry from an external device. Confirm persistent receipt, source attribution, owner assignment, status change and visible errors when delivery fails. A green success message alone does not prove a lead arrived."
      },
      "checklist": {
        "ar": [
          "استفسار من رابط خارجي",
          "تخزين مؤكد",
          "تنبيه الموظف",
          "تجربة فشل التكامل"
        ],
        "en": [
          "External message test",
          "Durable receipt",
          "Staff notification",
          "Simulated integration failure"
        ]
      }
    }
  ],
  "takeaway": {
    "ar": "صمّم مسار متابعة يمكن اختباره قبل اختيار برنامج أو تشغيل ذكاء اصطناعي. لو محتاج تبدأ صغيرًا، ابدأ بنموذج مؤهل وجهة حفظ وتنبيه موظف.",
    "en": "Design a verifiable follow-up process before buying automation or adding AI. A qualified form, durable inbox and clear ownership can be the right first release."
  }
},
{
  "slug": "landing-page-for-meta-ads-egypt",
  "category": {
    "ar": "صفحات الهبوط والتحويل",
    "en": "Landing pages"
  },
  "title": {
    "ar": "بتعلن ومفيش استفسارات جادة؟ راجع 9 أجزاء في صفحة الهبوط قبل زيادة الميزانية",
    "en": "Running ads but getting weak leads? Check these nine landing-page elements"
  },
  "description": {
    "ar": "Checklist عملية لصفحات الهبوط للإعلانات في مصر: تطابق الرسالة، وضوح العرض، النموذج، واتساب، السرعة، وأحداث القياس.",
    "en": "A campaign landing-page audit for message match, offer clarity, lead qualification, performance and tracking."
  },
  "intro": {
    "ar": "مش كل مشكلة في تكلفة الـLead سببها الجمهور أو الإعلان. أحيانًا الزائر بيضغط على إعلان عن حل معين وبيلقي موقع عام فيه 8 خدمات. ومرة تانية بيملأ فورم طويل ومفيش طلب بيوصل. قبل ما تزود الميزانية، افحص الصفحة اللي بتستقبل الزيارة نفسها.",
    "en": "Low-quality leads are not always an ad-targeting issue. An ad promises one specific outcome, then sends visitors to a broad homepage. Or the form looks complete but does not deliver. Before increasing spend, audit what happens after the click."
  },
  "date": "2026-10-22",
  "minutes": 7,
  "relatedSolution": "ecommerce-order-operations",
  "sections": [
    {
      "heading": {
        "ar": "التطابق بين الإعلان والعنوان",
        "en": "Match the ad and first headline"
      },
      "body": {
        "ar": "لو الإعلان بيقول «نظام مواعيد للعيادات»، أول عنوان في الصفحة لازم يكمل نفس الفكرة ويشرح الفائدة العملية: استقبال طلب الحجز، منع التعارض، وإدارة التأكيد. لا تبدأ بأسماء التقنيات قبل مشكلة العميل.",
        "en": "If the ad says clinic appointments, the page should immediately continue that promise: organized requests, conflict checks and staff confirmations. Do not lead with technology labels before the buyer’s situation."
      },
      "checklist": {
        "ar": [
          "وعد الإعلان في H1",
          "المجال محدد",
          "CTA واحد واضح"
        ],
        "en": [
          "Consistent H1 promise",
          "Explicit audience",
          "One primary CTA"
        ]
      }
    },
    {
      "heading": {
        "ar": "جاوب على الاعتراضات قبل نموذج الطلب",
        "en": "Remove objections before the form"
      },
      "body": {
        "ar": "اعرض لمن الخدمة، ما الذي سيستلمه، وما الذي لا يشمله العرض، وخطوات البداية، وصورة ديمو مكتوب عليها أنها توضيحية. ما تحطش Testimonials أو أرقام نتائج مفيش إثبات لها. الثقة من الوضوح مش الزينة.",
        "en": "Explain who it serves, what is delivered, what is excluded, how the engagement starts and clearly marked concept screenshots. Never fabricate testimonials or results. Specificity builds credibility."
      }
    },
    {
      "heading": {
        "ar": "نموذج قصير لكن مؤهل",
        "en": "Qualify without interrogating"
      },
      "body": {
        "ar": "سؤالان أو ثلاثة عن النشاط والمشكلة وموعد البداية غالبًا أفضل من حقول كتير بلا داعٍ. وجود ميزانية اختيارية أو نطاق استثمار ممكن يقلل الاستفسارات غير المناسبة إذا اتعمل بعناية. لازم كل استفسار يتحفظ فعليًا أو يظهر إنه محتاج إرسال واتساب يدوي.",
        "en": "Choose a small number of fields about the business, main problem and target timing. An optional budget range can improve qualification if communicated well. Every form must either reach durable storage or clearly require manual WhatsApp/email sending."
      }
    },
    {
      "heading": {
        "ar": "قبل الإطلاق: اختبار السرعة والقياس",
        "en": "Verify performance and analytics"
      },
      "body": {
        "ar": "اختبر على موبايل 4G، صور WebP مناسبة، عدم تحميل الصور أسفل الصفحة مبكرًا، وسرعة ظهور المحتوى. اربط أحداث النموذج وفتح واتساب بإدارة القياس المعتمدة، واختبر DebugView وتطابق UTM. لا نعد بدرجة Lighthouse 100 على كل جهاز وظرف.",
        "en": "Test 4G/mobile layout, right-sized images, lazy-loading and readable content. Verify events and UTMs in your own analytics account before claiming conversion attribution. A perfect Lighthouse score is not guaranteed across devices and conditions."
      },
      "checklist": {
        "ar": [
          "تجربة على موبايل حقيقي",
          "استفسار اختبار يُستلم",
          "Events وUTM سليمة",
          "صفحة شكر صادقة"
        ],
        "en": [
          "Real-device test",
          "Verified lead receipt",
          "Events and UTM",
          "Truthful success state"
        ]
      }
    }
  ],
  "takeaway": {
    "ar": "لو الصفحة بتستقبل إعلانات، أهم اختبار مش شكلها وحده: هل الزائر فهم العرض ووصل طلبه لشخص مسؤول؟",
    "en": "For paid traffic, the essential test is whether visitors understand the offer and their inquiry reaches someone responsible."
  }
},
{
  "slug": "crm-lead-follow-up-pipeline-small-team",
  "category": {
    "ar": "إدارة المبيعات",
    "en": "Sales operations"
  },
  "title": {
    "ar": "نظام متابعة Leads لفريق صغير: 6 أعمدة تمنع ضياع العملاء المحتملين",
    "en": "A small-team CRM pipeline: six fields that stop leads falling through"
  },
  "description": {
    "ar": "تصميم CRM بسيط للمبيعات: مصدر العميل، حالته، المسؤول، آخر تواصل، الخطوة المقبلة، وموعدها. أمثلة وتنبيهات وحالات.",
    "en": "Design a lean sales pipeline around owner, source, stage, last touch, next action and due date."
  },
  "intro": {
    "ar": "في شركات صغيرة عندها مئات الأرقام ومفيش موظف يقدر يقول مين لازم نكلمه النهارده. الحل مش Dashboard فيها رسوم بيانية ملونة؛ الحل جدول واضح يطلع مين مسؤوليته إيه. تقدر تبدأ بـSheet مضبوط ثم تتوسع لنظام حين تظهر حدود الأداة.",
    "en": "Some businesses have hundreds of contacts but no reliable answer to who needs a call today. Start with a defensible workflow instead of decorative dashboards. A configured sheet may even be enough before a full CRM."
  },
  "date": "2026-10-22",
  "minutes": 7,
  "relatedSolution": "wholesale-distribution-operations",
  "sections": [
    {
      "heading": {
        "ar": "الحقول الستة",
        "en": "The six fields"
      },
      "body": {
        "ar": "ابدأ بـ«اسم/وسيلة اتصال، مصدر، مرحلة، مسؤول، آخر تواصل، موعد أو إجراء تالي». لو ما فيش موعد أو إجراء تالي، الصف يفضل عميل محتمل غير متابع. أضف سبب الإغلاق بدل حذف الحالة عند الرفض.",
        "en": "Start with identity/contact, source, stage, owner, last contact and next action/date. A record without a next action is not being managed. Record why a lead is closed rather than simply removing it."
      },
      "checklist": {
        "ar": [
          "مصدر واضح",
          "مسؤول واحد",
          "تاريخ متابعة قابل للفرز"
        ],
        "en": [
          "Source attribution",
          "Single owner",
          "Sortable due date"
        ]
      }
    },
    {
      "heading": {
        "ar": "حالات ليست مجرد ألوان",
        "en": "Stages need exit rules"
      },
      "body": {
        "ar": "اتفق مع الفريق: متى ننتقل من «جديد» إلى «تم التواصل»؟ ما تعريف «مؤهل»؟ متى يعتبر «ضائع» أو «مغلق»؟ ووثّق سبب الرفض والوقت. تغيير الحالة بدون قاعدة يعطي تقارير مضللة.",
        "en": "Define when a lead becomes Contacted, Qualified, Won or Lost. Every transition should represent a verifiable action; otherwise reporting becomes optimistic guesswork."
      }
    },
    {
      "heading": {
        "ar": "التذكير ومسار التصعيد",
        "en": "Overdue queues and escalation"
      },
      "body": {
        "ar": "كل يوم اعرض 3 قوائم: مستحق اليوم، متأخر، مهتم يحتاج عرض سعر. الموظف يشوف مهمته والمدير يشوف التراكم، مع مراعاة صلاحيات الاطلاع. لو الرد عبر واتساب، انتبه للموافقات والقوالب المناسبة.",
        "en": "Show three operational views: due today, overdue and qualified awaiting a quote. Reps own follow-up; managers see exceptions under role permissions. WhatsApp outreach still needs appropriate consent and platform rules."
      }
    },
    {
      "heading": {
        "ar": "متى تنتقل من Sheet لـCRM؟",
        "en": "When to move beyond a spreadsheet"
      },
      "body": {
        "ar": "لو الموظفين بدأوا يعدلوا نفس الحالة، أو محتاجين تكاملات، صلاحيات مختلفة، تسجيل نشاط، وإشعارات موثوقة، وقتها النظام الأكبر ممكن يبرر التكلفة. لكن اتأكد الأول إن تعريف مراحل البيع صحيح.",
        "en": "When concurrent edits, permissions, integrations, audit trails or reliable reminders matter, a CRM becomes worth evaluating. Start with a team-agreed definition of every stage."
      }
    }
  ],
  "takeaway": {
    "ar": "أهم Dashboard هي اللي تخليك تعرف مين محتاج متابعة النهارده ومين مسؤول عنه، مش اللي فيها أكبر عدد رسوم.",
    "en": "The most valuable dashboard answers who must follow up today and who owns it, not which chart looks impressive."
  }
},
{
  "slug": "clinic-appointments-software-cost-scope",
  "category": {
    "ar": "أنظمة العيادات",
    "en": "Clinic operations"
  },
  "title": {
    "ar": "قبل شراء نظام حجز عيادة: 11 سؤالًا عن المواعيد والاستقبال والخصوصية",
    "en": "Clinic booking software: eleven questions before you commission a system"
  },
  "description": {
    "ar": "خطوات تحديد نطاق حجز العيادات: جداول الأطباء، أنواع الكشف، الطلب المعلق والتأكيد، الإلغاء والخصوصية وحدود التكامل.",
    "en": "A clinic booking system scope guide: provider capacity, pending vs confirmed appointments, cancellation and patient privacy."
  },
  "intro": {
    "ar": "مش كل عيادة محتاجة نظام طبي شامل من أول يوم. ممكن يبدأ الحل بصفحة طلب حجز وجدول مواعيد للاستقبال، لكن لازم تحدد الفرق بين طلب حجز وموعد مؤكد. وبرضه ما ينفعش نخزن أسباب الكشف وتفاصيل صحية بدون سياسة وصول مناسبة.",
    "en": "Not every clinic needs an electronic health record on day one. An intake page and reception calendar may be enough, but the distinction between an inquiry and a confirmed slot is crucial. Minimize patient information from the start."
  },
  "date": "2026-10-22",
  "minutes": 8,
  "relatedSolution": "clinic-appointments-operations",
  "sections": [
    {
      "heading": {
        "ar": "موعد حقيقي أم طلب مبدئي؟",
        "en": "Booking request or confirmed appointment?"
      },
      "body": {
        "ar": "لو المواعيد بيأكدها موظف، الصفحة لازم تقول «طلب حجز» لحد التأكيد. لو بتعرض أوقات متاحة، لازم ترتبط بجدول محدث وتمنع الحجز المزدوج. ما تحطش مواعيد وهمية لمجرد تشجيع الضغط.",
        "en": "If reception approves slots manually, label the form a booking request until confirmed. Public availability must reflect a real source and prevent double booking. Never display fabricated slots."
      }
    },
    {
      "heading": {
        "ar": "11 قرارًا قبل التسعير",
        "en": "Eleven scoping decisions"
      },
      "body": {
        "ar": "اسأل عن عدد الأطباء والتخصصات، مدة كل خدمة، الفروع، مواعيد الاستراحة، إلغاء المواعيد، التأكيد، التأجيل، صلاحيات الاستقبال، رسائل التذكير، البيانات المحتفظ بها، والتكامل مع أدواتك الحالية. الإجابات هي اللي تحدد تكلفة النظام.",
        "en": "Document providers/specialties, session duration, branches, breaks, cancellation, confirmations, reschedules, roles, reminders, retained data and existing integrations. These decisions—not dashboard screenshots—define scope."
      },
      "checklist": {
        "ar": [
          "عدد الأطباء والفروع",
          "من يؤكد الطلب؟",
          "من يطّلع على بيانات التواصل؟"
        ],
        "en": [
          "Providers and branches",
          "Confirmation owner",
          "Access to contact details"
        ]
      }
    },
    {
      "heading": {
        "ar": "الخصوصية قبل المميزات",
        "en": "Privacy before feature count"
      },
      "body": {
        "ar": "في أغلب مسارات طلب الحجز مش محتاج بيانات تشخيص أو ملفات طبية. امنع جمع البيانات الحساسة بدون ضرورة، وقيد وصول الموظفين، وراقب سجلات العمليات، وراجع المتطلبات القانونية المناسبة للبلد والنشاط.",
        "en": "Appointment intake rarely needs diagnosis or clinical records. Minimize sensitive fields, restrict staff access, keep operational logs and validate applicable privacy obligations for the jurisdiction."
      }
    },
    {
      "heading": {
        "ar": "تجربة قبول من واقع الشغل",
        "en": "Scenario-based acceptance"
      },
      "body": {
        "ar": "اختبر: طبيبين في فرعين، موعد بيتغير قبل الحضور، عميل يلغي، فترة ممتلئة، وموظف يحاول فتح بيانات لا تخصه. بعد الاختبار تقدر تقيم لو أنت محتاج تذكير آلي أو تقارير إضافية.",
        "en": "Try: two doctors across branches, a reschedule, cancellation, full slot and unauthorized staff access. Use findings to decide whether reminders and reporting justify additional scope."
      }
    }
  ],
  "takeaway": {
    "ar": "ابدأ بنظام حجوزات بسيط لكن حالاته وصلاحياته صحيحة؛ وسّع بعد ما الاستقبال يستخدمه يوميًا بنجاح.",
    "en": "Start with correct booking states and role permissions. Expand when reception relies on it consistently."
  }
},
{
  "slug": "ai-customer-service-agent-knowledge-handoff",
  "category": {
    "ar": "مساعدون أذكياء",
    "en": "AI customer support"
  },
  "title": {
    "ar": "بوت AI يرد من بيانات شركتك: إزاي تمنع الإجابات المخترعة وتحول للموظف؟",
    "en": "AI support agent: grounding, refusal rules and human handoff"
  },
  "description": {
    "ar": "دليل تنفيذ مساعد ذكاء اصطناعي للشركات: قاعدة معرفة، RAG، حدود الرد، تقييم الأسئلة، التحويل البشري، وحماية البيانات.",
    "en": "How to plan a grounded support AI with trusted knowledge, evaluation, safe refusal and escalation."
  },
  "intro": {
    "ar": "أخطر حاجة في مساعد خدمة عملاء إنه يجاوب بثقة على سعر أو سياسة غلط. البرومبت الحلو وحده مش بيحل المشكلة. محتاج مصادر معتمدة، طريقة تحديثها، ومعايير توضح إمتى المساعد يقول «مش متأكد» ويحوّل للموظف.",
    "en": "A polished chatbot tone cannot prevent a confident wrong answer about price or policy. Source governance, explicit fallback rules, evaluation and human ownership are the core engineering work."
  },
  "date": "2026-10-22",
  "minutes": 9,
  "relatedSolution": "laravel-agency-backend",
  "sections": [
    {
      "heading": {
        "ar": "ما مصادر الحقيقة؟",
        "en": "Define authoritative sources"
      },
      "body": {
        "ar": "ابدأ بملفات FAQ وسياسات وروابط خدمات وأسعار اعتمدتها الشركة بالفعل. لكل مستند مالك وتاريخ مراجعة. لو معلومة انتهت صلاحيتها لازم يقدر الفريق يعدلها قبل ما يتكرر الرد الغلط.",
        "en": "Start with business-approved FAQ, service descriptions, policies and prices. Record the owner and review date for each source. Retire stale information before it contaminates answers."
      },
      "checklist": {
        "ar": [
          "مصادر موثوقة",
          "مالك تحديث",
          "تاريخ مراجعة"
        ],
        "en": [
          "Approved sources",
          "Named owner",
          "Review date"
        ]
      }
    },
    {
      "heading": {
        "ar": "الاسترجاع ليس ضمانًا للصحة",
        "en": "Retrieval is not a guarantee"
      },
      "body": {
        "ar": "تقنيات RAG والبحث النصي ممكن تقلل التخمين لو اختيرت مقاطع مناسبة، لكن وجود نص في قاعدة المعرفة مش دليل إن الإجابة حتمًا صحيحة. اختبر أسئلة فيها أسماء منتجات متشابهة ومعلومات ناقصة وتضارب بين سياسة قديمة وجديدة.",
        "en": "Retrieval-augmented generation can ground responses, but a retrieved chunk does not guarantee correctness. Evaluate near-duplicate products, missing information, and conflicting old/new policies."
      }
    },
    {
      "heading": {
        "ar": "حدود الرد والتحويل البشري",
        "en": "Escalate high-risk decisions"
      },
      "body": {
        "ar": "حدد قائمة بما لا يرد المساعد عليه: تشخيص طبي، نصائح قانونية، تخفيض غير معتمد، وعد بموعد غير متاح، أو ادعاء إتمام دفع دون تأكيد من النظام. وفر تحويلًا لموظف مع ملخص وسياق قدر الحاجة فقط.",
        "en": "Create refusal/handoff rules for clinical diagnosis, legal advice, unapproved discounts, invented appointment slots and unverified payment success. Give staff a minimal useful conversation summary."
      }
    },
    {
      "heading": {
        "ar": "كيف تقيس الجودة؟",
        "en": "Build an evaluation set"
      },
      "body": {
        "ar": "كوّن 30 إلى 50 سؤالًا واقعيًا متنوعة: سهل، غامض، خارج النطاق، حساس، وسياسة قديمة. سجّل هل المساعد رد بمصدر صحيح أو رفض أو حوّل. أعِد التقييم عند تعديل قاعدة المعرفة أو النموذج.",
        "en": "Build a realistic evaluation set of common, ambiguous, out-of-scope, sensitive and outdated-policy questions. Track grounded answers, appropriate refusals and escalations; rerun after knowledge or model changes."
      }
    }
  ],
  "takeaway": {
    "ar": "استخدم AI لتقليل تكرار الأسئلة، مع مصدر معلومات ومراقبة وتحويل بشري، لا على أساس وعود إن المساعد يعرف كل شيء.",
    "en": "Treat AI as a governed support layer with evidence and human oversight, not an omniscient replacement for the team."
  }
},
{
  "slug": "laravel-api-integration-acceptance-checklist",
  "category": {
    "ar": "هندسة البرمجيات",
    "en": "Backend engineering"
  },
  "title": {
    "ar": "قبل ما تسلّم Laravel API للعميل: قائمة اختبار للـWebhook والـQueue والأخطاء",
    "en": "Laravel API handover checklist: webhooks, queues, contracts and failures"
  },
  "description": {
    "ar": "Checklist تقنية لتسليم API: عقود الطلب والاستجابة، idempotency، حدود المعاملات، الاختبارات، المراقبة وملاحظات النشر.",
    "en": "Engineering checklist for API contracts, idempotency, queued tasks, failure recovery, observability and handover."
  },
  "intro": {
    "ar": "التكامل بيشتغل عندنا محليًا مش دليل إنه جاهز Production. ماذا يحدث لو بوابة الدفع أرسلت نفس Webhook مرتين؟ أو الموظف أعاد الضغط بعد Timeout؟ قبل تسليم المشروع، لازم نختبر حدود الفشل اللي المستخدم هيشوفها فعلًا.",
    "en": "Works on my machine is not an acceptance test. What if the payment provider resends a webhook, the queue retries a job or a timeout leaves an external action uncertain? Test the operational boundaries before rollout."
  },
  "date": "2026-10-22",
  "minutes": 10,
  "relatedSolution": "laravel-agency-backend",
  "sections": [
    {
      "heading": {
        "ar": "العقد أولًا",
        "en": "Agree the API contract"
      },
      "body": {
        "ar": "وثّق الـEndpoint، شكل المدخلات، الصلاحيات، أخطاء التحقق، وتنسيق الرد عند نجاح أو فشل. العميل يحتاج يعرف هل 409 تعني تعارض بيانات أم طلب متكرر، وهل 422 خطأ حقول، وما المعلومات الآمنة التي تُعرض.",
        "en": "Specify endpoints, payloads, authorization, validation errors and success/error envelopes. Partners should distinguish conflicts from invalid input and understand which details can be displayed safely."
      },
      "checklist": {
        "ar": [
          "أمثلة JSON سليمة وخاطئة",
          "حدود صلاحيات",
          "نسخة التعاقد"
        ],
        "en": [
          "Valid and invalid JSON examples",
          "Authorization matrix",
          "Contract version"
        ]
      }
    },
    {
      "heading": {
        "ar": "Webhooks لازم تتحمل التكرار",
        "en": "Assume retries and duplicates"
      },
      "body": {
        "ar": "مزود الدفع أو الشحن ممكن يرسل الحدث أكثر من مرة. استخدم معرف حدث أو idempotency key مع قيد قاعدة بيانات، وحدد أين تنتهي المعاملة المحلية. لو النتيجة الخارجية غير معروفة، سجّل الحالة للمصالحة بدل ما تعتبرها فشلًا نهائيًا.",
        "en": "Providers may deliver events more than once. Use event IDs or idempotency keys backed by DB constraints, define local transaction boundaries and reconcile uncertain external outcomes rather than pretending exactly-once delivery."
      }
    },
    {
      "heading": {
        "ar": "الـQueue وسيناريوهات الفشل",
        "en": "Queues need recovery procedures"
      },
      "body": {
        "ar": "اختبر رسالة تفشل، إعادة المحاولة، مهمة بتستغرق وقت، Worker توقف، وارتداد الخدمة. لازم يكون في Visibility لمهام failed وطريقة إعادة المعالجة من غير إنشاء عمليات مكررة.",
        "en": "Test failed jobs, retries, slow tasks, stopped workers and provider outages. Keep failed-task visibility and a safe replay process instead of silently losing work."
      }
    },
    {
      "heading": {
        "ar": "القبول والتسليم",
        "en": "Acceptance and handover"
      },
      "body": {
        "ar": "وثّق Migration، ترتيب النشر، متغيرات البيئة بدون أسرار في Git، خطة Rollback، Dashboard مراقبة ونتائج الاختبارات. كل Ticket لها معايير قبول من قبل التطوير وبعده.",
        "en": "Deliver migrations, deploy order, environment prerequisites without committed secrets, rollback plan, monitoring and test evidence. Every ticket needs reviewable acceptance criteria."
      }
    }
  ],
  "takeaway": {
    "ar": "الـAPI الجيد ليس مجرد Response ناجح؛ هو واضح عند الفشل، قابل للمراجعة، ويمكن تسليمه لفريق آخر بثقة.",
    "en": "A production-grade API is understandable during failure, reviewable and maintainable by the next team."
  }
},

  {
    slug: "offline-vs-cloud-business-software",
    category: { ar: "اختيار النظام", en: "Software decisions" },
    title: { ar: "برنامج أوفلاين أم نظام سحابي؟ كيف تختار حسب طبيعة شغلك", en: "Offline vs cloud software: a decision guide for real operations" },
    description: { ar: "مقارنة تشغيلية بين البرامج المحلية والسحابية والهجينة: الإنترنت، تعدد الفروع، النسخ الاحتياطي، الترخيص والدعم.", en: "A practical comparison of local, cloud and hybrid business software covering connectivity, branches, backups, ownership and support." },
    intro: { ar: "لا يوجد نموذج استضافة هو الأفضل لكل الشركات. متجر يعمل على جهاز واحد بدون اتصال ثابت مختلف عن شركة موزعة على فروع وفِرق ميدانية. القرار الصحيح يبدأ بخريطة العمليات التي يجب أن تستمر عندما ينقطع الإنترنت، وليس بكلمة «أوفلاين» في الإعلان.", en: "There is no universally better hosting model. A single-counter business without stable connectivity is different from a multi-branch operation with remote staff. Start with the work that must continue during an outage—not with marketing labels." },
    date: "2026-10-12", minutes: 7, relatedSolution: "field-service-work-orders",
    sections: [
      { heading: { ar: "ماذا يعني أوفلاين فعليًا؟", en: "What does offline actually mean?" }, body: { ar: "اسأل المورد: هل أقدر أسجل عملية جديدة وأطبع مستندًا وأرجع لسجل العميل من غير إنترنت؟ وهل ده بيشتغل لو السيرفر الداخلي نفسه فصل؟ بعض الأنظمة تعرض شاشة سابقة فقط أثناء انقطاع الاتصال، وأخرى تعمل محليًا بالكامل. لازم تختبر الإجراءات لا الوصف.", en: "Ask the vendor to demonstrate creating a record, printing a document and retrieving a customer balance with the internet physically disconnected. A cached screen is not the same as offline writes. Also test what happens when the local server—not just the ISP—goes down." }, checklist: { ar: ["عملية إدخال وتعديل بدون شبكة", "حفظ آمن عند إغلاق مفاجئ", "نسخة احتياطية يمكن استرجاعها"], en: ["Real offline creation and updates", "Safe behavior after a sudden restart", "A backup you can actually restore"] } },
      { heading: { ar: "السحابة قوية في التزامن لكنها تعتمد على الوصول", en: "Cloud helps coordination but relies on access" }, body: { ar: "لو عندك أكثر من فرع أو إدارة محتاجة أرقامًا آنية، السحابة عادة تسهّل الوصول من أي مكان والتحديثات المركزية. لكن جودة الإنترنت واشتراك الخدمة وصلاحيات المستخدمين وتصدير البيانات كلها قرارات مالية وتشغيلية، مش تفاصيل تقنية ثانوية.", en: "For multi-branch businesses, central access and unified updates are compelling. But internet reliability, recurring fees, access controls and data export should be part of the total-cost comparison. Cloud software does not remove the need for an outage procedure." } },
      { heading: { ar: "الحل الهجين محتاج قواعد تزامن", en: "Hybrid means defining synchronization rules" }, body: { ar: "البرنامج اللي يعمل محليًا ويزامن مع سحابة عند عودة الاتصال يبدو مثاليًا، لكنه يضيف تحديات: لو فرعين عدّلوا نفس السجل، مَن تكسب نسخته؟ هل الأرصدة يمكن أن تتكرر؟ وأين تظهر الأخطاء؟ الحل الجيد يحدد مالك كل نوع من البيانات وسجل أحداث للمزامنة.", en: "A local-first system with cloud synchronization adds real complexity. If two devices edit one order, which version wins? Can a payment be duplicated? Good hybrid designs need ownership rules, conflict handling, idempotency and a visible sync error queue." }, checklist: { ar: ["قواعد منع التكرار", "حل التعارض وملكية السجل", "عرض حالات فشل المزامنة"], en: ["Duplicate prevention", "Explicit conflict resolution", "Visible failed-sync queue"] } },
      { heading: { ar: "قارن التكلفة الكاملة لا سعر الرخصة", en: "Compare lifetime cost, not sticker price" }, body: { ar: "الرخصة الدائمة قد تحتاج جهازًا أفضل ونسخًا احتياطيًا ودعمًا مدفوعًا. الاشتراك الشهري قد يشمل التحديثات لكنه يزيد التكلفة عبر سنوات. احسب 36 شهرًا تشمل التأسيس والتدريب والدعم والترقية وتعطل العمل المتوقع، ثم اختبر أهم خمس خطوات على كل بديل.", en: "A perpetual license can still require hardware, support and backup management. Subscriptions can include upgrades but accumulate over time. Model a three-year cost covering setup, training, maintenance, upgrades and downtime; then demo five business-critical tasks." } },
    ],
    takeaway: { ar: "لو العمليات لازم تستمر وقت الانقطاع، ابدأ باختبار أوفلاين حقيقي. لو الفروع تحتاج بيانات موحدة، قيّم السحابة أو الهجين بعد حساب التعقيد. لا تُشترِ على أساس كلمة تسويقية.", en: "If work must continue during outages, test actual offline transactions. If multiple sites need shared records, examine cloud or hybrid approaches while accounting for synchronization complexity." },
  },
  {
    slug: "custom-software-vs-ready-made",
    category: { ar: "قرارات الاستثمار", en: "Buying decisions" },
    title: { ar: "نظام جاهز أم تطوير خاص؟ أسئلة تساعدك تختار من غير تكلفة غلط", en: "Custom software vs off-the-shelf: nine questions before you buy" },
    description: { ar: "متى يكون البرنامج الجاهز كافيًا؟ ومتى يصبح التطوير الخاص أو التكامل بين الأنظمة قرارًا اقتصاديًا أفضل؟", en: "Know when standard software is sufficient, when configuration wins and when custom development or integration is justified." },
    intro: { ar: "فكرة إن «المبرمج هيعمل حاجة على مقاسي» جذابة، لكن تخصيص كل شيء له تكلفة مستمرة في الاختبار والتحديث والدعم. في المقابل، فرض نظام جاهز على عملية مختلفة فعلًا قد يخلق أعمالًا يدوية أكثر. السؤال مش جاهز ولا خاص فقط؛ أحيانًا أفضل إجابة هي نظام جاهز مع ربط واحد صغير.", en: "Building everything yourself sounds flexible, but custom software also brings testing, upgrades and support responsibilities. Forcing a generic tool onto a truly unusual process can be equally costly. Often the best answer is an existing product plus one targeted integration." },
    date:"2026-10-12", minutes:8, relatedSolution:"wholesale-distribution-operations",
    sections:[
      {heading:{ar:"ابدأ بسير العمل لا قائمة المميزات",en:"Start with workflows, not a feature wish list"},body:{ar:"اكتب أهم خمس معاملات يومية: طلب جديد، تعديل، موافقة، تسليم، تحصيل. لكل معاملة حدد مَن يبدأها، والمستند الناتج، وأين تقع الأخطاء اليوم. هذه الصورة تكشف هل المشكلة نقص وظيفة أم ضعف التزام الفريق بالطريقة الحالية.",en:"List the five transactions that matter most, the employee responsible, the resulting document and the failure mode today. You will often discover that training or configuration fixes the problem without introducing a new codebase."},checklist:{ar:["من المسؤول عن كل خطوة؟","ما الخطوة التي تضيع فيها البيانات؟","ما تكلفة الخطأ أو التأخير؟"],en:["Who owns each step?","Where does information get lost?","What does each exception cost?"]}},
      {heading:{ar:"احسب تكلفة التخصيص التي لا تظهر في عرض السعر",en:"Budget for maintenance, not just launch"},body:{ar:"المقارنة لا تنتهي عند تكلفة التطوير الأولى. اسأل مَن سيصلح الأعطال بعد سنة، كيف سنحدث النظام عند تغير خدمة خارجية، وكيف سنصدّر البيانات لو تغير المورد. التحديثات الأمنية والنسخ الاحتياطي والتدريب أجزاء من تكلفة الملكية.",en:"The first quotation ignores future changes to third-party APIs, security patches, deployment environments and staff training. Ask who owns the code and documentation, how data is exported and what the update process costs after the warranty period."}},
      {heading:{ar:"اختبر إمكانية التهيئة والتكامل قبل البناء",en:"Exhaust configuration and integration first"},body:{ar:"بعض الأدوات الجاهزة تدعم حقولًا خاصة وقواعد عمل وواجهات API. جرب تنفيذ السيناريو الأساسي بدون أي تعديل برمجي، ثم جرّب تكاملًا محدودًا. إذا بقيت فجوة مؤثرة يمكن وصفها وقياسها، وقتها التطوير الخاص يصبح قرارًا مدروسًا.",en:"Evaluate configurable fields, permission rules, exports and APIs before replacing an established system. A single integration can remove duplicate entry while preserving familiar accounting and inventory features."},checklist:{ar:["هل النظام الحالي يملك API موثقًا؟","هل يمكن استيراد التاريخ القديم؟","ما أهم قاعدة عمل لا يستطيع النظام الجاهز تنفيذها؟"],en:["Does the current tool have documented APIs?","Can historical data be migrated?","Which critical business rule remains unsupported?"]}},
      {heading:{ar:"ضع اختبار قبول قبل التوقيع",en:"Define acceptance before signing"},body:{ar:"سواء الحل جاهز أو مخصص، اكتب ثلاثة اختبارات واقعية ببيانات وهمية: طلب كامل، إلغاء/تراجع، وصلاحيات مستخدم مختلف. عدم القدرة على إجراء الاختبار قبل الدفع إشارة خطر أهم من عدد المميزات في البروشور.",en:"Run three representative acceptance tests with synthetic data: a full happy path, a cancellation or reversal, and a permission boundary. If the vendor cannot demonstrate those workflows, a long feature list is not assurance."}},
    ],
    takeaway:{ar:"ابدأ بالجاهز لو يغطي 80% من العمليات المهمة. لو الفجوة في تبادل البيانات اختبر التكامل. التطوير الخاص يكون منطقيًا عندما تملك متطلبًا تشغيليًا جوهريًا لا يمكن تلبيته أو تهيئته بتكلفة مقبولة.",en:"Use standard software when it covers the core work. Integrate when data handoff is the gap. Commission custom development only around a high-value, clearly documented difference."},
  },
  {
    slug:"repair-center-software-checklist",
    category:{ar:"مراكز الصيانة",en:"Repair operations"},
    title:{ar:"قبل شراء برنامج مركز صيانة: قائمة فحص من الاستلام للضمان",en:"Repair workshop software: the intake-to-warranty checklist"},
    description:{ar:"أسئلة وتفاصيل عملية لمراكز صيانة الموبايل والأجهزة: التذاكر والتشخيص والموافقات وقطع الغيار والضمان.",en:"A repair center buyer's checklist covering intake tickets, diagnostics, estimates, parts, pickup and warranty records."},
    intro:{ar:"كتير من البرامج تقدر تطبع فاتورة، لكن الفرق الحقيقي بيظهر لما العميل يسأل: «الجهاز وصل لفين؟» بعد أربعة أيام. قبل ما تغيّر نظامك، امشِ على طلب صيانة حقيقي من الباب للباب، وشوف أين تختفي المعلومات.",en:"Plenty of applications print invoices. The real test is answering a customer asking where their device is after four days. Walk through one complete repair case and note exactly where information leaves the system."},
    date:"2026-10-12",minutes:6,relatedSolution:"maintenance-workshop-management",
    sections:[
      {heading:{ar:"الاستلام: وثيقة تحمي الطرفين",en:"Intake protects the customer and the workshop"},body:{ar:"سجّل موديل الجهاز ورقمه التسلسلي، العيوب الظاهرة، الملحقات، ومشكلة العميل بصياغته هو. الإيصال لازم يحمل رقم تذكرة وسياسة مبدئية للتشخيص والمدة، بدل ورقة عليها اسم ورقم فقط.",en:"Capture device model, serial number, visible condition, accessories and the customer's reported fault. Issue a numbered receipt and clarify diagnosis expectations before anyone begins work."},checklist:{ar:["سجل حالة الجهاز والملحقات", "رقم تذكرة يمكن البحث عنه", "موافقة على الشروط الأساسية"],en:["Condition and accessory checklist","Searchable ticket number","Documented intake terms"]}},
      {heading:{ar:"التشخيص والتسعير",en:"Diagnosis and approval"},body:{ar:"فرّق بين طلب في انتظار التشخيص وطلب ينتظر موافقة العميل على سعر وقطعة غيار. لا تجعل حالة «قيد الإصلاح» تغطي كل شيء؛ هذا يجعل متابعة التأخير مستحيلة. وفّر تاريخ القرار ومَن وافق عليه.",en:"Separate diagnosis from estimate approval. One generic 'in progress' status hides the reason for delay. Record the estimate, decision, approver and any changes to the repair plan."}},
      {heading:{ar:"الفني وقطع الغيار والاختبار",en:"Parts, technician assignment and quality checks"},body:{ar:"لا يكفي أن تعرف مين الفني؛ المهم ماذا جُرب، وما القطعة المستخدمة، وهل نجح الاختبار النهائي. بعض المراكز تحتاج مخزونًا بسيطًا فقط، فلا تشتري ERP ضخمًا إذا متابعة القطع الأساسية تكفي.",en:"Record the technician, attempted fixes, used parts and final quality checks. A small inventory link can be enough—avoid a heavyweight ERP when the shop only needs reliable parts attribution."}},
      {heading:{ar:"التسليم والضمان",en:"Handover and warranty"},body:{ar:"أظهر تاريخ التسليم ورقم المستلم ومدة الضمان ونطاقه وأسباب الاستثناءات بوضوح، مع سجل الشكاوى التي تعود لنفس التذكرة. اعمل تدريبًا قصيرًا للاستقبال قبل إطلاق أي نظام جديد.",en:"Record collection details, warranty terms and repeat faults against the original ticket. Train front-desk staff on the actual workflow before rollout; correct use matters more than a feature comparison chart."}},
    ],
    takeaway:{ar:"جرّب البرنامج على خمس حالات: استلام، تشخيص، انتظار موافقة، تسليم، وعودة داخل الضمان. لو برنامجك الحالي ينجح فيها، قد يكون التدريب أفضل من الاستبدال.",en:"Test five cases: intake, diagnosis, approval pending, collection and warranty return. If your current software handles them, improving usage may beat a replacement."},
  },
  {
    slug:"clinic-booking-system-requirements",
    category:{ar:"حجوزات",en:"Scheduling"},
    title:{ar:"مواصفات نظام حجز عيادات يقلل تضارب المواعيد",en:"Clinic booking requirements: avoid double-bookings and missed handoffs"},
    description:{ar:"كيفية تحديد مدة الخدمة والسعة والتأكيد والإلغاء والتذكيرات والصلاحيات قبل اختيار برنامج حجوزات.",en:"Scope time slots, buffers, confirmation states, cancellations, reminders and staff permissions before selecting appointment software."},
    intro:{ar:"قبل عرض أنظمة الحجوزات على العيادة، لازم نفصل بين «طلب موعد» و«موعد مؤكد». مجرد تقويم جميل مش هيحل مشكلة ضغط الاستقبال لو قواعد الحجز والتأكيد مختلفة بين الموظفين.",en:"Before shopping for booking software, separate a requested slot from a confirmed appointment. A neat calendar cannot fix inconsistent confirmation rules at reception."},
    date:"2026-10-12",minutes:6,relatedSolution:"clinic-appointments-operations",
    sections:[
      {heading:{ar:"احسب السعة الواقعية للطبيب",en:"Model real capacity"},body:{ar:"كل خدمة لها مدة مختلفة، وقد تحتاج وقتًا للتعقيم أو تجهيز الغرفة. احسب زمن الخدمة مع فواصل الأمان والإجازات، ووضح هل يمكن لأكثر من موظف حجز نفس الفترة.",en:"Different services take different lengths of time and may need buffers between visits. Model holidays, room constraints and concurrent receptionists before making slots public."},checklist:{ar:["مدد مختلفة للخدمات","فواصل بين المواعيد","منع الحجز المكرر"],en:["Service-specific durations","Buffers and breaks","Concurrent booking protection"]}},
      {heading:{ar:"ارسم حالات الحجز والتأكيد",en:"Use explicit appointment states"},body:{ar:"استخدم حالات واضحة: طلب جديد، انتظار رد، مؤكد، حضر، اعتذر، أو أعيدت جدولته. كل انتقال له مسؤول ووقت. بذلك تعرف هل المشكلة في التسويق أم التأكيد أم الحضور.",en:"Use requested, pending confirmation, confirmed, attended, canceled and rescheduled states. Every transition should identify the responsible actor and time so bottlenecks are visible."}},
      {heading:{ar:"التذكيرات وموافقة العميل",en:"Reminders and patient consent"},body:{ar:"ليس كل مريض يريد رسائل آلية. اجعل قناة التواصل واختيار التذكير واضحين، ولا تضع تفاصيل طبية حساسة داخل رسالة قابلة للظهور على شاشة هاتف الآخرين.",en:"Not everyone wants automated messaging. Capture contact preferences and avoid sending sensitive medical details in notification previews. Review provider permissions and applicable privacy requirements."}},
      {heading:{ar:"اختبر يومًا مزدحمًا قبل الإطلاق",en:"Test a fully booked day"},body:{ar:"اختبر موظفين يحجزان في اللحظة نفسها، وطبيبًا يتأخر، وحالة إلغاء قبل الموعد، وعميلًا يُعاد حجزه. إذا نجحت هذه الحالات، تبدأ وقتها بتفعيل صفحة الحجز العامة.",en:"Simulate two receptionists booking simultaneously, a late-running provider, a last-minute cancellation and a reschedule. Only then expose public self-booking if it suits the operation."}},
    ],
    takeaway:{ar:"المعيار الحقيقي مش عدد صفحات النظام؛ المعيار هل كل موعد له حالة واضحة وسعة صحيحة وخطوة متابعة مسؤولة عنها موظف؟",en:"The key criterion is not feature count: it is accurate capacity, unambiguous status and a named owner for every follow-up."},
  },
  {
    slug:"laravel-development-agency-partner-checklist",
    category:{ar:"شراكات تقنية",en:"Engineering partnerships"},
    title:{ar:"إزاي تختار شريك Laravel White Label بدون ما تخاطر بعميلك؟",en:"How agencies can vet a white-label Laravel development partner"},
    description:{ar:"أسئلة حول الملكية الفكرية والـNDA ومراجعة الكود والأمان والتسليم والسعة الشهرية لشركات التطوير.",en:"Evaluate backend delivery partners on scope, confidentiality, code quality, deployment ownership and a paid pilot."},
    intro:{ar:"الوكالة لما تستعين بفريق خارجي مش بتشتري ساعات فقط؛ هي بتخاطر باسمها قدام العميل النهائي. علشان كده الاختيار يبدأ بعقد ونظام مراجعة واتصالات منظم، مش بمقارنة سعر الساعة بس.",en:"A digital agency buying external engineering capacity is lending its reputation to another team's work. The decision should be based on reviewability, client boundaries and operating discipline—not hourly rate alone."},
    date:"2026-10-12",minutes:8,relatedSolution:"laravel-agency-backend",
    sections:[
      {heading:{ar:"ابدأ بمهمة مدفوعة صغيرة يمكن الحكم عليها",en:"Buy a narrowly scoped pilot first"},body:{ar:"اختر مهمة فيها منطق أعمال واختبار واضح، مثل API مع حالات فشل معروفة. اتفق على مخرجات وتوثيق ومراجعة. المشروع التجريبي المجاني عادة مش اختبار واقعي لطريقة التنفيذ، والالتزام الكبير مباشرة مخاطرة للطرفين.",en:"Select a pilot with measurable acceptance criteria, such as one API endpoint including validation and failure cases. Pay for the work, request tests and a handover, and use the outcome to judge whether monthly capacity makes sense."},checklist:{ar:["مواصفات قبول مكتوبة", "مراجعة Pull Request", "تقرير اختبار وتسليم"],en:["Written acceptance criteria","Reviewable pull request","Test notes and handover"]}},
      {heading:{ar:"حدد حدود White Label والعميل النهائي",en:"Protect end-client ownership"},body:{ar:"مَن يشارك في مكالمات العميل؟ هل الفريق يظهر باسم الوكالة؟ هل يمكن الاتصال المباشر؟ اتفق على السرية وملكية الكود والبيانات وعدم الالتفاف على الوكالة كتابةً قبل مشاركة أي ملفات حساسة.",en:"Document whether engineers join client calls, whose brand they represent, who can contact the end client and how ownership and confidentiality are handled. Avoid assuming an NDA automatically settles IP and non-solicitation terms."}},
      {heading:{ar:"سؤال مهم: مَن يتحمل مسؤولية الإنتاج؟",en:"Clarify production responsibility"},body:{ar:"الـBackend مش كود فقط. لازم يوجد تعريف لمن يجهز البيئة ويتابع المراقبة ويوافق على النشر ويعالج الحوادث. عدم تحديد المسؤوليات يجعل الطرفين يعتقد أن الطرف الآخر سيتولى المشاكل.",en:"Deployment, rollback, monitoring, incident response and database changes need explicit owners. Technical delivery fails at handoffs as often as in implementation."}},
      {heading:{ar:"احسب سعة الفريق وشروط التجديد",en:"Define capacity and renewal terms"},body:{ar:"عقد 80 ساعة شهريًا يختلف عن «اعمل أي حاجة». اكتب حجم السعة، أولوية المهام، زمن الاستجابة المتوقع، شروط توقف المشروع، وآلية التغيير قبل أن تظهر أول أزمة.",en:"A monthly retainer should state reserved capacity, backlog priority, communication cadence, escalation rules and notice period. 'Unlimited development' is an expectation problem disguised as a price."}},
    ],
    takeaway:{ar:"شريك التطوير الجيد هو اللي يخلّي الوكالة تراجع الكود وتفهم التقدم وتسلّم العميل من غير مفاجآت. اختبر ده في Pilot قبل عقد طويل.",en:"A strong delivery partner gives your agency visibility into progress and control over client delivery. Verify it with a paid pilot before a longer contract."},
  },
  {
    slug:"ecommerce-integration-errors-webhooks",
    category:{ar:"تكاملات التجارة",en:"E-commerce integration"},
    title:{ar:"ليه حالة الأوردر بتتلخبط؟ دليل Webhooks وربط الشحن والدفع",en:"Why e-commerce order statuses break: payments, webhooks and carriers"},
    description:{ar:"شرح عملي لأسباب عدم تزامن حالات الطلب بين المتجر والدفع والشحن وكيف تختبر التكامل قبل التشغيل.",en:"Practical reliability patterns for payment webhooks, shipping events, retries, duplicate messages and reconciliation."},
    intro:{ar:"ممكن العميل يدفع بنجاح، لكن المتجر يفضل مكتوب فيه «في انتظار الدفع». ممكن الشحنة تتسلّم وشاشة خدمة العملاء تفضل «خرج للتوزيع». السبب غالبًا مش تصميم الواجهة؛ السبب رسائل تكامل ضاعت أو وصلت مكررة أو تغير ترتيبها.",en:"A customer may pay successfully while the store still says 'pending payment'. A delivered parcel may still show 'out for delivery'. These are often integration problems caused by missing, duplicate or out-of-order events."},
    date:"2026-10-12",minutes:8,relatedSolution:"ecommerce-order-operations",
    sections:[
      {heading:{ar:"لا تعتمد على حدث واحد فقط",en:"Treat incoming events as signals, not blind commands"},body:{ar:"الـWebhook إشعار قد يصل أكثر من مرة وقد يتأخر. تحقق من التوقيع ومصدر الرسالة، ثم خزّن معرف الحدث وامنع تنفيذه مرتين. وفي العمليات المالية، راجع الحالة النهائية من مزود الدفع عند الحاجة.",en:"Webhooks can arrive late or more than once. Verify their signature, store unique event identifiers and make handlers idempotent. For financially sensitive transitions, reconcile with the payment provider's authoritative status."},checklist:{ar:["التحقق من توقيع الرسالة", "Idempotency لكل حدث", "إعادة المحاولة مع حدود واضحة"],en:["Signature verification","Idempotent event handling","Bounded retries and alerting"]}},
      {heading:{ar:"ابنِ خريطة حالات موحدة",en:"Define one order state machine"},body:{ar:"لا تخلط بين «تم الدفع» و«تم الشحن»؛ هما مرحلتان منفصلتان. صمّم الحالات المسموح الانتقال بينها، ومنع العودة تلقائيًا لحالة أقدم لو وصل حدث متأخر.",en:"Payment state and fulfillment state should be modeled independently. Document allowed transitions and refuse a stale event that would incorrectly regress a delivered order."}},
      {heading:{ar:"اعمل قائمة استثناءات بشرية",en:"Build an exception queue"},body:{ar:"بعض المشاكل ما تتحلش بإعادة إرسال آلية: عنوان ناقص، رقم غير صحيح، تعارض كمية أو رفض توصيل. هنا لازم تذكرة واضحة لموظف المتابعة مع سبب ووقت ومسؤول بدل تركها في Logs.",en:"Not every issue is solved by retries. Invalid addresses, stock discrepancies and carrier exceptions need a visible human queue with reason, age and accountable owner."}},
      {heading:{ar:"التسوية اليومية أهم من أجمل Dashboard",en:"Daily reconciliation beats polished dashboards"},body:{ar:"قارن إجمالي المدفوعات والطلبات وحالات الشحن بشكل دوري، واطلع اختلافات تحتاج متابعة. الدقة المالية والتشغيلية أهم من تقارير جميلة على بيانات غير متطابقة.",en:"Reconcile payment captures, store orders and shipping outcomes daily. A simple discrepancy report can be more useful than an elaborate dashboard built on inconsistent data."}},
    ],
    takeaway:{ar:"ابدأ بقياس عدد الحالات غير المتطابقة ووقت إصلاحها. ثم أصلح مسار الأحداث وإعادة المحاولة والتسوية قبل إضافة أي أتمتة تسويقية جديدة.",en:"Measure mismatched orders and resolution time before adding features. Fix event handling, retries and reconciliation first."},
  },
  {
    slug:"training-center-management-features",
    category:{ar:"التدريب والتعليم",en:"Education operations"},
    title:{ar:"برنامج إدارة مركز تدريب: 6 احتياجات أهم من منصة كبيرة",en:"Training center management: six essentials before buying an LMS"},
    description:{ar:"المجموعات والحضور والأقساط والجداول والمدربين والتقارير: إيه اللي مركز التدريب محتاجه أولًا؟",en:"Cohorts, attendance, payments, trainer schedules and reporting: practical priorities for an academy management system."},
    intro:{ar:"مركز تدريب لسه بيبدأ مش محتاج بالضرورة منصة تعليمية ضخمة. أحيانًا جدول مضبوط وكشف حضور وتحصيل أقساط يحل مشكلة أكثر إلحاحًا من بناء فيديوهات واختبارات وشهادات تلقائية.",en:"A growing training center does not necessarily need a large learning management system. Accurate cohorts, attendance and fee tracking may solve more urgent problems than video hosting and automated certificates."},
    date:"2026-10-12",minutes:6,relatedSolution:"training-centers-management",
    sections:[
      {heading:{ar:"ملف المتدرب والمجموعة",en:"Keep enrollment and cohorts separate"},body:{ar:"المتدرب قد يشترك في أكثر من دورة، والدورة قد تُعاد في أكثر من مجموعة. صمم البيانات بحيث تكون لكل مشاركة حالة وتاريخ ورسوم، بدل تكرار اسم المتدرب في ملفات منفصلة.",en:"One learner may join several courses, and one course can have multiple cohorts. Model enrollments separately from the learner profile so attendance and payments remain correct when cohorts change."}},
      {heading:{ar:"الحضور لا ينفصل عن جدول الحصص",en:"Link attendance to actual sessions"},body:{ar:"كلمة «حضر 8 حصص» غير كافية لو تم تغيير الجدول أو تعويض حصة. سجّل جلسات حقيقية بمدرب ووقت وقاعة، واجعل كشف الحضور مرتبطًا بكل جلسة.",en:"A raw attendance count is hard to audit when sessions move or are made up. Record actual sessions with trainer, time and location, then connect attendance to each session."}},
      {heading:{ar:"الأقساط والمبالغ المتأخرة",en:"Installments and overdue balances"},body:{ar:"اكتب لكل اشتراك جدولًا واضحًا بالمستحق والمدفوع والمتبقي، وسجّل سند التحصيل وتاريخه. لا تجعل موظف الاستقبال يغير الرصيد يدويًا من غير أثر.",en:"Track scheduled installments, received amounts and remaining balance with a date and receipt reference. Avoid unexplained manual balance edits."},checklist:{ar:["رصيد افتتاحي ومبالغ مستحقة", "سجل تحصيل غير قابل للمحو", "صلاحيات للتعديل والاسترجاع"],en:["Balances and due dates","Traceable receipts","Restricted reversals and corrections"]}},
      {heading:{ar:"متى تحتاج LMS؟",en:"When does an LMS become necessary?"},body:{ar:"لو فيه محتوى يُدرس ذاتيًا واختبارات وشهادات ومسارات تعليمية، منصة LMS لها معنى. لكن لو النشاط حصص حضورية، اجعل إدارة الجداول والتحصيل تعمل أولًا، ثم قرر هل دمج منصة محتوى أرخص من بنائها.",en:"If learning is self-paced with assessments and certificates, an LMS adds value. For instructor-led training, operational scheduling and billing may need priority. Integrating a ready LMS can be preferable to building one."}},
    ],
    takeaway:{ar:"ابدأ بمجموعتين حقيقيتين، وحاول تطابق كشف الحضور والتحصيل نهاية الأسبوع. إذا نجحت البيانات، وقتها فكر في توسيع النظام.",en:"Pilot two real cohorts and reconcile attendance and payments at week-end. Expand only after the underlying records are trustworthy."},
  },
];

export function getInsight(slug: string) {
  return insights.find((article) => article.slug === slug);
}
