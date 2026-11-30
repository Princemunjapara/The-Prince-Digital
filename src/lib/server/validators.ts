import { z } from "zod";
import { inquirySchema } from "@/lib/forms";

export const publicListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(50).optional(),
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().max(120).optional(),
  sort: z.enum(["newest", "oldest", "title"]).optional(),
});

export const searchQuerySchema = z.object({
  q: z
    .string()
    .trim()
    .min(2, "Query must be at least 2 characters.")
    .max(100, "Query is too long."),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(50).optional(),
});

export const contactBodySchema = inquirySchema.extend({
  // Honeypot — humans leave empty; bots that fill it are ignored in the route.
  website: z.string().optional(),
});

export const quoteBodySchema = inquirySchema.extend({
  website: z.string().optional(),
});

export type ContactBody = z.infer<typeof contactBodySchema>;
export type QuoteBody = z.infer<typeof quoteBodySchema>;
