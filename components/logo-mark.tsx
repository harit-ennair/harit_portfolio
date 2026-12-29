"use client";

import type { ReactNode } from "react";

/** Animated HE monogram, turned a quarter clockwise. Same geometry as public/logo.svg, split into strokes so each can draw in. */
const strokes = [
  { x: 12, y: 8, width: 40, height: 8, draw: "right" },
  { x: 12, y: 28, width: 40, height: 8, draw: "left" },
  { x: 28, y: 8, width: 8, height: 28, draw: "down" },
  { x: 12, y: 28, width: 8, height: 28, draw: "down" },
  { x: 28, y: 28, width: 8, height: 24, draw: "down" },
  { x: 44, y: 28, width: 8, height: 28, draw: "down" },
];

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox="12 8 40 48" aria-hidden="true">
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
    <div className="brand-lockup" lang="en" dir="ltr" onPointerEnter={(event) => replayLogo(event.currentTarget)}>
      <LogoMark />
      <div>{children ?? <>HARIT<br />ENNAIR<span>.</span></>}</div>
    </div>
  );
}
