import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { DrawPath } from "../components/Draw";
import { CLAMP, EASE, SceneTheme } from "../theme";

/** LOCATION — une porte qui s'entrouvre et une clé suspendue qui se balance. */
export const DoorKey: React.FC<{ theme: SceneTheme; delay?: number }> = ({ theme, delay = 0 }) => {
  const frame = useCurrentFrame();
  const stroke = theme.foreground;
  const arch = "M200 520 V230 A120 120 0 0 1 440 230 V520";

  const open = interpolate(frame, [delay + 46, delay + 86], [0, 1], { ...CLAMP, easing: EASE.inOut });
  const keyIn = interpolate(frame, [delay + 34, delay + 52], [0, 1], { ...CLAMP, easing: EASE.out });
  // balancier amorti autour du clou
  const t = Math.max(0, frame - (delay + 34));
  const swing = 16 * Math.sin(t * 0.16) * Math.exp(-t * 0.03);

  return (
    <svg viewBox="0 0 640 560" width="100%" height="100%">
      {/* lumière derrière la porte */}
      <path d={arch + " Z"} fill={theme.accent} opacity={open * 0.95} />
      {/* battant : se replie vers la charnière gauche */}
      <g
        style={{
          transformBox: "fill-box",
          transformOrigin: "left center",
          scale: `${1 - open * 0.72} 1`,
        }}
      >
        <path
          d={arch + " Z"}
          fill={theme.background}
          stroke={stroke}
          strokeWidth={3}
          opacity={interpolate(frame, [delay + 20, delay + 36], [0, 1], CLAMP)}
        />
        <circle
          cx={410}
          cy={390}
          r={7}
          fill={stroke}
          opacity={interpolate(frame, [delay + 30, delay + 40], [0, 1], CLAMP) * (1 - open)}
        />
      </g>
      {/* encadrement et seuil */}
      <DrawPath d={arch} color={stroke} delay={delay} duration={40} />
      <DrawPath d="M130 520 H510" color={stroke} delay={delay + 10} duration={30} />
      {/* clé suspendue */}
      <g opacity={keyIn} transform={`rotate(${swing} 540 250)`}>
        <circle cx={540} cy={250} r={5} fill={stroke} />
        <circle cx={540} cy={278} r={20} fill="none" stroke={stroke} strokeWidth={3} />
        <circle cx={540} cy={330} r={28} fill="none" stroke={stroke} strokeWidth={4} />
        <path
          d="M540 358 V470 M540 438 H562 M540 462 H568"
          fill="none"
          stroke={stroke}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
