import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CONTENT } from "../content";
import { CLAMP, EASE } from "../theme";

/**
 * Le logo officiel (version claire, à poser uniquement sur fond bleu nuit).
 * Apparition par masque qui remonte, avec un léger recul.
 */
export const Logo: React.FC<{ width: number; delay?: number; duration?: number }> = ({
  width,
  delay = 0,
  duration = 34,
}) => {
  const frame = useCurrentFrame();
  const height = (width * 160) / 229; // ratio du fichier fourni

  return (
    <div
      style={{
        width,
        height,
        clipPath: `inset(${interpolate(frame, [delay, delay + duration], [100, 0], {
          ...CLAMP,
          easing: EASE.out,
        })}% 0% 0% 0%)`,
      }}
    >
      <Img
        src={staticFile(CONTENT.logo)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          scale: interpolate(frame, [delay, delay + duration * 2], [1.08, 1], {
            ...CLAMP,
            easing: EASE.out,
          }),
          translate: `0px ${interpolate(frame, [delay, delay + duration], [30, 0], {
            ...CLAMP,
            easing: EASE.out,
          })}px`,
        }}
      />
    </div>
  );
};
