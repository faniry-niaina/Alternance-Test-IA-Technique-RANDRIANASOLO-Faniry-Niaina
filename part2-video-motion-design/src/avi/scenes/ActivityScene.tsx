import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "../components/Background";
import { LogoBug } from "../components/LogoBug";
import { FadeUp, Reveal } from "../components/Reveal";
import { Trait } from "../components/Trait";
import { FONTS } from "../fonts";
import { CLAMP, SAFE, SceneTheme } from "../theme";
import { ENTER } from "../timeline";

export type Activity = {
  number: string;
  title: string;
  items: readonly string[];
};

/**
 * Scènes 4, 5, 6 — gabarit commun aux trois activités :
 * numéro, illustration au trait, titre, trait, puis les points clés.
 */
export const ActivityScene: React.FC<{
  activity: Activity;
  theme: SceneTheme;
  Illustration: React.FC<{ theme: SceneTheme; delay?: number }>;
}> = ({ activity, theme, Illustration }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const d = ENTER;

  return (
    <AbsoluteFill>
      <Background theme={theme} />
      <LogoBug theme={theme} />
      <AbsoluteFill
        style={{
          paddingTop: SAFE.top,
          paddingLeft: SAFE.side,
          paddingRight: SAFE.side,
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {/* numéro */}
        <Reveal delay={d}>
          <div
            style={{
              fontFamily: FONTS.serif,
              fontWeight: 500,
              fontSize: 120,
              lineHeight: 1,
              fontVariantNumeric: "lining-nums",
              letterSpacing: "0.04em",
              color: theme.accent,
            }}
          >
            {activity.number}
          </div>
        </Reveal>

        {/* illustration, avec une très lente dérive */}
        <div
          style={{
            width: 680,
            height: 595,
            marginTop: 20,
            translate: `0px ${interpolate(frame, [0, durationInFrames], [14, -14], CLAMP)}px`,
          }}
        >
          <Illustration theme={theme} delay={d + 4} />
        </div>

        {/* titre */}
        <Reveal delay={d + 18} style={{ marginTop: 34 }}>
          <div
            style={{
              fontFamily: FONTS.serif,
              fontWeight: 600,
              fontSize: 112,
              letterSpacing: "0.07em",
              marginRight: "-0.07em",
              lineHeight: 1,
              color: theme.foreground,
            }}
          >
            {activity.title}
          </div>
        </Reveal>

        <Trait width={140} thickness={5} color={theme.accent} delay={d + 30} style={{ marginTop: 34 }} />

        {/* points clés */}
        <div style={{ marginTop: 46, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          {activity.items.map((item, i) => (
            <FadeUp key={item} delay={d + 38 + i * 8}>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontWeight: 500,
                  fontSize: 44,
                  lineHeight: 1.25,
                  color: theme.foreground,
                  textAlign: "center",
                  maxWidth: 900,
                }}
              >
                {item}
              </div>
            </FadeUp>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
