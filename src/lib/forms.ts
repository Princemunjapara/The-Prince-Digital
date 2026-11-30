import { z } from "zod";
import { services } from "@/lib/demo-content";

export const serviceOptions = services.map((service) => service.title);

export const budgetOptions = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "ASAP",
  "2–4 weeks",
  "1–2 months",
  "3+ months",
  "Flexible",
] as const;

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number we can reach.")
    .max(20, "Phone number looks too long."),
  company: z.string().trim().min(1, "Enter a company or brand name."),
  services: z
    .array(z.string())
    .min(1, "Select at least one required service."),
  budget: z.string().min(1, "Select a budget range."),
  timeline: z.string().min(1, "Select a timeline."),
  description: z
    .string()
    .trim()
    .min(20, "Share a short project description (20+ characters)."),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

export function formatInquiryBody(values: InquiryValues): string {
  return [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Company: ${values.company}`,
    `Services: ${values.services.join(", ")}`,
    `Budget: ${values.budget}`,
    `Timeline: ${values.timeline}`,
    "",
    values.description,
  ].join("\n");
}
