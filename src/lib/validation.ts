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
  businessType: z.string().trim().min(2, "Business type is required").max(140),
  requestedService: z.string().trim().min(2, "Requested service is required").max(140),
  currentLink: z.string().max(300).optional().or(z.literal("")),
  budget: z.string().min(1, "Budget is required").max(100),
  contentReady: z.string().min(1, "Content readiness is required").max(100),
  startTime: z.string().min(1, "Start time is required").max(100),
  description: z.string().trim().min(10, "Project description is required").max(3000),
  preferredContact: z.string().min(1, "Preferred contact method is required").max(100),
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
