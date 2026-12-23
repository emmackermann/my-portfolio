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

export const metadata: Metadata = {
  title: "Services",
  description:
    "Color grading, look development, show LUTs and HDR deliverables for film, television, commercials and music videos.",
};

const services = [
  {
    title: "Color grading",
    description:
      "Full creative grade for features, series, shorts, commercials and music videos — shot matching, look design and beauty work.",
  },
  {
    title: "Look development",
    description:
      "Pre-production look tests and camera/LUT pipelines so the grade starts on set, not in the suite.",
  },
  {
    title: "Show LUTs & dailies",
    description:
      "Viewing LUTs and CDL workflows for on-set monitoring and editorial, keeping the director's intent consistent from day one.",
  },
  {
    title: "HDR & deliverables",
    description:
      "Dolby Vision and HDR10 trims, SDR versions and broadcast- or festival-ready masters in the formats you need.",
  },
];

const workflow = [
  { step: "Brief", text: "We talk references, tone and the story you want the image to tell." },
  { step: "Look", text: "I build a look on key scenes for you to react to before the full pass." },
  { step: "Grade", text: "Full grade, supervised in person or remotely with live streaming sessions." },
  { step: "Deliver", text: "Revisions, trims and final masters, checked and delivered to spec." },
];

export default function ServicesPage() {
  return (
    <Container className="flex flex-col gap-20 pt-12 sm:pt-16">
      <PageHeading>Services</PageHeading>

      <ul className="grid gap-4 sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.title}>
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

      <section className="flex flex-col gap-10">
        <h2 className="text-center text-3xl sm:text-4xl">Workflow</h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((item, i) => (
            <li key={item.step} className="flex flex-col gap-3">
              <span className="text-4xl font-medium tracking-tight text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Separator />
              <h3 className="text-xl">{item.step}</h3>
              <p className="text-foreground/80">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col items-center gap-6 text-center">
        <h2 className="text-3xl text-balance sm:text-4xl">
          Have a project in mind?
        </h2>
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
