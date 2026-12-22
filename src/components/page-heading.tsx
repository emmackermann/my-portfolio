import { cn } from "@/lib/utils";

export function PageHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={cn(
        "text-center text-4xl text-balance sm:text-5xl lg:text-6xl",
        className,
      )}
    >
      {children}
    </h1>
  );
}
