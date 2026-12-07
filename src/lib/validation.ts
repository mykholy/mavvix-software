import { z } from "zod";

const leadAttributionSchema = z.object({
  landingPage: z.string().max(200).optional(),
  referrer: z.string().max(500).optional(),
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
  utmContent: z.string().max(120).optional(),
  utmTerm: z.string().max(120).optional(),
}).optional();

export const contactLeadSchema = z.object({
  locale: z.enum(["ar", "en"]),
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(6, "Phone is required").max(32),
  email: z.string().trim().email("Invalid email").max(150).optional().or(z.literal("")),
  businessType: z.string().trim().max(140).default(""),
  requestedService: z.string().trim().min(2, "Requested service is required").max(140),
  currentLink: z.string().max(300).optional().or(z.literal("")),
  budget: z.string().max(100).default(""),
  contentReady: z.string().max(100).default(""),
  startTime: z.string().max(100).default(""),
  description: z.string().trim().min(10, "Project description is required").max(3000),
  preferredContact: z.string().max(100).default(""),
  attribution: leadAttributionSchema,
});

export type ContactLeadInput = z.infer<typeof contactLeadSchema>;

// Agency enquiries share the verified intake endpoint but have a separate contract.
export const partnerLeadSchema = z.object({
  locale: z.enum(["ar", "en"]),
  name: z.string().trim().min(2).max(100),
  agency: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(150),
  website: z.union([z.literal(""), z.string().url().max(200)]),
  need: z.string().min(2).max(160),
  model: z.string().min(2).max(160),
  timeline: z.string().min(2).max(160),
  brief: z.string().trim().min(20).max(3000),
  preferredChannel: z.enum(["email", "whatsapp"]),
  attribution: leadAttributionSchema,
});
export type PartnerLeadInput = z.infer<typeof partnerLeadSchema>;

/** Public intake contexts are for validation/routing, not authorization. Keep the persisted
 * contact contract unchanged for legacy storage and Laravel control API compatibility. */
export const growthContextSchema = z.discriminatedUnion("kind", [
  z.object({kind:z.literal("campaign"),sector:z.enum(["home-care","travel","construction"]),company:z.string().trim().min(2).max(120),role:z.enum(["owner","decision-maker","researcher"])}),
  z.object({kind:z.literal("referral"),region:z.string().trim().min(2).max(100),experience:z.string().trim().min(2).max(120),role:z.string().trim().min(2).max(120),network:z.string().trim().min(10).max(900),consent:z.literal(true)}),
]);
export type GrowthContext = z.infer<typeof growthContextSchema>;
export function prepareGrowthContact(input: ContactLeadInput, raw:unknown, refererPath = ""): ContactLeadInput | null {
  const attributionPath=input.attribution?.landingPage??"";
  const page=[refererPath,attributionPath].find(p=>/^\/(ar|en)\/(campaigns\/|referral-partners(?:\/|$))/.test(p))??"";
  const referral=input.requestedService==="Referral partner application"||input.businessType==="Referral partner"||/\/referral-partners(?:\/|$)/.test(page);
  const campaign=/\/campaigns\//.test(page);
  if(raw===undefined&&!referral&&!campaign)return input;
  const parsed=growthContextSchema.safeParse(raw);
  if(!parsed.success)return null;
  const context=parsed.data;
  if(referral&&context.kind!=="referral"||campaign&&context.kind!=="campaign")return null;
  if(context.kind==="campaign"){
    if(!input.businessType.trim()||!input.budget.trim()||!input.startTime.trim())return null;
    if(campaign&&!page.endsWith("/"+context.sector)&&!page.endsWith("/"+context.sector+"/"))return null;
    const description=["CAMPAIGN: "+context.sector,"Company: "+context.company.replace(/[\r\n]+/g," "),"Decision role: "+context.role,"",input.description].join("\n");
    if(description.length>3000)return null;
    return {...input,description,attribution:{...input.attribution,landingPage:"/"+input.locale+"/campaigns/"+context.sector}};
  }
  const description=["REFERRAL_PARTNER_APPLICATION","Region: "+context.region,"Experience: "+context.experience,"Role: "+context.role,"Network: "+context.network,"Commission-only cooperation acknowledged."].join("\n");
  return {...input,businessType:"Referral partner",requestedService:"Referral partner application",description,attribution:{...input.attribution,landingPage:"/"+input.locale+"/referral-partners"}};
}
