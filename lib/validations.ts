import { z } from "zod";

export const SUBJECT_OPTIONS = [
  "General Enquiry",
  "Trading Community",
  "VIP Membership",
  "Business Collaboration",
  "Other",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters." })
    .max(100, { message: "Full name cannot exceed 100 characters." })
    .regex(/^[a-zA-Z\s'.\-]+$/, {
      message: "Full name should only contain letters, spaces, and standard punctuation.",
    }),
  email: z
    .string()
    .min(1, { message: "Email address is required." })
    .email({ message: "Please provide a valid email address." }),
  phone: z
    .string()
    .max(20, { message: "Phone number cannot exceed 20 characters." })
    .optional()
    .or(z.literal("")),
  subject: z.enum(SUBJECT_OPTIONS, {
    message: "Please select a valid enquiry subject.",
  }),
  message: z
    .string()
    .min(10, { message: "Please provide at least 10 characters in your message." })
    .max(2000, { message: "Message cannot exceed 2,000 characters." }),
  // Honeypot field for anti-spam (must remain empty for real humans)
  honeypot: z.string().max(0, { message: "Spam detected." }).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
