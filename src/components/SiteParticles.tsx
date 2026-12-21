"use client";

import Particles from "./Particles";
import ParticleField from "./ParticleField";

// Shared particle layer for every page: white drifting dust and twinkling
// white stars. Fixed to the screen by default.
const PALETTE = ["255, 255, 255"];

export default function SiteParticles({
  className = "fixed inset-0 z-0",
  density = 1.2,
  quantity = 200,
}: {
  className?: string;
  density?: number;
  quantity?: number;
}) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <ParticleField className="absolute inset-0 h-full w-full" density={density} accent={false} />
      <Particles
        className="absolute inset-0 h-full w-full"
        quantity={quantity}
        staticity={36}
        ease={20}
        colors={PALETTE}
        intensity={1.25}
      />
    </div>
  );
}
