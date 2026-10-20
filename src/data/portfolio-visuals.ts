/**
 * Editorial imagery sourced from individually reviewed free Unsplash photographs.
 * Images visualize industry use cases only; NONE depict work delivered by Mavvix.
 * When real projects are approved for public release, add them to a separate
 * verified-client-project collection with permissions, live links and screenshots.
 */
export const portfolioVisuals: Record<string, {
  src: string;
  source: string;
  photographer: string;
  alt: {ar: string; en: string};
}> = {
  "fashion-store": {
    src: "https://images.unsplash.com/photo-1621261027519-a71ac66d5a68?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/es/fotos/ropa-colgada-en-el-perchero-vFcfeKAKGlg",
    photographer: "Valeria Odnovol",
    alt: {ar:"متجر أزياء حقيقي به أرفف وقطع ملابس معروضة",en:"Clothing display in a real minimalist boutique"},
  },
  "clinic-booking": {
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/photos/hospital-lobby-reception-with-signage-nMyM7fxpokE",
    photographer: "Martha Dominguez de Gouveia",
    alt: {ar:"استقبال منشأة طبية - صورة توضيحية للقطاع",en:"A real healthcare reception, used as a sector illustration"},
  },
  "restaurant-launch": {
    src: "https://images.unsplash.com/photo-1776993298422-5b7df704c2c1?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/photos/elegant-restaurant-dining-area-with-set-tables-and-plush-seating-vfdeITtcEJI",
    photographer: "Franco Debartolo",
    alt: {ar:"قاعة مطعم حقيقية بطاولات وتجهيزات ضيافة",en:"Real restaurant dining area with tables and seating"},
  },
  "whatsapp-leads": {
    src: "https://images.unsplash.com/photo-1745970347652-8f22f5d7d3ba?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/photos/a-modern-office-space-with-stylish-decor-cFJcDGUWnes",
    photographer: "Deliberate Directions",
    alt: {ar:"مكتب استقبال شركة خدمات - صورة تمثّل بيئة العمل",en:"Modern business reception, a workflow industry illustration"},
  },
  "saas-dashboard": {
    src: "https://images.unsplash.com/photo-1770425616829-61d6912705ad?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/photos/modern-office-interior-with-glass-walls-and-walkways-V_yQ8IyCmYY",
    photographer: "E Vos",
    alt: {ar:"مكتب حديث بجدران زجاجية - تمثيل بصري لإدارة الأنظمة",en:"Modern glass office building interior representing enterprise operations"},
  },
  "service-business-website": {
    src: "https://images.unsplash.com/photo-1775135946153-52f7edd53a30?auto=format&fit=crop&w=1400&q=85",
    source: "https://unsplash.com/photos/modern-glass-office-buildings-against-a-pale-sky-yha3K_xFLqk",
    photographer: "Aliona Zahrai",
    alt: {ar:"مبانٍ مكتبية حقيقية بتصميم معماري حديث",en:"Contemporary glass office buildings"},
  },
};

export const portfolioTeaserIds = ["fashion-store","clinic-booking","whatsapp-leads"] as const;
