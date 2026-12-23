"use server";

import { Resend } from "resend";

import { site as placeholder } from "@/lib/site";
import { getSite } from "@/sanity/data";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so fields keep their input after React resets the form. */
  values?: Record<"name" | "email" | "project" | "message", string>;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = { name: 200, email: 254, project: 200, message: 10_000 };

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const project = String(formData.get("project") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const values = { name, email, project, message };
  const success: ContactState = {
    status: "success",
    message: `Thanks, ${name}. I’ll get back to you shortly.`,
  };

  // Hidden from people, so only bots fill it in. Don't tell them it failed.
  if (formData.get("leave_blank")) return success;

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email.";
  if (message.length < 10) errors.message = "Tell me a little more about your project.";

  if (name.length > MAX_LENGTH.name) errors.name = "Please use a shorter name.";
  if (email.length > MAX_LENGTH.email) errors.email = "Please enter a valid email.";
  if (message.length > MAX_LENGTH.message) errors.message = "Please shorten your message.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const site = await getSite();
  const sent = await sendEmail(
    { ...values, project: project.slice(0, MAX_LENGTH.project) },
    process.env.CONTACT_TO_EMAIL || site.email,
  );
  if (!sent) {
    return {
      status: "error",
      message: `Your message couldn’t be sent. Please email me at ${site.email} instead.`,
      values,
    };
  }

  return success;
}

async function sendEmail(
  values: NonNullable<ContactState["values"]>,
  to: string,
) {
  const apiKey = process.env.RESEND_API_KEY;
  // The placeholder address belongs to someone else, so never send there.
  if (!apiKey || to === placeholder.email) {
    console.error(
      "[contact] Not sent: set RESEND_API_KEY and a real email in the site settings.",
    );
    return false;
  }

  const { name, email, project, message } = values;
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `New message from ${name}`.replace(/\s+/g, " "),
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      project && `Project: ${project}`,
      `\n${message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  // Log the reason only, never the visitor's details.
  if (error) console.error("[contact] Resend:", error.name, error.message);
  return !error;
}
