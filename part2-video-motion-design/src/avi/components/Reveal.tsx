import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, EASE } from "../theme";

/**
 * Apparition typographique par masque : le contenu monte derrière une ligne
 * invisible. Effet sobre, lisible, sans flou ni rebond.
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, duration = 22, style }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ overflow: "hidden", paddingBottom: "0.08em", ...style }}>
      <div
        style={{
          translate: `0px ${interpolate(frame, [delay, delay + duration], [110, 0], {
            ...CLAMP,
            easing: EASE.out,
          })}%`,
          opacity: interpolate(frame, [delay, delay + duration * 0.6], [0, 1], CLAMP),
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Fondu + léger glissement vertical, pour les textes secondaires. */
export const FadeUp: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, duration = 20, distance = 24, style }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        opacity: interpolate(frame, [delay, delay + duration], [0, 1], CLAMP),
        translate: `0px ${interpolate(frame, [delay, delay + duration], [distance, 0], {
          ...CLAMP,
          easing: EASE.out,
        })}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
