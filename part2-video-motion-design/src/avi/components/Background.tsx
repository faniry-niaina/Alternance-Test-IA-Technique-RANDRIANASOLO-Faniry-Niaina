import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, SceneTheme } from "../theme";

/**
 * Fond uni aux couleurs de la charte, avec une trame de plan d'architecte
 * très discrète qui glisse lentement.
 */
export const Background: React.FC<{ theme: SceneTheme; gridOpacity?: number }> = ({
  theme,
  gridOpacity = 0.06,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const step = 135;
  const columns = Math.ceil(width / step) + 1;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.background, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: gridOpacity,
          translate: `0px ${interpolate(frame, [0, durationInFrames], [0, -60], CLAMP)}px`,
        }}
      >
        <svg width={width} height={height + 120} style={{ position: "absolute", top: 0 }}>
          {new Array(columns).fill(0).map((_, i) => (
            <line
              key={i}
              x1={i * step}
              x2={i * step}
              y1={0}
              y2={height + 120}
              stroke={theme.muted}
              strokeWidth={1.5}
            />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
