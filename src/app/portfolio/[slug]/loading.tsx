import { Container } from "@/components/container";

// Instant shell shown while a project's params resolve during navigation.
export default function ProjectLoading() {
  return (
    <div
      aria-busy
      aria-label="Loading project"
      className="flex animate-pulse flex-col gap-16 pt-12 sm:pt-16"
    >
      <Container className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-6">
          <div className="h-12 w-3/4 bg-muted" />
          <div className="flex flex-col gap-3">
            <div className="h-6 w-1/2 bg-muted" />
            <div className="h-6 w-1/3 bg-muted" />
            <div className="h-6 w-2/5 bg-muted" />
          </div>
        </div>
        <div className="flex flex-col gap-3 md:pt-20">
          <div className="h-4 w-full bg-muted" />
          <div className="h-4 w-full bg-muted" />
          <div className="h-4 w-2/3 bg-muted" />
        </div>
      </Container>
      <Container>
        <div className="aspect-video bg-muted" />
      </Container>
    </div>
  );
}
