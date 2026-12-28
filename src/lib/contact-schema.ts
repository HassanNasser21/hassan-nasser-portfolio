import { z } from "zod";

/** Rules for the contact form, shared by the form and the server. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Your message should be at least 10 characters.")
    .max(2000, "Your message must be under 2000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
