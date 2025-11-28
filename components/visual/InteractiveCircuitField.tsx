"use client";

import { useMemo } from "react";

type CircuitFieldProps = {
  mouse: { x: number; y: number } | null;
};

/**
 * Subtle circuit-board style background that reacts to mouse position.
 * - Uses a small grid of "nodes" + "traces"
 * - Each node moves/brightens slightly when the mouse is near it
 * - Designed to sit BEHIND hero text (pointer-events: none)
 */
export default function InteractiveCircuitField({ mouse }: CircuitFieldProps) {
  const ROWS = 6;
  const COLS = 10;

  // We pre-generate a small grid of nodes
  const nodes = useMemo(() => {
    const arr: {
      id: string;
      row: number;
      col: number;
      orientation: "h" | "v";
    }[] = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        arr.push({
          id: `${r}-${c}`,
          row: r,
          col: c,
          // Alternate between horizontal + vertical traces for variety
          orientation: (r + c) % 2 === 0 ? "h" : "v",
        });
      }
    }
    return arr;
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0">
      <svg
        className="h-full w-full"
        viewBox="0 0 1000 520"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Soft gradient background */}
        <defs>
          <radialGradient id="circuitGlow" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#eef2ff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect
          x="0"
          y="0"
          width="1000"
          height="520"
          fill="url(#circuitGlow)"
        />

        {nodes.map((node) => {
          const x = 60 + (node.col / (COLS - 1 || 1)) * 880; // padding 60, 60
          const y = 80 + (node.row / (ROWS - 1 || 1)) * 360; // padding top/bot

          let influence = 0;

          if (mouse) {
            const dx = mouse.x - x;
            const dy = mouse.y - y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            const MAX_DIST = 220; // how far mouse "reaches"
            if (dist < MAX_DIST) {
              influence = 1 - dist / MAX_DIST; // 0 → 1
            }
          }

          const offset = influence * 10; // how much node moves
          const opacity = 0.12 + influence * 0.55;
          const glowOpacity = 0.1 + influence * 0.4;

          const lineLength = 40 + influence * 20;

          const isHorizontal = node.orientation === "h";

          return (
            <g key={node.id}>
              {/* Trace (line) */}
              <line
                x1={x - (isHorizontal ? lineLength / 2 : 0)}
                y1={y + (isHorizontal ? 0 : -lineLength / 2)}
                x2={x + (isHorizontal ? lineLength / 2 : 0)}
                y2={y + (isHorizontal ? 0 : lineLength / 2)}
                stroke="#4f46e5"
                strokeWidth={1.2}
                strokeOpacity={opacity}
              />

              {/* Glow around node */}
              <circle
                cx={x}
                cy={y - offset}
                r={10}
                fill="#4f46e5"
                fillOpacity={glowOpacity}
              />

              {/* Core node */}
              <circle
                cx={x}
                cy={y - offset}
                r={3}
                fill="#4f46e5"
                fillOpacity={0.9}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
