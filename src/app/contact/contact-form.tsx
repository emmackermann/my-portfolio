"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { sendContactMessage, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  // Wires an input to its error message for assistive technology.
  const errorProps = (name: keyof NonNullable<ContactState["errors"]>) =>
    state.errors?.[name]
      ? { "aria-invalid": true, "aria-describedby": `${name}-error` }
      : {};

  if (state.status === "success") {
    return (
      <p role="status" className="text-2xl text-balance">
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      {/* Trap for spam bots; people and screen readers never reach it. */}
      <div aria-hidden className="hidden">
        <input name="leave_blank" tabIndex={-1} autoComplete="off" />
      </div>
      <Field label="Name" name="name" error={state.errors?.name}>
        <Input
          id="name"
          name="name"
          defaultValue={state.values?.name}
          autoComplete="name"
          required
          className="h-11"
          {...errorProps("name")}
        />
      </Field>
      <Field label="Email" name="email" error={state.errors?.email}>
        <Input
          id="email"
          name="email"
          defaultValue={state.values?.email}
          type="email"
          autoComplete="email"
          required
          className="h-11"
          {...errorProps("email")}
        />
      </Field>
      <Field label="Project (optional)" name="project">
        <Input
          id="project"
          name="project"
          defaultValue={state.values?.project}
          placeholder="Feature film, commercial, music video…"
          className="h-11"
        />
      </Field>
      <Field label="Message" name="message" error={state.errors?.message}>
        <Textarea
          id="message"
          name="message"
          defaultValue={state.values?.message}
          rows={6}
          required
          {...errorProps("message")}
        />
      </Field>
      {state.message && (
        <p role="alert" className="text-destructive">
          {state.message}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="h-11 w-full px-6 text-base sm:w-fit"
      >
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactElement;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name} className="text-base">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
