"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const FlowField = dynamic(
  () =>
    import("@designcodeio/threeui/components/FlowField").then(
      (mod) => mod.FlowField
    ),
  { ssr: false }
);

export function ThreeBackdrop({
  opacity = 0.55,
  speed = 0.45,
}: {
  opacity?: number;
  speed?: number;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070b14]"
    >
      {!reducedMotion && (
        <div className="absolute inset-0">
          <FlowField
            mode="dark"
            speed={speed}
            opacity={opacity}
            density={0.8}
            className="h-full w-full"
          />
        </div>
      )}
      {/* Scrim preserves >=4.5:1 text contrast while letting the 3D field breathe */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/30 via-[#070b14]/55 to-[#070b14]/90" />
    </div>
  );
}
