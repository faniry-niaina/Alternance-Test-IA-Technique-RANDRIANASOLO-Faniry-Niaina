import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE } from "../theme";

/**
 * « Le Trait » : la ligne fine qui sert de fil conducteur à la vidéo.
 * Elle se trace depuis son centre (ou depuis un bord).
 */
export const Trait: React.FC<{
  width: number;
  color: string;
  thickness?: number;
  delay?: number;
  duration?: number;
  origin?: "center" | "left" | "right";
  style?: React.CSSProperties;
}> = ({ width, color, thickness = 4, delay = 0, duration = 24, origin = "center", style }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width,
        height: thickness,
        backgroundColor: color,
        transformOrigin: origin,
        scale: `${interpolate(frame, [delay, delay + duration], [0, 1], {
          ...CLAMP,
          easing: EASE.inOut,
        })} 1`,
        ...style,
      }}
    />
  );
};
