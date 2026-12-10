import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { LogoBug } from "../components/LogoBug";
import { useDraw } from "../components/Draw";
import { FadeUp, Reveal } from "../components/Reveal";
import { CONTENT } from "../content";
import { FONTS } from "../fonts";
import { CLAMP, EASE, THEMES } from "../theme";
import { ENTER } from "../timeline";

/**
 * Scène 7 — la phrase d'accroche du site, ligne par ligne,
 * puis le trait relie les lieux d'intervention.
 */
export const Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const theme = THEMES.creme;
  const d = ENTER;

  const places = CONTENT.tagline.places;
  const xs = [245, 540, 835];
  const line = useDraw(d + 28, 26);

  return (
    <AbsoluteFill>
      <Background theme={theme} gridOpacity={0.05} />
      <LogoBug theme={theme} />
      <AbsoluteFill style={{ alignItems: "center", flexDirection: "column", paddingTop: 560 }}>
        {CONTENT.tagline.lines.map((l, i) => (
          <Reveal key={l.text} delay={d + i * 7} duration={24}>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontWeight: 500,
                fontStyle: l.emphasis ? "italic" : "normal",
                fontSize: l.emphasis ? 112 : 88,
                lineHeight: 1.12,
                color: l.emphasis ? theme.accent : theme.foreground,
                textAlign: "center",
              }}
            >
              {l.text}
            </div>
          </Reveal>
        ))}
      </AbsoluteFill>

      {/* lieux reliés par le trait */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        <line
          x1={xs[0]}
          x2={xs[0] + (xs[2] - xs[0]) * line}
          y1={1250}
          y2={1250}
          stroke={theme.accent}
          strokeWidth={4}
        />
        {xs.map((x, i) => {
          const pop = interpolate(frame, [d + 28 + i * 9, d + 42 + i * 9], [0, 1], {
            ...CLAMP,
            easing: EASE.out,
          });
          return (
            <g key={x} opacity={pop}>
              <circle cx={x} cy={1250} r={14 * pop} fill={theme.background} stroke={theme.accent} strokeWidth={4} />
              <circle cx={x} cy={1250} r={5 * pop} fill={theme.accent} />
            </g>
          );
        })}
      </svg>
      {xs.map((x, i) => (
        <div key={x} style={{ position: "absolute", top: 1292, left: x - 170, width: 340 }}>
          <FadeUp delay={d + 34 + i * 9} distance={14}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontWeight: 600,
                fontSize: 32,
                letterSpacing: "0.1em",
                lineHeight: 1.35,
                textTransform: "uppercase",
                color: theme.foreground,
                textAlign: "center",
                whiteSpace: "pre-line",
              }}
            >
              {places[i]}
            </div>
          </FadeUp>
        </div>
      ))}
    </AbsoluteFill>
  );
};
