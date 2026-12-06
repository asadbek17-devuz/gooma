import { z } from "zod";

export const contactSchema = z
  .object({
    name: z.string().trim().min(1, "name").max(80, "name"),
    contact: z.string().trim().min(3, "contact").max(80, "contact"),
    message: z.string().trim().min(10, "message").max(2000, "message"),
    website: z.string().max(500).optional(),
    startedAt: z.number().int().positive(),
  })
  .strict();

export type ContactPayload = z.infer<typeof contactSchema>;

export type ContactField = "name" | "contact" | "message" | "form";

export const contactFieldNames: Array<Exclude<ContactField, "form">> = [
  "name",
  "contact",
  "message",
];
