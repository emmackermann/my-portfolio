import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/container";
import { PageHeading } from "@/components/page-heading";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getServicesPage } from "@/sanity/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Color grading, look development, show LUTs and HDR deliverables for film, television, commercials and music videos.",
};

export default async function ServicesPage() {
  const page = await getServicesPage();

  return (
    <Container className="flex flex-col gap-20 pt-12 sm:pt-16">
      <PageHeading>Services</PageHeading>

      <ul className="grid gap-4 sm:grid-cols-2">
        {page.services.map((service) => (
          <li key={service._key}>
            <Card className="h-full bg-card/50">
              <CardHeader>
                <CardTitle className="font-heading text-2xl font-normal tracking-tight">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed text-foreground/80">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      {page.workflow.length > 0 && (
        <section className="flex flex-col gap-10">
          <h2 className="text-center text-3xl sm:text-4xl">Workflow</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.workflow.map((item, i) => (
              <li key={item._key} className="flex flex-col gap-3">
                <span className="text-4xl font-medium tracking-tight text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Separator />
                <h3 className="text-xl">{item.title}</h3>
                <p className="text-foreground/80">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="flex flex-col items-center gap-6 text-center">
        {page.closingTitle && (
          <h2 className="text-3xl text-balance sm:text-4xl">
            {page.closingTitle}
          </h2>
        )}
        <Link
          href="/contact"
          className={buttonVariants({ size: "lg", className: "h-11 px-6 text-base" })}
        >
          Request a quote
        </Link>
      </section>
    </Container>
  );
}
