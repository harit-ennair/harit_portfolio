import { Children, type ReactNode } from "react";

export function AnimatedTimeline({ children }: { children: ReactNode }) {
  return <div className="timeline-container">{Children.map(children, child => (
    <div className="timeline-entry">
      <span className="entry-rule" aria-hidden="true" /><span className="entry-marker" aria-hidden="true" />
      {child}
    </div>
  ))}</div>;
}
