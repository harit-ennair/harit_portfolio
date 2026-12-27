import type { ReactNode } from "react";

export function AnimatedSection({ children, className, delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "up" | "right";
}) {
  return <div className={className} data-reveal={delay}>{children}</div>;
}
