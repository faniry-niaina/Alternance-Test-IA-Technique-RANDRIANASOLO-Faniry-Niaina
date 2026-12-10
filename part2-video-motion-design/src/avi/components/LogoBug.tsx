import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CONTENT } from "../content";
import { CLAMP, EASE, LOGO_BUG, SceneTheme } from "../theme";

/**
 * Petit logo en haut de l'écran. Il prend la version adaptée au fond de la
 * scène (blanche sur fond sombre, bleue sur fond clair) et suit la scène
 * pendant les transitions.
 * fadeInAt : image à laquelle il apparaît ; sans valeur, il est visible d'emblée.
 */
export const LogoBug: React.FC<{ theme: SceneTheme; fadeInAt?: number }> = ({ theme, fadeInAt }) => {
  const frame = useCurrentFrame();
  const height = Math.round((LOGO_BUG.width * 160) / 229);
  const appear =
    fadeInAt === undefined
      ? 1
      : interpolate(frame, [fadeInAt, fadeInAt + 20], [0, 1], { ...CLAMP, easing: EASE.out });

  const horizontal: React.CSSProperties =
    LOGO_BUG.position === "left"
      ? { left: LOGO_BUG.side }
      : LOGO_BUG.position === "right"
        ? { right: LOGO_BUG.side }
        : { left: "50%", marginLeft: -LOGO_BUG.width / 2 };

  return (
    <Img
      src={staticFile(theme.logo === "dark" ? CONTENT.logoDark : CONTENT.logo)}
      style={{
        position: "absolute",
        top: LOGO_BUG.top,
        ...horizontal,
        width: LOGO_BUG.width,
        height,
        objectFit: "contain",
        opacity: appear * LOGO_BUG.opacity,
        translate: `0px ${(1 - appear) * -12}px`,
      }}
    />
  );
};
