import type { InsightArticle } from "@/data/insights";

/** Original bilingual, industry-specific buying and operations guides. */
export const extraInsights: InsightArticle[] = [
  {
    "slug": "ecommerce-order-confirmation-reduce-returns",
    "category": {
      "ar": "التجارة الإلكترونية وتأكيد الطلبات",
      "en": "E-commerce operations"
    },
    "title": {
      "ar": "الطلبات بتتأكد وبترجع؟ ابني نظام تأكيد يقلل الإلغاءات والشحن الضائع",
      "en": "E-commerce order confirmation: reduce cancellations and wasted delivery costs"
    },
    "description": {
      "ar": "خطة تأكيد طلبات المتاجر في مصر: الحالات، العناوين، واتساب، مكالمات التأكيد، شركات الشحن، أسباب الإلغاء ومؤشرات العائد.",
      "en": "A practical order-confirmation workflow covering address checks, follow-up queues, shipping handoff, RTO reasons and operational KPIs."
    },
    "intro": {
      "ar": "لو بتصرف على الإعلانات وبيجيلك أوردرات كتير لكن المرتجعات بتاكل المكسب، المشكلة ممكن ما تكونش في المنتج ولا الإعلان. طلب بعنوان ناقص، عميل مش فاهم السعر النهائي، أو شركة شحن استلمت أوردر من غير تأكيد كفاية — كل حالة بتكلفك فلوس ووقت. المطلوب مش موظف يتصل يقول «هنأكد؟»، المطلوب نظام يحدد مين يحتاج مراجعة وليه وإمتى الشحنة تتحرك.",
      "en": "Lots of orders do not guarantee profitable orders. Incorrect addresses, mismatched expectations and premature shipping can turn ad spend into return costs. A confirmation operation should do more than call every buyer: it should triage risk, clarify terms and track the entire outcome."
    },
    "date": "2026-10-23",
    "minutes": 10,
    "relatedSolution": "ecommerce-order-operations",
    "relatedService": "ecommerce-stores",
    "sections": [
      {
        "heading": {
          "ar": "احسب الخسارة قبل ما تشتري برنامج",
          "en": "Measure the real cost before buying tools"
        },
        "body": {
          "ar": "ابدأ من آخر 30 يوم: عدد الطلبات، المؤكدة، المشحونة، التي رُفضت عند التسليم، العائدة، وتكلفة الشحن ذهابًا وإيابًا. احسب تكلفة التأكيد والاتصال والتغليف لكل طلب. متخلطش إلغاء قبل الشحن مع رفض بعد الشحن؛ التاني أغلى وغالبًا له سبب مختلف.\n\nاعمل لوحة بسيطة فيها معدل التأكيد، نسبة التسليم من المشحون، تكلفة المرتجع، ومتوسط وقت الرد. مافكس تقدر تربط الطلبات بالشحن وحالات المتابعة في شاشة واحدة بدل ملفات متفرقة.",
          "en": "Start with 30 days of orders: received, confirmed, shipped, refused, delivered and returned. Include outbound/return shipping, packaging and staff time. A cancellation before shipment is operationally different from a refused delivery.\n\nTrack confirmation rate, delivery success on shipped orders, return cost per order and time to first meaningful contact. These become acceptance criteria for any dashboard or integration."
        },
        "checklist": {
          "ar": [
            "تقرير طلبات آخر 30 يوم",
            "تكلفة كل مرحلة",
            "سبب إلغاء موحد"
          ],
          "en": [
            "Last-30-day order export",
            "Costs by stage",
            "Consistent reason codes"
          ]
        }
      },
      {
        "heading": {
          "ar": "اعمل مسار تأكيد على درجات بدل الاتصال العشوائي",
          "en": "Use risk-based confirmation, not blanket calls"
        },
        "body": {
          "ar": "مش كل طلب يحتاج نفس المعاملة. عميل متكرر وعنوانه واضح يمكن يمر بمراجعة خفيفة، بينما طلب جديد بمبلغ كبير أو عنوان ناقص يحتاج مراجعة بشرية قبل الإرسال. لا تستخدم بيانات شخصية حساسة أو تصنيفات غير مبررة لتقييم العملاء؛ اعتمد على جودة معلومات الطلب والتاريخ التشغيلي المسموح.\n\nالحالات المقترحة: جديد، يحتاج توضيح، محاولة اتصال، تم التأكيد، تعذر التواصل، أُلغي قبل الشحن، جاهز للشحن. خليك واضح مين ينقل الطلب من حالة للتانية، وهل فيه مهلة ثم تصعيد.",
          "en": "Not every order needs the same effort. Repeat buyers with complete address details may pass a lighter check, while missing addresses or ambiguous totals need human clarification. Avoid intrusive profiling and focus on legitimate operational data.\n\nDefine states such as New, Needs clarification, Contact attempt, Confirmed, Unreachable, Cancelled before shipment and Ready to ship. Each transition needs an owner, time stamp and reason."
        }
      },
      {
        "heading": {
          "ar": "واتساب وسيلة تأكيد مش زر إلغاء نهائي",
          "en": "WhatsApp is a contact channel, not an automatic cancellation verdict"
        },
        "body": {
          "ar": "لو العميل رد «مش عايز» على رسالة، سجّل سبب الرفض واسم المسؤول وخطوة المراجعة المناسبة بدل ما تمسح الطلب فورًا من النظام. أحيانًا السبب رسوم شحن غير معلنة، مقاس غير واضح، أو موعد تسليم غير مناسب. حل الاعتراض بشفافية مش بالضغط على العميل.\n\nالرسائل التجارية لازم تعتمد على موافقة العميل وسياسات WhatsApp Business Platform الحالية، وقد تحتاج قوالب معتمدة. ما فيش نظام يضمن التسليم لكل رسالة؛ عند الفشل لازم تظهر مهمة بشرية أو بديل تواصل مسموح.",
          "en": "A negative chat reply should be recorded with its reason and handled according to a documented policy, not silently deleted. The objection might be delivery fees, sizing or timing. Resolve confusion transparently; respect genuine cancellation requests.\n\nOutbound messaging must follow current WhatsApp Business Platform consent and template rules. Failed or undelivered messages need an accountable human fallback."
        },
        "checklist": {
          "ar": [
            "سبب الرفض محفوظ",
            "لا شحن قبل تأكيد مناسب",
            "قناة بديلة عند تعذر الرسائل"
          ],
          "en": [
            "Reason captured",
            "Documented ship gate",
            "Fallback for failed messages"
          ]
        }
      },
      {
        "heading": {
          "ar": "اربط حالة الطلب بالشحن والمرتجعات",
          "en": "Connect confirmation to the shipping lifecycle"
        },
        "body": {
          "ar": "ممنوع حالة «تم التأكيد» تتحول تلقائيًا لـ«تم التوصيل». نظام الطلب لازم يعرف رقم البوليصة، شركة الشحن، توقيت التسليم المتوقع، وآخر حالة واردة. Webhook ممكن يوصل مكرر أو متأخر؛ لازم يكون التحديث محميًا من التكرار مع تسوية دورية بين بيانات المتجر وشركة الشحن.\n\nالموظف يشوف قائمة الشحنات المتأخرة، رفض الاستلام، عنوان يحتاج تعديل، واسترجاع يحتاج إجراء. دي قائمة شغل واضحة، مش مجرد رسوم في Dashboard.",
          "en": "A confirmed order is not a delivered order. Track consignment ID, carrier, handoff time, actual delivery events and exceptions. Webhooks may be delayed or duplicated; state transitions need idempotency and reconciliation.\n\nProvide an exception queue for failed delivery, address edits, overdue parcels and return-to-origin handling, with a named owner for each case."
        }
      },
      {
        "heading": {
          "ar": "اختبر النتيجة على دفعة صغيرة قبل تعميمها",
          "en": "Pilot the workflow and measure actual savings"
        },
        "body": {
          "ar": "اختار عينة طلبات مناسبة، وثبت معايير النجاح قبل التفعيل: عدد الأوردرات التي وصلت دون عنوان ناقص، الوقت بين الطلب والتأكيد، معدل الإلغاء قبل الشحن، ونسبة الشحنات الراجعة. قارن بفترة مماثلة مع مراعاة اختلاف المنتج والحملة؛ ما تعتبرش الزيادة نتيجة النظام وحده.\n\nلو عندك متجر وشركة شحن وواتساب، مافكس تقدر تبدأ بتكامل وحالات متابعة وتنبيهات للفريق بدون إعادة بناء متجرك. ابعت لنا أسماء الأدوات الحالية وعدد الطلبات اليومي وأكبر سبب مرتجعات، ونحدد أول نطاق تجريبي.",
          "en": "Run a scoped pilot with agreed success measures: complete addresses, order-to-confirmation time, pre-shipment cancellations and return-to-origin rates. Compare like-for-like traffic where possible; do not attribute every change to software alone.\n\nMavvix can scope an integration around your existing store, carrier and service channels. Share your stack, daily order volume and leading return reason to define a first release."
        },
        "checklist": {
          "ar": [
            "سيناريو اختبار لمشتري جديد",
            "سيناريو تعديل العنوان",
            "سيناريو شحنة مرتجعة"
          ],
          "en": [
            "New-buyer acceptance test",
            "Address-correction test",
            "Returned shipment test"
          ]
        }
      }
    ],
    "takeaway": {
      "ar": "اللي بيزود الربح مش عدد مكالمات التأكيد؛ اللي يفرق إن كل أوردر له قرار واضح قبل الشحن، وكل مرتجع له سبب تتعلم منه. ابعت لمـافكس دورة الطلب الحالية ونرتب أول خطوة.",
      "en": "Profit improves when each order has a justified ship decision and every return has a traceable reason. Mavvix can help map and integrate the first accountable workflow."
    }
  },
  {
    "slug": "clinic-appointment-no-show-whatsapp-reminders",
    "category": {
      "ar": "تشغيل العيادات وتقليل الغياب",
      "en": "Clinic appointment operations"
    },
    "title": {
      "ar": "المريض بيحجز ومبيجيش؟ نظّم تأكيد مواعيد العيادة والمتابعة",
      "en": "Patients book but do not show up? Build an appointment confirmation workflow"
    },
    "description": {
      "ar": "حل عملي لتضارب مواعيد العيادة والغياب: طلبات الحجز، التأكيد، التذكيرات، قوائم الانتظار وإعادة الجدولة مع خصوصية البيانات.",
      "en": "Reduce clinic booking confusion with pending/confirmed states, approved reminders, reception handoff and privacy-aware tracking."
    },
    "intro": {
      "ar": "ساعة فاضية في جدول الطبيب مش مجرد خانة فاضية، وموظف استقبال بيرد على نفس سؤال الميعاد عشرات المرات بيضيع وقت كبير. الحجز اللي ييجي من فيسبوك أو واتساب ويتسجل في نوتة غير التقويم معناه إن فريقك شايف أكتر من حقيقة في نفس الوقت. الحل يبدأ بمصدر واحد للمواعيد وحالة واضحة لكل طلب.",
      "en": "An empty clinical slot has an operational cost. When reception, Facebook messages and WhatsApp each hold different appointment information, double-booking and missed visits become likely. The fix starts with one appointment state and one accountable reception workflow."
    },
    "date": "2026-10-23",
    "minutes": 9,
    "relatedSolution": "clinic-appointments-operations",
    "relatedService": "booking-automation",
    "sections": [
      {
        "heading": {
          "ar": "فرّق بين «طلب حجز» و«موعد مؤكد»",
          "en": "Separate appointment requests from confirmed slots"
        },
        "body": {
          "ar": "لو الاستقبال هو اللي يوافق، فورم الموقع لازم يسجّل «طلب حجز» ويذكر إن الموظف هيتواصل لتحديد الموعد. ما تعرضش مواعيد متاحة إلا لو متصلة بجدول موثوق بيتحدث فورًا. أي تغيير في مدة الكشف أو راحة الطبيب لازم ينعكس على السعة.\n\nشاشة الموظف تحتوي: اسم الخدمة، الفرع، الطبيب إن لزم، المدة، حالة الطلب، آخر تواصل، والخطوة التالية. لا تجمع تشخيصًا أو تفاصيل صحية في نموذج إداري ما يحتاجهاش.",
          "en": "If reception confirms manually, label the action a booking request until approval. Only publish actual live capacity. Provider duration, breaks and rescheduling rules must feed one shared calendar.\n\nThe reception view should show service, branch, provider, duration, state, last contact and next action, without collecting unnecessary clinical details."
        }
      },
      {
        "heading": {
          "ar": "اعمل تنبيه له هدف ووسيلة رد سهلة",
          "en": "Make reminders actionable"
        },
        "body": {
          "ar": "حدد بالتعاون مع العيادة إمتى يُرسل تأكيد أولي وإمتى يُرسل تذكير قبل الموعد، حسب موافقة الشخص والقواعد الحالية لمزود الرسائل. الهدف من التذكير إن المريض يقدر يؤكد أو يطلب تعديل بسهولة، مش رسالة طويلة بلا اختيار.\n\nلو تعذر تسليم الرسالة، يظهر للموظف سبب ومهمة متابعة. لا نعتبر الرسالة «تم الإرسال» إثبات حضور ولا حتى إثبات استلام.",
          "en": "Agree on consent-based timing and content for confirmation and pre-visit reminders. Give the patient a simple way to confirm or reschedule, and route undelivered reminders back to reception.\n\nA sent message is neither a confirmed visit nor proof of receipt; retain the correct state."
        },
        "checklist": {
          "ar": [
            "موافقة تواصل واضحة",
            "تأكيد أو إعادة جدولة",
            "قائمة فشل الرسائل"
          ],
          "en": [
            "Clear messaging consent",
            "Confirm or reschedule",
            "Failed delivery queue"
          ]
        }
      },
      {
        "heading": {
          "ar": "قائمة انتظار منضبطة بدل مواعيد ضائعة",
          "en": "Recover cancelled slots with a controlled waitlist"
        },
        "body": {
          "ar": "لما مريض يعتذر، خلي خانة الموعد ترجع متاحة بعد التأكد من الإلغاء وتحديث الجدول. لو فيه قائمة انتظار بموافقات تواصل، الاستقبال يقدر يعرض الوقت المتاح على الشخص المناسب، بدون وعود بمواعيد لم تُحجز.\n\nحافظ على سجل تعديل مين غيّر الميعاد وإمتى علشان تفهم أسباب التضارب. صلاحيات الاستقبال غير صلاحيات الإدارة وغير صلاحيات الملف الطبي.",
          "en": "After cancellation, release capacity safely and allow reception to offer the slot to an opted-in waitlist. Keep audit trails for who changed appointments and when, and avoid mixing scheduling permissions with clinical-record access."
        }
      },
      {
        "heading": {
          "ar": "قِس الغياب من غير ما تلمس بيانات طبية بلا داعٍ",
          "en": "Measure attendance without collecting unnecessary medical data"
        },
        "body": {
          "ar": "تابع طلبات اليوم، المواعيد المؤكدة، الحضور، إلغاء قبل الميعاد، وعدم الحضور. اعرف الغياب حسب نوع الخدمة أو الفترة الزمنية من غير تصدير أسماء المرضى لمجرد التقرير. افصل التقارير التشغيلية عن الملفات الصحية، وطبق صلاحيات وسياسة احتفاظ مناسبة.\n\nلو طلبت العيادة كشفًا أو تحصيلًا أو ملفًا طبيًا، ده نطاق مستقل له متطلبات خصوصية وأمن وتنظيم إضافية.",
          "en": "Track requests, confirmations, attended visits, timely cancellations and no-shows. Aggregate operational reporting without exposing patient identities where unnecessary. Keep medical histories outside a simple appointment system unless separately scoped and appropriately governed."
        }
      },
      {
        "heading": {
          "ar": "أول مشروع مع مافكس: رحلة حجز واحدة قابلة للاختبار",
          "en": "Start with one testable appointment journey"
        },
        "body": {
          "ar": "نبدأ بتخصص واحد وموظف استقبال واحد وتكامل تقويم متفق عليه. نختبر تعارض الحجز، التعديل، رسالة لم تصل، اعتذار في آخر لحظة، وصلاحية موظف غير مصرح له. ثم نوسع الفروع والتخصصات بعد ثبات العملية.\n\nابعت عدد الأطباء والفروع وقنوات الحجز الحالية، ونقدر نحدد هل الأنسب فورم مربوط بتقويم، CRM للحجوزات، أو نظام مخصص.",
          "en": "Pilot one service, one reception role and an authoritative calendar. Test double-booking, changes, delivery failure, late cancellation and unauthorized access before expanding to more providers.\n\nShare clinic size, booking channels and current tools with Mavvix. The first solution might be a focused form and integration rather than a full medical platform."
        },
        "checklist": {
          "ar": [
            "اختبار تضارب المواعيد",
            "اختبار صلاحيات الاستقبال",
            "اختبار فشل التذكير"
          ],
          "en": [
            "Double-booking test",
            "Reception permission test",
            "Reminder failure test"
          ]
        }
      }
    ],
    "takeaway": {
      "ar": "لو الاستقبال مش قادر يقول بثقة «مين مؤكد النهارده ومين محتاج اتصال؟»، الحل مش شاشة أكبر؛ الحل مصدر واحد للجدول ومسار تأكيد واضح. دي نقطة البداية اللي ممكن نضبطها معاك.",
      "en": "When reception can instantly see confirmed visits and contacts still needing attention, scheduling becomes manageable. Mavvix can scope this process without forcing a full medical system."
    }
  },
  {
    "slug": "repair-center-ticket-tracking-whatsapp-customer-updates",
    "category": {
      "ar": "مراكز الصيانة وخدمة العملاء",
      "en": "Repair service operations"
    },
    "title": {
      "ar": "عميل الصيانة بيتصل كل يوم يسأل على جهازه؟ اربط التذكرة بالتحديثات",
      "en": "Repair customers keep calling for updates? Build a trackable service-ticket workflow"
    },
    "description": {
      "ar": "خطوات تنظيم مركز الصيانة: استلام الجهاز، صور الحالة، موافقة السعر، قطع الغيار، تحديث العميل، التسليم والضمان.",
      "en": "A practical repair-center workflow for intake, job tickets, customer approvals, parts, repair stages, pickup and warranty."
    },
    "intro": {
      "ar": "الجهاز داخل الورشة من أسبوع والعميل بيسأل «خلص ولا لأ؟»، والاستقبال يسأل الفني والفني يدور على الورقة. النتيجة وقت ضائع، سوء تفاهم، ومكالمات مالهاش آخر. الحل مش مجرد رسالة تلقائية؛ لازم كل جهاز له تذكرة واحدة، مسؤول، حالة وتاريخ وآخر إجراء.",
      "en": "The customer wants an update, reception has no answer and the technician must search paper notes. Endless calls and disputes are symptoms of missing ticket ownership. One well-defined job record can make service updates reliable without a giant ERP."
    },
    "date": "2026-10-23",
    "minutes": 9,
    "relatedSolution": "maintenance-workshop-management",
    "relatedService": "business-automation",
    "sections": [
      {
        "heading": {
          "ar": "الاستلام الصحيح يمنع خلافات مكلفة",
          "en": "Intake records protect the customer and the workshop"
        },
        "body": {
          "ar": "سجّل بيانات العميل الأساسية، موديل الجهاز، الرقم التسلسلي عند الحاجة، العطل الموصوف، الإكسسوارات المسلمة، حالة الجهاز عند الاستلام، وموعد مراجعة متوقع. الصور إن استخدمتها لازم تتجمع بموافقة مناسبة وتتحفظ بصلاحيات وصول، وتجنب تصوير بيانات خاصة ظاهرة على شاشة العميل.\n\nاطبع أو ارسل رقم تذكرة إيصال واضح. الرقم ده يبقى مرجع كل مكالمة أو رسالة لاحقة.",
          "en": "Capture the device model, serial number where necessary, reported fault, accessories, condition at intake and expected review window. Handle condition photos and personal data under appropriate consent and access controls.\n\nGive the customer a unique ticket reference that follows every follow-up and repair decision."
        },
        "checklist": {
          "ar": [
            "رقم تذكرة فريد",
            "بيانات حالة أولية",
            "إيصال استلام"
          ],
          "en": [
            "Unique ticket ID",
            "Documented intake condition",
            "Customer receipt"
          ]
        }
      },
      {
        "heading": {
          "ar": "اقفل فجوة «الفني قال والاستقبال قال»",
          "en": "Unify diagnosis and customer approval"
        },
        "body": {
          "ar": "بعد الفحص، الفني يضيف نتيجة التشخيص وتكلفة تقديرية ومدة متوقعة. الاستقبال يبلغ العميل ويحتفظ بالموافقة أو الرفض ووقت الرد. ممنوع تبدأ تكلفة كبيرة قبل الموافقة وفق سياسة المركز؛ سجّل تغيير السعر وسببه بشكل واضح.\n\nالحالات الأساسية: استُلم، تحت الفحص، بانتظار موافقة العميل، بانتظار قطعة غيار، جارٍ الإصلاح، جاهز للاستلام، سُلّم أو أُغلق.",
          "en": "The technician records diagnosis, estimate and timing. Reception records the customer's approval or refusal, with a clear audit trail for changes. Avoid unauthorized costly repairs.\n\nUse states that correspond to action: Received, Diagnosing, Awaiting approval, Waiting for part, Repairing, Ready, Delivered or Closed."
        }
      },
      {
        "heading": {
          "ar": "واتساب يبلغ بتغيير حقيقي مش رسائل بلا معنى",
          "en": "Send updates based on real ticket transitions"
        },
        "body": {
          "ar": "ربط واتساب يفيد لما تتغير الحالة بالفعل: الجهاز دخل الفحص، موافقة سعر مطلوبة، الجهاز جاهز. قبل أي إرسال نشوف الموافقات وسياسة الرسائل والقوالب المعتمدة والرسوم الحالية. ما تعرضش للعميل تفاصيل تشخيص خاصة أو بيانات زيادة في رسالة عامة.\n\nالعميل ممكن يستعلم برقم التذكرة مع تحقق مناسب من الهوية، وليس بمجرد تخمين أرقام التذاكر.",
          "en": "Trigger operational notices only for meaningful state changes, subject to consent and platform rules. A customer status page should authenticate access appropriately, not expose ticket details to anyone guessing sequential IDs."
        }
      },
      {
        "heading": {
          "ar": "قطع الغيار والضمان لازم يكونوا جزء من نفس السجل",
          "en": "Keep parts, pickup and warranty tied to the ticket"
        },
        "body": {
          "ar": "لو الجهاز محتاج قطعة غيار، اربط الطلب بالمخزن وسجل حالة التوفر وتكلفة الجزء. عند التسليم سجّل نتيجة اختبار الإصلاح، توقيع أو إثبات استلام مناسب، شروط الضمان ومدته حسب سياسة النشاط؛ ما تخلطش ضمان الخدمة بضمان منتج جديد.\n\nتقرير أسبوعي بسيط يكشف التذاكر المتأخرة، التي تنتظر موافقة، والأجهزة الجاهزة التي لم تُستلم.",
          "en": "Link replacement parts, stock status and costs to the same ticket. At pickup, record the quality check, proof of handover and the workshop's actual warranty terms. Weekly reports should surface overdue approvals, long repairs and uncollected devices."
        }
      },
      {
        "heading": {
          "ar": "ابدأ بتذكرة واحدة من الاستلام للتسليم",
          "en": "Pilot one complete ticket journey"
        },
        "body": {
          "ar": "أول نسخة مش محتاجة 40 شاشة. نحدد حقول الاستلام، 7 حالات، أدوار الاستقبال والفني والمدير، وتحديث واحد أو اثنين للعميل. نختبر تذكرة بقطعة غير متوفرة وأخرى رفض فيها العميل السعر.\n\nلو عندك برنامج حسابات شغال، مافكس تقدر تدرس ربطه بدل ما نعيد بناؤه. ابعت حجم الطلبات اليومي ومراحل الشغل الحالية علشان نحدد أقصر طريق للتحسين.",
          "en": "A first release needs intake fields, actionable statuses, roles and a few useful notifications—not dozens of screens. Test out-of-stock parts and rejected estimates.\n\nIf your accounting program already works, Mavvix can evaluate an integration rather than replace it. When a workshop already has billing software, require a sample ticket-to-invoice reconciliation in the pilot so new automation does not introduce a second, conflicting source of financial records."
        },
        "checklist": {
          "ar": [
            "حالة تذكرة قابلة للتتبع",
            "تجربة رفض عرض السعر",
            "تجربة جزء ناقص"
          ],
          "en": [
            "Traceable ticket",
            "Rejected estimate test",
            "Unavailable part test"
          ]
        }
      }
    ],
    "takeaway": {
      "ar": "العميل مش عايز يسمع «هنكلم الفني ونرد عليك» كل يوم. عايز يعرف حالة جهازه وميعاد إجراء واضح. ونفس البيانات بتساعد صاحب المركز يعرف الشغل واقف فين. مافكس تقدر تبدأ معاك من رحلة التذكرة.",
      "en": "Customers need a trustworthy next step, and the owner needs to see where work is stalled. A ticket-centric integration is often the right starting scope."
    }
  }
];
