import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE } from "../theme";

/** Progression 0 → 1 d'un tracé, avec la courbe commune. */
export const useDraw = (delay: number, duration: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    ...CLAMP,
    easing: EASE.inOut,
  });
};

/** Chemin SVG qui se dessine comme un trait de plume. */
export const DrawPath: React.FC<{
  d: string;
  color: string;
  delay?: number;
  duration?: number;
  width?: number;
}> = ({ d, color, delay = 0, duration = 40, width = 4 }) => {
  const progress = useDraw(delay, duration);

  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - progress}
      opacity={progress > 0 ? 1 : 0}
    />
  );
};
