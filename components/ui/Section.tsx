import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "muted" | "accent";
};

const variants = {
  default: "border-t border-rule bg-background",
  muted: "border-t border-rule bg-background",
  accent: "border-t border-accent bg-background",
};

export function Section({
  children,
  className,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", variants[variant], className)}>
      <Container>{children}</Container>
    </section>
  );
}
