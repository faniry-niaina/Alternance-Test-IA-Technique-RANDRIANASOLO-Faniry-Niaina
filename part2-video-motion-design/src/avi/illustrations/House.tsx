import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { DrawPath } from "../components/Draw";
import { CLAMP, EASE, SceneTheme } from "../theme";

/** TRANSACTION — une maison dessinée au trait ; la porte s'éclaire à la fin. */
export const House: React.FC<{ theme: SceneTheme; delay?: number }> = ({ theme, delay = 0 }) => {
  const frame = useCurrentFrame();
  const fill = (start: number) =>
    interpolate(frame, [delay + start, delay + start + 18], [0, 1], { ...CLAMP, easing: EASE.out });

  const stroke = theme.foreground;

  return (
    <svg viewBox="0 0 640 560" width="100%" height="100%">
      {/* sol */}
      <DrawPath d="M60 500 H580" color={stroke} delay={delay} duration={30} />
      {/* toit */}
      <DrawPath d="M118 302 L320 128 L522 302" color={stroke} delay={delay + 8} duration={34} />
      {/* cheminée */}
      <DrawPath d="M418 218 V158 H458 V252" color={stroke} delay={delay + 26} duration={20} />
      {/* corps */}
      <DrawPath d="M150 500 V278 M490 278 V500" color={stroke} delay={delay + 14} duration={28} />
      {/* fenêtres */}
      <rect x={182} y={330} width={78} height={78} fill={theme.accent} opacity={fill(54) * 0.9} />
      <rect x={380} y={330} width={78} height={78} fill={theme.accent} opacity={fill(60) * 0.9} />
      <DrawPath d="M182 330 H260 V408 H182 Z M221 330 V408 M182 369 H260" color={stroke} delay={delay + 30} duration={26} width={3} />
      <DrawPath d="M380 330 H458 V408 H380 Z M419 330 V408 M380 369 H458" color={stroke} delay={delay + 34} duration={26} width={3} />
      {/* porte */}
      <rect x={278} y={386} width={84} height={114} fill={theme.accent} opacity={fill(46)} />
      <DrawPath d="M278 500 V386 H362 V500" color={stroke} delay={delay + 28} duration={22} />
      <circle cx={347} cy={446} r={5} fill={theme.background} opacity={fill(58)} />
    </svg>
  );
};
