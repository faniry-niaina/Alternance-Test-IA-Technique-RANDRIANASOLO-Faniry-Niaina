import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "../components/Background";
import { DrawPath } from "../components/Draw";
import { Kicker } from "../components/Kicker";
import { Logo } from "../components/Logo";
import { Trait } from "../components/Trait";
import { CONTENT } from "../content";
import { CLAMP, COLORS, EASE, THEMES } from "../theme";

/**
 * Scènes 1 + 2 — une porte se dessine et s'ouvre sur une lumière chaude,
 * puis le logo apparaît, souligné par le trait bordeaux.
 */
export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const theme = THEMES.nuit;
  const arch = "M360 1300 V840 A180 180 0 0 1 720 840 V1300";

  const open = interpolate(frame, [42, 84], [0, 1], { ...CLAMP, easing: EASE.inOut });
  const doorOut = interpolate(frame, [92, 118], [0, 1], { ...CLAMP, easing: EASE.inOut });
  const exit = interpolate(frame, [durationInFrames - 16, durationInFrames], [0, 1], {
    ...CLAMP,
    easing: EASE.inOut,
  });

  return (
    <AbsoluteFill>
      <Background theme={theme} />

      {/* Porte */}
      <AbsoluteFill
        style={{
          opacity: 1 - doorOut,
          scale: interpolate(doorOut, [0, 1], [1, 1.12]),
        }}
      >
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* lumière qui passe par la porte */}
          <path d={arch + " Z"} fill={COLORS.creme} opacity={open} />
          <path
            d="M360 1300 L720 1300 L900 1560 L180 1560 Z"
            fill={COLORS.creme}
            opacity={open * 0.12}
          />
          {/* battant bordeaux */}
          <g style={{ transformBox: "fill-box", transformOrigin: "left center", scale: `${1 - open * 0.8} 1` }}>
            <path
              d={arch + " Z"}
              fill={COLORS.bordeaux}
              opacity={interpolate(frame, [22, 40], [0, 1], CLAMP)}
            />
          </g>
          <DrawPath d={arch} color={COLORS.blanc} delay={2} duration={38} width={4} />
          <DrawPath d="M250 1300 H830" color={COLORS.blanc} delay={12} duration={30} width={3} />
        </svg>
      </AbsoluteFill>

      {/* Logo */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          opacity: 1 - exit,
          translate: `0px ${-40 * exit}px`,
        }}
      >
        <Logo width={600} delay={104} />
        <Trait width={200} thickness={6} color={COLORS.bordeaux} delay={116} duration={26} style={{ marginTop: 44 }} />
        <div style={{ marginTop: 52 }}>
          <Kicker color={COLORS.blanc} delay={132}>
            {CONTENT.opening.kicker}
          </Kicker>
        </div>
        <div style={{ marginTop: 18 }}>
          <Kicker color={COLORS.creme} delay={144} size={30}>
            {CONTENT.opening.place}
          </Kicker>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
