import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/Background";
import { DrawPath } from "../components/Draw";
import { FadeUp } from "../components/Reveal";
import { Logo } from "../components/Logo";
import { Trait } from "../components/Trait";
import { CONTENT } from "../content";
import { FONTS } from "../fonts";
import { COLORS, THEMES } from "../theme";
import { ENTER } from "../timeline";

/** Scène 8 — retour de la porte, logo et coordonnées. Dernière image fixe et propre. */
export const Outro: React.FC = () => {
  const theme = THEMES.nuit;
  const d = ENTER;

  return (
    <AbsoluteFill>
      <Background theme={theme} />

      {/* encadrement de porte, rappel de l'ouverture */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        <DrawPath
          d="M230 1130 V660 A310 310 0 0 1 850 660 V1130"
          color={COLORS.blanc}
          delay={d}
          duration={44}
          width={3}
        />
        <DrawPath d="M150 1130 H930" color={COLORS.blanc} delay={d + 14} duration={34} width={3} />
      </svg>

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 580 }}>
        <Logo width={560} delay={d + 16} />
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 1196, flexDirection: "column" }}>
        <Trait width={160} thickness={6} color={COLORS.bordeaux} delay={d + 40} />
        <FadeUp delay={d + 48} style={{ marginTop: 46 }}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontWeight: 500,
              fontSize: 42,
              letterSpacing: "0.04em",
              color: COLORS.creme,
              textAlign: "center",
            }}
          >
            {CONTENT.outro.website}
          </div>
        </FadeUp>
        <FadeUp delay={d + 56} style={{ marginTop: 26 }}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontWeight: 600,
              fontSize: 64,
              letterSpacing: "0.08em",
              color: COLORS.blanc,
              textAlign: "center",
            }}
          >
            {CONTENT.outro.phone}
          </div>
        </FadeUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
