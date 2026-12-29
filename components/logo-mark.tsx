"use client";

import type { ReactNode } from "react";

/** Animated HE monogram. Same geometry as public/logo.svg, split into strokes so each can draw in. */
const strokes = [
  { x: 8, y: 12, width: 8, height: 40, draw: "up" },
  { x: 28, y: 12, width: 8, height: 40, draw: "down" },
  { x: 8, y: 28, width: 28, height: 8, draw: "across" },
  { x: 28, y: 12, width: 28, height: 8, draw: "across" },
  { x: 28, y: 28, width: 24, height: 8, draw: "across" },
  { x: 28, y: 44, width: 28, height: 8, draw: "across" },
];

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox="8 12 48 40" aria-hidden="true">
      {strokes.map(({ draw, ...rect }, index) => <rect key={index} className={`logo-${draw}`} {...rect} />)}
    </svg>
  );
}

/** Redraws the mark inside `root`, unless it is still drawing. */
function replayLogo(root: Element) {
  const animations = root.querySelector(".logo-mark")?.getAnimations({ subtree: true }) ?? [];
  if (animations.some((animation) => animation.playState === "running")) return;
  animations.forEach((animation) => {
    animation.currentTime = 0;
    animation.play();
  });
}

/** HE mark next to the name. Place inside the home link; hovering redraws the mark. */
export function BrandLockup({ children }: { children?: ReactNode }) {
  return (
    <div className="brand-lockup" onPointerEnter={(event) => replayLogo(event.currentTarget)}>
      <LogoMark />
      <div>{children ?? <>HARIT<br />ENNAIR<span>.</span></>}</div>
    </div>
  );
}
