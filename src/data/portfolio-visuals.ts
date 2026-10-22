/** Context-relevant, approved Mavvix interface illustrations and licensed photography.
 * Interface artwork illustrates workflow scope, not a claim of deployed customer accounts. */
export const portfolioVisuals: Record<string, {
  src: string;
  source?: string;
  photographer?: string;
  fit?: "cover" | "contain";
  alt: { ar: string; en: string };
}> = {
  "fashion-store": {
    src: "/images/mavvix/06-ecommerce/ecommerce-hero-storefront-cart-checkout.webp",
    fit: "contain",
    alt: { ar: "تجربة متجر إلكتروني من عرض المنتجات إلى السلة وإتمام الطلب", en: "E-commerce storefront, cart and checkout interface experience" },
  },
  "clinic-booking": {
    src: "/images/mavvix/10-clinics-appointments/clinics-hero-patient-booking-and-routing.webp",
    fit: "contain",
    alt: { ar: "مسار طلب حجز عيادة واستقبال الطلبات وتنظيم المواعيد", en: "Clinic appointment inquiry, booking request and staff coordination screens" },
  },
  "restaurant-launch": {
    src: "https://images.unsplash.com/photo-1776993298422-5b7df704c2c1?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/photos/elegant-restaurant-dining-area-with-set-tables-and-plush-seating-vfdeITtcEJI",
    photographer: "Franco Debartolo",
    fit: "cover",
    alt: { ar: "قاعة مطعم مرتبة ومجهزة لاستقبال الزبائن", en: "Restaurant dining room prepared for guests" },
  },
  "whatsapp-leads": {
    src: "/images/mavvix/01-whatsapp-automation/whatsapp-automation-lead-intake-chat-crm.webp",
    fit: "contain",
    alt: { ar: "تنظيم رسائل واتساب وتحويل المحادثة إلى عميل محتمل له حالة ومسؤول", en: "WhatsApp chat lead capture and customer follow-up workflow interface" },
  },
  "saas-dashboard": {
    src: "/images/mavvix/02-lead-management/lead-management-detailed-pipeline-dashboard.webp",
    fit: "contain",
    alt: { ar: "لوحة متابعة العملاء ومراحل المبيعات والمهام داخل نظام الشركة", en: "Sales pipeline dashboard with lead stages, ownership and next actions" },
  },
  "service-business-website": {
    src: "/images/mavvix/05-business-websites/business-websites-hero-desktop-mobile.webp",
    fit: "contain",
    alt: { ar: "صفحة شركة خدمات بتصميم متجاوب على الكمبيوتر والهاتف", en: "Responsive business website layout on desktop and phone" },
  },
};

export const portfolioTeaserIds = ["fashion-store","clinic-booking","whatsapp-leads"] as const;
