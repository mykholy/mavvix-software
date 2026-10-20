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
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(6, "Phone is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  businessType: z.string().min(2, "Business type is required"),
  requestedService: z.string().min(2, "Requested service is required"),
  currentLink: z.string().optional().or(z.literal("")),
  budget: z.string().min(1, "Budget is required"),
  contentReady: z.string().min(1, "Content readiness is required"),
  startTime: z.string().min(1, "Start time is required"),
  description: z.string().min(10, "Project description is required"),
  preferredContact: z.string().min(1, "Preferred contact method is required"),
  attribution: leadAttributionSchema,
});

export type ContactLeadInput = z.infer<typeof contactLeadSchema>;
