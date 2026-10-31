import type { LegalDocument } from "@/lib/types";

export const legalContent = {
  privacy: {
    title: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
    intro: {
      ar: "هذه الصفحة توضح كيف تتعامل مافكس للبرمجيات مع بيانات التواصل التي يرسلها العملاء المحتملون عبر الموقع.",
      en: "This page explains how Mavvix Software handles contact details shared by potential clients through the website.",
    },
    sections: [
      {
        title: { ar: "استخدام بيانات التواصل", en: "Use of contact data" },
        body: {
          ar: "نستخدم البيانات المرسلة من نموذج التواصل فقط للرد على استفسارات المشاريع، فهم الخدمة المطلوبة، وتجهيز الخطوة التالية مثل مكالمة أو عرض سعر.",
          en: "We use contact form data only to respond to project inquiries, understand the requested service, and prepare the next step such as a call or proposal.",
        },
      },
      {
        title: { ar: "حفظ الطلبات ومتابعتها", en: "Saving and following up enquiries" },
        body: {
          ar: "عندما يؤكد الموقع استلام طلبك ويعرض رقم الطلب، تُحفظ بيانات التواصل ووصف الطلب وتاريخه ومصدر الزيارة المتاح في قاعدة بيانات خاصة لمتابعة الاستفسار. يقتصر الوصول على المسؤولين المصرح لهم ومزودي الاستضافة وقاعدة البيانات اللازمين للتشغيل. يمكنك طلب تصحيح بياناتك أو حذفها بالتواصل مع info@mavvix.com. وقد تبقى سجلات لازمة لالتزام تعاقدي أو قانوني. إذا فتح النموذج تطبيق مراسلة بدل تأكيد الحفظ، فلن يصل الطلب إلا بعد إرساله داخل التطبيق.",
          en: "When the website confirms receipt and shows a request reference, your contact details, enquiry description, submission time and available visit source are saved in a private database for follow-up. Access is limited to authorized staff and the hosting/database providers needed to operate this service. Contact info@mavvix.com to request correction or deletion; records needed for contractual or legal obligations may be retained. If the form opens a messaging app instead of confirming storage, the enquiry is delivered only after you send it in that app.",
        },
      },
      {
        title: { ar: "مشاركة البيانات", en: "Data sharing" },
        body: {
          ar: "لا نبيع بيانات التواصل ولا نشاركها مع معلنين. قد نستخدم أدوات تشغيل داخلية لاستلام الطلبات ومتابعتها ضمن الغرض نفسه فقط.",
          en: "We do not sell contact data or share it with advertisers. We may use internal operational tools to receive and follow up inquiries for the same purpose only.",
        },
      },
      {
        title: { ar: "التواصل عبر واتساب", en: "WhatsApp communication" },
        body: {
          ar: "عند الضغط على زر واتساب، يتم فتح رسالة جاهزة لتسهيل التواصل. إرسال الرسالة يتم من خلال واتساب وباختيارك.",
          en: "When you click a WhatsApp button, a prefilled message opens to make communication easier. Sending it happens through WhatsApp by your choice.",
        },
      },
      {
        title: { ar: "منع إساءة استخدام نموذج التواصل", en: "Contact form abuse prevention" },
        body: {
          ar: "عندما يكون نموذج استقبال الطلبات متاحًا، قد يستخدم الموقع ملف تعريف ارتباط أمنيًا ضروريًا موقّعًا (HttpOnly) لمدة لا تتجاوز 7 أيام لتنظيم معدل الإرسال لكل متصفح والحد من الرسائل المزعجة. لا يحتوي على اسمك أو بيانات التواصل، ولا يُستخدم للإعلانات أو يُرسل إلى Google Analytics. إذا كانت الاستضافة توفر عنوان IP موثوقًا من الخادم الوسيط، قد يُستخدم بصورة مجزأة لأغراض منع الإساءة فقط.",
          en: "When the lead form is available, the site may set a signed, strictly necessary HttpOnly security cookie for up to seven days to apply fair per-browser rate limits and reduce form abuse. It contains no contact details, is not used for advertising, and is never sent to Google Analytics. If a trusted server-side proxy IP is available, a keyed hash may be used for abuse prevention only.",
        },
      },
      {
        title: { ar: "Microsoft Clarity وتحليل التفاعل", en: "Microsoft Clarity interaction analytics" },
        body: {
          ar: "قد نفعّل Microsoft Clarity لعرض خرائط التفاعل وتسجيلات الجلسات بهدف تحسين تجربة الاستخدام. لا تُحمّل الأداة إلا إذا أعددنا مُعرّف المشروع ووافقت على التحليلات. نُخفي حقول النماذج الحساسة عن التسجيلات، ومع ذلك قد تعالج Microsoft بيانات الاستخدام التقنية مثل الصفحات والتفاعلات وفق شروطها. إذا سحبت الموافقة من إعدادات الخصوصية نعيد تحميل الصفحة لوقف أداة التسجيل. لا تستخدم النماذج لإرسال كلمات مرور أو بيانات سرية.",
          en: "We may enable Microsoft Clarity for interaction heatmaps and session recordings to improve usability. It loads only when a project ID is configured and you grant analytics consent. Sensitive form fields are masked from recordings; Microsoft may still process technical usage data such as visited pages and interactions under its own terms. Withdrawing consent through privacy preferences reloads the page to stop the recording script. Do not submit passwords or confidential information through forms.",
        },
      },
      {
        title: { ar: "التتبع والتحليلات", en: "Tracking and analytics" },
        body: {
          ar: "نستخدم Google Analytics 4 لقياس الزيارات والتفاعل بعد موافقتك على القياس. تقدر ترفض وتكمل تصفح الموقع بشكل طبيعي. بنحتفظ باختيارك في المتصفح، ولا نرسل الاسم أو الهاتف أو البريد أو وصف المشروع إلى Google Analytics. الإعلانات وملفات تعريف الارتباط الخاصة بالإعلانات غير مفعلة عبر هذا الإعداد.",
          en: "We use Google Analytics 4 to measure visits and interactions only after you allow analytics. You may decline and continue using the website. Your choice is saved in your browser; names, phone numbers, emails and project descriptions are not sent to Google Analytics. Ad tracking consent remains disabled by this setting.",
        },
      },
    ],
  },
  terms: {
    title: { ar: "الشروط والأحكام", en: "Terms and Conditions" },
    intro: {
      ar: "هذه الشروط توضح الإطار العام للتعامل مع مافكس للبرمجيات قبل بدء أي مشروع أو باقة.",
      en: "These terms explain the general framework for working with Mavvix Software before starting any project or package.",
    },
    sections: [
      {
        title: { ar: "الأسعار والنطاق", en: "Pricing and scope" },
        body: {
          ar: "الأسعار المعروضة تبدأ من وليست أسعارًا نهائية. السعر النهائي يعتمد على النطاق، عدد المنصات، حجم المحتوى، المتطلبات التقنية، واحتياجات التشغيل.",
          en: "Displayed prices are starts-from prices, not final fixed prices. Final pricing depends on scope, platforms, content volume, technical requirements, and operational needs.",
        },
      },
      {
        title: { ar: "المواعيد", en: "Timelines" },
        body: {
          ar: "أي مدة تنفيذ تبدأ بعد استلام المواد المطلوبة وتأكيد النطاق. التأخير في إرسال المواد أو الاعتمادات قد يغير موعد التسليم.",
          en: "Any delivery timeline starts after required materials are received and the scope is confirmed. Delays in materials or approvals may affect delivery dates.",
        },
      },
      {
        title: { ar: "الرسوم الخارجية", en: "Third-party fees" },
        body: {
          ar: "رسوم المنصات، الدومين، الاستضافة، بوابات الدفع، أدوات التتبع، أو أي خدمات خارجية ليست شاملة إلا إذا ذُكرت صراحة في العرض.",
          en: "Platform fees, domains, hosting, payment gateways, tracking tools, or external services are not included unless explicitly stated in the proposal.",
        },
      },
      {
        title: { ar: "النتائج والإعلانات", en: "Results and advertising" },
        body: {
          ar: "لا نضمن مبيعات أو نتائج إعلانية محددة. نعمل على تنفيذ منظم وقياس واضح، لكن النتائج تعتمد على المنتج، السوق، السعر، الميزانية، والاختبار.",
          en: "We do not guarantee specific sales or ad results. We provide structured execution and clear measurement, while outcomes depend on product, market, pricing, budget, and testing.",
        },
      },
      {
        title: { ar: "الأعمال الإضافية", en: "Additional work" },
        body: {
          ar: "أي طلب خارج النطاق المتفق عليه يتم تقييمه وتسعيره بشكل منفصل قبل التنفيذ.",
          en: "Any request outside the agreed scope is evaluated and priced separately before implementation.",
        },
      },
    ],
  },
  refundPolicy: {
    title: { ar: "سياسة الاسترداد", en: "Refund Policy" },
    intro: {
      ar: "توضح هذه السياسة الإطار العام لمراجعة طلبات الاسترداد الخاصة بالخدمات والمشاريع التي تقدمها مافكس للبرمجيات.",
      en: "This policy explains the general framework Mavvix Software uses to review refund requests for its services and projects.",
    },
    sections: [
      {
        title: { ar: "نطاق السياسة", en: "Policy scope" },
        body: {
          ar: "تنطبق هذه السياسة على الخدمات والباقات التي تقدمها مافكس للبرمجيات. ويظل عرض السعر أو اتفاق نطاق العمل المعتمد للمشروع هو المرجع الأول عند وجود شروط دفع أو استرداد خاصة.",
          en: "This policy applies to services and packages offered by Mavvix Software. An approved proposal or signed scope of work remains the primary reference where project-specific payment or refund terms apply.",
        },
      },
      {
        title: { ar: "العمل المنفذ والخدمات المستخدمة", en: "Delivered work and used services" },
        body: {
          ar: "الخدمات التي تم تنفيذها أو تسليمها أو اعتمادها، بما يشمل التخطيط أو التصميم أو التطوير أو إعداد المحتوى أو الإعدادات التقنية، لا تكون مؤهلة للاسترداد التلقائي لأنها تمثل وقتًا وجهدًا مهنيًا تم تقديمه ضمن النطاق المتفق عليه.",
          en: "Services that have been performed, delivered, or approved, including planning, design, development, content preparation, or technical setup, are not automatically refundable because they represent professional time and work delivered within the agreed scope.",
        },
      },
      {
        title: { ar: "الرسوم الخارجية", en: "Third-party fees" },
        body: {
          ar: "رسوم الدومين والاستضافة والمنصات وبوابات الدفع والإعلانات وأدوات التتبع أو أي خدمة يقدمها طرف ثالث لا تدخل ضمن الاسترداد من مافكس، إلا إذا نص العرض المعتمد صراحة على خلاف ذلك.",
          en: "Domain, hosting, platform, payment gateway, advertising, tracking, or any other third-party fees are not refundable by Mavvix unless the approved proposal explicitly states otherwise.",
        },
      },
      {
        title: { ar: "طلب مراجعة الاسترداد", en: "Refund review requests" },
        body: {
          ar: "إذا تعذر بدء الخدمة بسبب من داخل مافكس قبل تنفيذ أي عمل فعلي، أو ظهر سبب استثنائي يتعلق بالتنفيذ، يمكن للعميل التواصل معنا لمراجعة الحالة على حدة. لا يعد إرسال الطلب قبولًا تلقائيًا للاسترداد.",
          en: "If Mavvix is unable to begin a service for an internal reason before any actual work starts, or an exceptional delivery issue arises, the client may contact us for a case-by-case review. Submitting a request does not mean that a refund is automatically approved.",
        },
      },
      {
        title: { ar: "الإلغاء قبل التجديد", en: "Cancellation before renewal" },
        body: {
          ar: "في الخدمات الشهرية، يتم تحديد الإلغاء أو عدم التجديد قبل بدء دورة العمل أو الفاتورة التالية وفق الاتفاق المطبق. الأعمال الجارية والمواد أو ساعات العمل المحجوزة ضمن الدورة الحالية تخضع للنطاق المعتمد.",
          en: "For monthly services, cancellation or non-renewal should be confirmed before the next work cycle or invoice begins, according to the applicable agreement. Work in progress, approved materials, and reserved hours in the current cycle remain subject to the approved scope.",
        },
      },
    ],
  },
} satisfies Record<"privacy" | "terms" | "refundPolicy", LegalDocument>;
