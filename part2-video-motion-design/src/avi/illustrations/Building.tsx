import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { DrawPath } from "../components/Draw";
import { CLAMP, EASE, SceneTheme } from "../theme";

/** Ordre d'allumage des fenêtres (fixe, pour un rendu identique à chaque export). */
const ORDER = [7, 2, 13, 0, 10, 16, 5, 11, 3, 15, 8, 1, 14, 6, 9, 17, 4, 12];

/** GESTION — un immeuble suivi au quotidien : les fenêtres s'allument une à une. */
export const Building: React.FC<{ theme: SceneTheme; delay?: number }> = ({ theme, delay = 0 }) => {
  const frame = useCurrentFrame();
  const stroke = theme.foreground;

  const windows = new Array(18).fill(0).map((_, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    return { x: 230 + col * 64, y: 112 + row * 58, i };
  });

  return (
    <svg viewBox="0 0 640 560" width="100%" height="100%">
      <DrawPath d="M60 520 H580" color={stroke} delay={delay} duration={30} />
      {/* immeuble principal */}
      <DrawPath d="M200 520 V80 H440 V520" color={stroke} delay={delay + 6} duration={40} />
      {/* bâtiments voisins */}
      <DrawPath d="M200 268 H92 V520" color={stroke} delay={delay + 18} duration={26} width={3} />
      <DrawPath d="M440 316 H548 V520" color={stroke} delay={delay + 22} duration={26} width={3} />
      {/* fenêtres principales */}
      {windows.map((w) => {
        const start = delay + 40 + ORDER.indexOf(w.i) * 3;
        const light = interpolate(frame, [start, start + 12], [0, 1], { ...CLAMP, easing: EASE.out });
        return (
          <g key={w.i}>
            <rect x={w.x} y={w.y} width={44} height={38} fill={theme.muted} opacity={light * 0.92} />
            <rect
              x={w.x}
              y={w.y}
              width={44}
              height={38}
              fill="none"
              stroke={stroke}
              strokeWidth={2}
              opacity={interpolate(frame, [delay + 26, delay + 40], [0, 0.55], CLAMP)}
            />
          </g>
        );
      })}
      {/* fenêtres des voisins */}
      {[
        [120, 300],
        [120, 380],
        [470, 350],
        [470, 430],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={50}
          height={40}
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          opacity={interpolate(frame, [delay + 34 + i * 4, delay + 48 + i * 4], [0, 0.45], CLAMP)}
        />
      ))}
      {/* porte d'entrée */}
      <rect
        x={294}
        y={468}
        width={52}
        height={52}
        fill={theme.accent}
        opacity={interpolate(frame, [delay + 30, delay + 46], [0, 1], CLAMP)}
      />
    </svg>
  );
};
