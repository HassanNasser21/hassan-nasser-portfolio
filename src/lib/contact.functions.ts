import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { z } from "zod";
import { contactSchema } from "./contact-schema";

// `trap` is a hidden field a person leaves empty; a filled one is stored but never emailed.
const submitSchema = contactSchema.extend({ trap: z.string().max(200).optional() });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => submitSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, message });
    if (error) {
      console.error("contact submission failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true };
    // Emails the project's owner on every run, in the preview too.
    const result = await notifyOwner(
      {
        subject: "New message from your portfolio",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
