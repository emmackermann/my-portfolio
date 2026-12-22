import Link from "next/link";

import { Container } from "@/components/container";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 pt-24 text-center">
      <p className="text-sm tracking-[0.3em] text-brand uppercase">404</p>
      <h1 className="text-4xl sm:text-5xl">This frame is missing.</h1>
      <p className="text-foreground/75">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link href="/color-grading" className={buttonVariants({ size: "lg" })}>
        Back to the portfolio
      </Link>
    </Container>
  );
}
