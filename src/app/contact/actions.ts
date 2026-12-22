"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back so fields keep their input after React resets the form. */
  values?: Record<"name" | "email" | "project" | "message", string>;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const project = String(formData.get("project") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email.";
  if (message.length < 10) errors.message = "Tell me a little more about your project.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values: { name, email, project, message } };
  }

  // TODO: deliver the message — e.g. via Resend, Postmark or a CRM webhook.
  // Until then submissions are only logged on the server.
  console.info("[contact]", { name, email, project, message });

  return {
    status: "success",
    message: `Thanks, ${name}. I’ll get back to you shortly.`,
  };
}
