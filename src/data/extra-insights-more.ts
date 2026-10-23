import type { InsightArticle } from "@/data/insights";

export const extraInsightsMore: InsightArticle[] = [
  {
    "slug": "pos-inventory-small-retail-business-guide",
    "category": {
      "ar": "الكاشير والمخزون",
      "en": "Retail POS and inventory"
    },
    "title": {
      "ar": "بتبيع كويس والمخزون مش مظبوط؟ 8 أسئلة قبل شراء برنامج كاشير",
      "en": "Sales look good but stock never matches? Eight POS questions to ask"
    },
    "description": {
      "ar": "قبل اختيار نظام كاشير ومخزون لمحل أو سلسلة فروع: الجرد، المرتجعات، الباركود، التوريد، الصلاحيات، الأوفلاين، التقارير والتكاليف.",
      "en": "Choose a POS and inventory system around stock accuracy, returns, barcode workflows, offline capability, permissions and actual business constraints."
    },
    "intro": {
      "ar": "صاحب المحل يشوف مبيعات طول اليوم، ولما يعد البضاعة يلاقي عجز مش مفهوم. منتج اترد ومترجعش للمخزن، موظف عدّل سعر من غير سبب، وفرع بيبيع من كمية قديمة. مشكلتك هنا مش شكل شاشة الكاشير؛ المشكلة في حركة مخزون مفيش أثر واضح لها. قبل ما تشتري رخصة سنوية أو تطلب نظام خاص، جاوب على أسئلة التشغيل الحقيقية.",
      "en": "Busy tills can hide inventory losses. Untracked returns, unexplained adjustments and mismatched branch balances do not disappear with a prettier dashboard. Evaluate the real stock movement and audit trail before buying a POS."
    },
    "date": "2026-10-23",
    "minutes": 9,
    "relatedSolution": "wholesale-distribution-operations",
    "relatedService": "software-development",
    "sections": [
      {
        "heading": {
          "ar": "حدد نقطة الحقيقة للمخزون",
          "en": "Choose one authoritative stock ledger"
        },
        "body": {
          "ar": "هل الرصيد بيتحسب من حركة بيع وشراء ومرتجع وتسوية وجرد، ولا بيتكتب رقم يدويًا؟ كل حركة لازم يكون لها نوع وسبب وموظف ووقت. لو شغال بأكثر من فرع، النقل بين المخازن لازم يظهر كخروج من مكان ودخول للتاني، مش مجرد طرح رقم.\n\nسجل فاتورة بيع، مرتجع جزئي، تحويل مخزن، وفرق جرد قبل اختيار المورد. لو البرنامج مش قادر يطلع أثر كل حركة، العجز هيفضل لغز.",
          "en": "Stock should be explained by auditable transactions: purchase, sale, return, transfer, damage and stock count. Multi-branch transfers must have both source and destination legs.\n\nTest a sale, partial return, inter-branch transfer and stock adjustment before choosing the vendor."
        },
        "checklist": {
          "ar": [
            "سجل حركة غير قابل للمحو",
            "أسباب التعديل",
            "جرد واختلافات"
          ],
          "en": [
            "Immutable movement trail",
            "Adjustment reasons",
            "Stock count discrepancies"
          ]
        }
      },
      {
        "heading": {
          "ar": "اختبر الباركود والوحدات والباكدجات",
          "en": "Test barcodes, units and bundles"
        },
        "body": {
          "ar": "الصنف الواحد ممكن ييجي بالكرتونة ويتباع بالقطعة. في محلات تانية نفس المنتج له لون ومقاس، أو فيه باكدج مجمع. اطلب تجربة عملية لشراء 2 كرتونة وبيع 3 قطع وترجيع قطعة؛ لازم الرصيد والتكلفة يفضلوا متسقين.\n\nلو عندك تواريخ صلاحية أو تشغيلات إنتاج، ده يغيّر نوع النظام المطلوب. ما تدفعش في إضافات عامة مش بتعالج الحالات عندك.",
          "en": "One SKU can arrive by carton and sell by unit; others have size, color or bundle variants. Demand a real demo: purchase cartons, sell individual units and return one.\n\nExpiry, lot tracking and serial numbers fundamentally change the scope. Specify these requirements before comparing prices."
        }
      },
      {
        "heading": {
          "ar": "المرتجعات والخصومات أخطر من البيع العادي",
          "en": "Returns and discounts need proper control"
        },
        "body": {
          "ar": "لازم تفرق بين بيع مكتمل، مرتجع نقدي، استبدال، وخصم صلاحية. دور المدير يختلف عن صلاحية الكاشير في تعديل الأسعار أو إلغاء فواتير. اطلب Audit Log بسيط يبين مين عمل إيه من غير ما يفضح بيانات العملاء لكل الموظفين.\n\nاقفل اليوم بتقرير مبيعات نقدي/إلكتروني، فرق الصندوق، والمرتجعات؛ ده أهم من عدد الرسوم في شاشة التحليلات.",
          "en": "Refunds, exchanges and voided sales need clear workflows and roles. Cashiers should not silently rewrite finalized invoices; managers can approve exceptions with audit records.\n\nReconcile till cash, electronic settlements, refunds and discrepancies at each close."
        }
      },
      {
        "heading": {
          "ar": "الأوفلاين مش ميزة بتتكتب في بروشور",
          "en": "Offline selling needs a failure plan"
        },
        "body": {
          "ar": "لو الإنترنت قطع والعميل واقف على الكاشير، إيه اللي هيحصل؟ لو البرنامج بيدعم أوفلاين لازم تعرف عمليات الدفع المسموحة، الحد الأدنى من البيانات المحلية، وكيفية مزامنة المخزون من غير تكرار فاتورة أو بيع كمية انتهت في فرع تاني.\n\nاختبر قطع الشبكة أثناء بيع واستعادة الشبكة في وجود عمليتين متزامنتين. كلمة Offline لوحدها مش ضمان.",
          "en": "If connectivity fails mid-sale, clarify exactly what remains safe: supported payment types, local data storage, conflict handling and sync replay. An offline badge means little without testing duplicate invoice protection and overselling risks."
        }
      },
      {
        "heading": {
          "ar": "خد قرار الشراء بالسيناريو مش قائمة الميزات",
          "en": "Buy by scenarios, not feature-count"
        },
        "body": {
          "ar": "قبل التنفيذ اطلب تجربة: يوم بيع عادي، تسوية جرد، استبدال، خصم بصلاحية مدير، واستلام مورد. اسأل عن ترحيل البيانات والنسخ الاحتياطي والدعم وتكلفة الفروع والأجهزة.\n\nمافكس تقدر تراجع نظام الكاشير الحالي أو تربطه بالمخزون والتقارير بدل استبداله بالكامل. ابعت نوع نشاطك وعدد الأصناف والفروع وأكبر مشكلة بتظهر آخر الشهر ونحدد الاختبار الأول.",
          "en": "Require an acceptance demo of daily sales, stock counts, exchange, manager-approved discount and supplier receipt. Evaluate migration, backups, branch fees and support.\n\nMavvix can evaluate your current POS, integration gaps and reporting. Share your industry, SKU count, branches and the reconciliation problem to define the next practical step."
        },
        "checklist": {
          "ar": [
            "5 حالات اختبار واقعية",
            "تصدير بيانات كامل",
            "تكلفة تشغيل سنوية واضحة"
          ],
          "en": [
            "Five real-world tests",
            "Data export route",
            "True annual operating cost"
          ]
        }
      }
    ],
    "takeaway": {
      "ar": "لو الرصيد مش بيتفسّر بحركات واضحة، حتى أكبر POS مش هيمنع العجز. ابدأ بتعريف حركة الصنف وحق التصحيح، وبعدها نقرر معاك هل نضبط برنامجك الحالي ولا نحتاج نظام متخصص.",
      "en": "An explainable stock ledger and controlled adjustments matter more than the POS feature list. Mavvix can help assess whether your existing system needs configuration, an integration or targeted development."
    }
  },
  {
    "slug": "company-website-no-leads-landing-page-fix",
    "category": {
      "ar": "مواقع الشركات والتحويل",
      "en": "Business websites and conversion"
    },
    "title": {
      "ar": "موقع شركتك شكله حلو ومفيش عملاء؟ 7 أسباب بتضيّع الاستفسارات",
      "en": "Your business website looks good but generates no leads? Seven places to look"
    },
    "description": {
      "ar": "دليل تحسين موقع شركة في مصر: أول شاشة، الرسالة، صفحات الخدمات، إثبات الثقة، الهاتف، النموذج، واتساب وGA4.",
      "en": "A company website conversion guide covering offer clarity, service pages, mobile UX, proof, lead capture and accountable measurement."
    },
    "intro": {
      "ar": "دفعت في موقع جديد، والصور نظيفة والألوان متناسقة، لكن التليفون مش بيرن. المشكلة غالبًا إن الزائر في أول 5 ثواني مش عارف أنت بتحل مشكلة إيه، أو بيقرأ كلام عام يشبه أي شركة، أو بيملأ نموذج محدش بيستلمه. الموقع مش معرض أعمال؛ لازم يساعد عميل مناسب ياخد خطوة واضحة.",
      "en": "A polished website can still fail commercially. Visitors may not know what you solve, service pages may read like generic agency copy, or a form may never reach a person. A useful site moves the right buyer from a specific problem to a verifiable next action."
    },
    "date": "2026-10-23",
    "minutes": 9,
    "relatedSolution": "laravel-agency-backend",
    "relatedService": "business-websites",
    "sections": [
      {
        "heading": {
          "ar": "أول شاشة: مين العميل وإيه المشكلة؟",
          "en": "Make the first screen specific"
        },
        "body": {
          "ar": "عنوان «نقدم حلول مبتكرة» ما بيقولش حاجة. الأفضل «تستقبل حجوزات على واتساب والطلبات بتضيع؟ نربطها بجدول ومسؤول متابعة». كل خدمة لها عميل وسياق مختلف، فلا تحط ست خدمات في جملة واحدة وتنهي الحوار.\n\nاختبر العنوان مع عميل من السوق المستهدف: هل يقدر يقول أنت بتقدم إيه وله مين من غير ما يفتح باقي الصفحات؟ لو الإجابة لا، ابدأ بإعادة كتابة الرسالة.",
          "en": "‘Innovative digital solutions’ is not a customer problem. State the audience, operational pain and an outcome the team can verify. Test whether a prospect understands the offer without scrolling."
        }
      },
      {
        "heading": {
          "ar": "صفحة لكل خدمة بنطاق ومخرجات فعلية",
          "en": "Give each service a useful buyer page"
        },
        "body": {
          "ar": "صفحة الخدمة لازم تجاوب: مين المناسب، إيه الأعطال اللي بتحصل دلوقتي، إزاي هنغيّر المسار، هتستلم إيه، إيه المطلوب منك، وإمتى يبدأ التسليم. صور الأنظمة لازم تخدم شرح الرحلة؛ بلاش صور مكتب عام مكررة أو إحصائيات نجاح من غير إثبات.\n\nاربط من كل صفحة بمقال يشرح الاعتراض الشائع عند العميل، وبنموذج يحمل اسم الخدمة بدل ما يبدأ الزائر من الصفر.",
          "en": "Each service page should cover audience, symptoms, implementation journey, deliverables, inputs and next steps. Use relevant visuals and evidence you can substantiate. Link directly to a related guide and a service-prefilled inquiry."
        }
      },
      {
        "heading": {
          "ar": "النموذج اللي مش بيتبعت أغلى خطأ",
          "en": "A beautiful form is worthless if no one receives the lead"
        },
        "body": {
          "ar": "جرب بنفسك من موبايل آخر: املأ البيانات واضغط إرسال، هل اتسجل طلب في نظام محفوظ؟ هل الموظف وصله تنبيه؟ هل ظهر للزائر لو فيه فشل؟ فتح واتساب أو تطبيق بريد لا يعني إن العميل ضغط إرسال فيه.\n\nلو هتستخدم واتساب كقناة رئيسية، وضّح «افتح الرسالة وأرسلها» بدل رسالة نجاح توهم العميل إن الطلب اتسجل.",
          "en": "Test from a second device: submit the form, verify durable storage, staff notification and honest failure handling. Opening WhatsApp or email is not equivalent to delivery. The interface must make the difference clear."
        },
        "checklist": {
          "ar": [
            "وصول الطلب مؤكد",
            "مصدر الاستفسار محفوظ",
            "رسالة خطأ وفشل واضحة"
          ],
          "en": [
            "Verified lead receipt",
            "Attribution captured safely",
            "Honest failure state"
          ]
        }
      },
      {
        "heading": {
          "ar": "اعرض الثقة بأدلة مش ادعاءات",
          "en": "Build trust with evidence you actually have"
        },
        "body": {
          "ar": "اعرض خطوات التنفيذ وعينة مخرجات حقيقية مسموح نشرها، توضيح طريقة التسليم، وحدود الدعم والتعديلات. الشهادات وأرقام المبيعات وشعارات العملاء لازم تكون موثقة وبإذن نشر. صورة تصميم مقترح ممكن تساعد الشرح لكن ما تتحولش لادعاء إن النظام موجود عند عميل.\n\nالوضوح هنا أقوى من «نحن الأفضل» أو عدادات وهمية.",
          "en": "Show process, acceptance tests, approved real work and support boundaries. Client testimonials, logos and performance claims need permission and evidence. Illustrative designs are useful when not passed off as deployed case studies."
        }
      },
      {
        "heading": {
          "ar": "الموبايل والسرعة والقياس قبل الإعلانات",
          "en": "Verify mobile usability and analytics before buying traffic"
        },
        "body": {
          "ar": "معظم زوار الحملات ممكن يدخلوا من الموبايل؛ لازم عنوان H1 وCTA والحقول والصور تظهر بدون تزاحم أو سكرول جانبي. اختبر أكبر صورة وتأثيرها على LCP، الخط العربي في الوضعين، وألوان النصوص على البطاقات.\n\nبعد تفعيل موافقة القياس، افتح GA4 Realtime أو DebugView وتأكد إن page_view وحدث الضغط وحدث استلام الطلب فقط بعد نجاحه فعليًا. لا تبعت أرقام التليفونات ولا نصوص رسائل العملاء إلى Google Analytics.",
          "en": "Test on mobile for horizontal overflow, readable typography, usable forms and right-sized images. Measure LCP and other web vitals on the real build.\n\nAfter consent, use GA4 Realtime or DebugView to verify page views, CTA clicks and confirmed lead delivery—without sending personal details."
        }
      },
      {
        "heading": {
          "ar": "اعمل صفحة هبوط مستقلة للحملة",
          "en": "Give campaigns a focused landing page"
        },
        "body": {
          "ar": "إعلان عن نظام عيادات لازم يوصل لصفحة تتكلم عن حجوزات العيادات، مش موقع شركة عام فيه برمجة وتسويق وسوشيال. حافظ على نفس الوعد والألوان والمشكلة والزر في الإعلان وصفحة الهبوط. قس استفسارات مؤهلة مش مجرد عدد نقرات.\n\nلو موقع شركتك محتاج ترتيب، مافكس تقدر تبدأ بخدمة واحدة عالية الطلب ونموذج مستلم فعليًا، وبعد إثبات التجربة نعمم القالب على بقية الخدمات.",
          "en": "A clinic-booking ad should land on clinic-booking content, not a generic homepage. Match promise, audience and call to action; evaluate qualified inquiries, not only clicks.\n\nMavvix can start with your highest-intent service page, verify the inquiry path and then extend the structure."
        }
      }
    ],
    "takeaway": {
      "ar": "قبل ما تصرف جنيه زيادة على إعلان، اسأل: هل العميل المناسب فاهم العرض؟ وهل بياناته وصلت للفريق؟ مافكس تقدر تراجع صفحة واحدة ونصلح رحلة الطلب قبل تعميم التصميم.",
      "en": "Before increasing ad spend, verify that the right buyer understands the offer and their inquiry truly reaches your team. Mavvix can scope a focused page and measurable lead flow first."
    }
  }
];
