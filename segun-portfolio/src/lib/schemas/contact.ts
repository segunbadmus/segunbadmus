import { z } from "zod";

const CONTACT_FORM_LIMITS = {
  name: { min: 2, max: 100 },
  message: { min: 10, max: 5000 },
} as const;

const { name: nameLimits, message: msgLimits } = CONTACT_FORM_LIMITS;

/**
 * Base contact form fields (name, email, message).
 * Uses local validation limits for the UI-only contact form.
 */
const baseContactFields = {
  name: z
    .string()
    .trim()
    .min(nameLimits.min, { error: `Name must be at least ${nameLimits.min} characters` })
    .max(nameLimits.max, { error: `Name must be less than ${nameLimits.max} characters` })
    .describe("User's full name"),
  email: z
    .email({ error: "Please enter a valid email address" })
    .describe("Valid email address for contact response"),
  message: z
    .string()
    .trim()
    .min(msgLimits.min, { error: `Message must be at least ${msgLimits.min} characters` })
    .max(msgLimits.max, { error: `Message must be less than ${msgLimits.max} characters` })
    .describe("Contact message content"),
};

/**
 * Contact form schema for client-side validation.
 * Includes only the visible form fields.
 * Uses looseObject to allow additional fields from form submission.
 */
export const contactFormSchema = z.looseObject(baseContactFields);

/** Inferred contact form payload from contactFormSchema. */
export type ContactFormData = z.infer<typeof contactFormSchema>;
