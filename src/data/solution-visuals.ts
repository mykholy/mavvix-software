/**
 * Stock photos illustrate business sectors only; none shows a Mavvix client project.
 * Source URLs link to the original Unsplash image with photographer/license details.
 */
export type SolutionVisual = { src: string; source?: string; credit?: string; fit?: "cover" | "contain"; alt: { ar: string; en: string } };
const img=(id: string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;
export const solutionVisuals: Record<string,SolutionVisual> = {
 "maintenance-workshop-management": {
   src:img("photo-1768051579338-3dc694863efc"),
   source:"https://unsplash.com/photos/entrance-to-a-cluttered-electronics-repair-shop-voszGFTXEuE",
   credit:"Ruth Leong",
   alt:{ar:"محل لصيانة وبيع الأجهزة المنزلية — صورة توضيحية للقطاع",en:"Electronics and appliance repair shop — illustrative industry photo"}
 },
 "clinic-appointments-operations": {
   src:img("photo-1519494026892-80bbd2d6fd0d"),
   source:"https://unsplash.com/photos/hospital-lobby-reception-with-signage-nMyM7fxpokE",
   credit:"Martha Dominguez de Gouveia",
   alt:{ar:"منطقة استقبال منشأة طبية — صورة قطاعية",en:"Healthcare reception — industry photography"}
 },
 "training-centers-management": {
   src:img("photo-1627560985113-ab67e8031f40"),
   source:"https://unsplash.com/photos/people-sitting-on-chairs-inside-room-bxsF7Gq8h-w",
   credit:"Summer Summer",
   alt:{ar:"قاعة محاضرات بها طلاب — صورة توضيحية لمركز تدريب",en:"Students in a lecture hall — training center illustration"}
 },
 "field-service-work-orders": {
   src:img("photo-1745970347652-8f22f5d7d3ba"),
   source:"https://unsplash.com/photos/a-modern-office-space-with-stylish-decor-cFJcDGUWnes",
   credit:"Deliberate Directions",
   alt:{ar:"مكتب إدارة أعمال حديث — صورة تمثل التنسيق مع فريق العمل",en:"Modern operations office — illustration of service coordination"}
 },
 "wholesale-distribution-operations": {
   src:img("photo-1749244768351-2726dc23d26c"),
   source:"https://unsplash.com/photos/a-warehouse-is-filled-with-shelves-and-boxes-M7G_m5XJ-go",
   credit:"Russ Murray",
   alt:{ar:"ممر مستودع للبضائع وعمليات التوزيع",en:"Warehouse storage aisles and inventory racks"}
 },
 "ecommerce-order-operations": {
   src:"/images/mavvix/06-ecommerce/ecommerce-hero-storefront-cart-checkout.webp",
   fit:"contain",
   alt:{ar:"تصور لرحلة متجر إلكتروني من تصفح المنتجات والسلة إلى تأكيد الطلب",en:"Illustrative e-commerce storefront, checkout and order journey"}
 },
 "laravel-agency-backend": {
   src:img("photo-1770425616829-61d6912705ad"),
   source:"https://unsplash.com/photos/modern-office-interior-with-glass-walls-and-walkways-V_yQ8IyCmYY",
   credit:"E Vos",
   alt:{ar:"مساحة مكتب حديثة تمثل فرق تطوير الأنظمة",en:"Modern office environment representing software teams"}
 }
};
