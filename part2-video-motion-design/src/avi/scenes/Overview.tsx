import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/Background";
import { LogoBug } from "../components/LogoBug";
import { Kicker } from "../components/Kicker";
import { Reveal } from "../components/Reveal";
import { Trait } from "../components/Trait";
import { CONTENT } from "../content";
import { FONTS } from "../fonts";
import { COLORS, THEMES } from "../theme";

/** Scène 3 — les trois activités annoncées en un coup d'œil. */
export const Overview: React.FC = () => {
  const theme = THEMES.nuit;

  return (
    <AbsoluteFill>
      <Background theme={theme} />
      <LogoBug theme={theme} fadeInAt={6} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <Kicker color={COLORS.creme} delay={4}>
          {CONTENT.overview.kicker}
        </Kicker>
        <div style={{ height: 70 }} />
        {CONTENT.activities.map((activity, i) => (
          <div key={activity.title} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Trait
              width={760}
              thickness={2}
              color={COLORS.creme}
              delay={10 + i * 9}
              duration={26}
              style={{ opacity: 0.35 }}
            />
            <Reveal delay={16 + i * 9} style={{ margin: "34px 0 30px" }}>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.serif,
                    fontWeight: 500,
                    fontSize: 104,
                    letterSpacing: "0.08em",
                    marginRight: "-0.08em",
                    color: COLORS.blanc,
                    lineHeight: 1,
                  }}
                >
                  {activity.title}
                </div>
              </div>
            </Reveal>
          </div>
        ))}
        <Trait width={760} thickness={2} color={COLORS.creme} delay={37} duration={26} style={{ opacity: 0.35 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
