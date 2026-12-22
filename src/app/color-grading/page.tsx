import type { Metadata } from "next";

import { Container } from "@/components/container";
import { PageHeading } from "@/components/page-heading";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Color Grading Portfolio",
  description:
    "Selected color grading work across feature films, documentaries, commercials, music videos, short films and television.",
};

export default function ColorGradingPage() {
  return (
    <Container className="flex flex-col gap-10 pt-12 sm:pt-16">
      <PageHeading>Color Grading Portfolio</PageHeading>
      <PortfolioGrid projects={projects} />
    </Container>
  );
}
