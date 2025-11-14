"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadStarsPreset } from "@tsparticles/preset-stars";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticlesStarfield() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadStarsPreset(engine);
    }).then(() => setReady(true));
  }, []);

  const options = useMemo<ISourceOptions>(
    () => ({
      preset: "stars",
      background: { color: { value: "transparent" } },
      fullScreen: { enable: false },
      detectRetina: true,
      fpsLimit: 60,
      particles: {
        number: { value: 200 },
        color: { value: "#ffffff" },
        opacity: {
          value: { min: 0.3, max: 0.8 },
          animation: { enable: true, speed: 1, sync: false },
        },
        size: {
          value: { min: 0.7, max: 2 },
          animation: { enable: true, speed: 2, sync: false },
        },
        move: {
          enable: true,
          speed: 0.05,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" },
        },
      },
    }),
    []
  );

  if (!ready) return null;

  return (
    <Particles id="tsparticles" className="absolute inset-0" options={options} />
  );
}
