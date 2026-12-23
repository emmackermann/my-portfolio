import type { Metadata } from "next";

import { Container } from "@/components/container";
import { getSite } from "@/sanity/data";

import { ContactForm } from "./contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();

  return {
    title: "Contact",
    description: `Get in touch with ${site.name} about color grading for your next project.`,
  };
}

export default async function ContactPage() {
  const site = await getSite();

  return (
    <Container className="grid gap-12 pt-12 sm:pt-16 md:grid-cols-2 md:gap-16">
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl sm:text-5xl">Contact</h1>
        <p className="max-w-md text-lg leading-relaxed text-foreground/85">
          Tell me about your project — format, timeline and the feeling you’re
          after. I usually reply within one working day.
        </p>
        <dl className="mt-4 flex flex-col gap-4 text-lg">
          <div>
            <dt className="text-sm text-muted-foreground">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="hover:text-brand">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Phone</dt>
            <dd>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="hover:text-brand"
              >
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Based in</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </Container>
  );
}
