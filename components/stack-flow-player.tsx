"use client";

import { Player } from "@remotion/player";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useEffect, useState } from "react";

const FPS = 30;
const DURATION_IN_FRAMES = 90;
const WIDTH = 32;
const HEIGHT = 180;

function StackFlow() {
  const frame = useCurrentFrame();
  const progress = frame / DURATION_IN_FRAMES;
  const y = interpolate(progress, [0, 1], [0, HEIGHT], { extrapolateRight: "clamp" });
  const opacity = interpolate(progress, [0, 0.08, 0.84, 1], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent", justifyContent: "flex-start", alignItems: "center" }}>
      <span
        style={{
          position: "absolute",
          top: y,
          left: "50%",
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: "#fff",
          boxShadow: "0 0 0 2px rgba(23, 23, 23, 0.3), 0 0 10px rgba(255, 255, 255, 0.7)",
          opacity,
          transform: "translate(-50%, -50%)",
        }}
      />
    </AbsoluteFill>
  );
}

export function StackFlowPlayer() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduceMotion(preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  if (reduceMotion) {
    return <span className="stack-flow-static" aria-hidden="true" />;
  }

  return (
    <Player
      component={StackFlow}
      durationInFrames={DURATION_IN_FRAMES}
      compositionWidth={WIDTH}
      compositionHeight={HEIGHT}
      fps={FPS}
      initialFrame={15}
      autoPlay
      loop
      controls={false}
      clickToPlay={false}
      initiallyMuted
      acknowledgeRemotionLicense
      style={{ width: WIDTH, height: HEIGHT, backgroundColor: "transparent" }}
    />
  );
}
