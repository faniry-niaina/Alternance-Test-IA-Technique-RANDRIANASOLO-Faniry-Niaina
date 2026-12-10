import { Easing } from "remotion";

/**
 * Charte AVI KORSSIA IMMOBILIER — couleurs imposées par le test.
 * Ne modifier qu'ici : tous les composants lisent ces valeurs.
 */
export const COLORS = {
  bleuNuit: "#09072E",
  bordeaux: "#7A1E26",
  blanc: "#FFFFFF",
  creme: "#F3ECE0",
} as const;

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** Zones sûres pour les formats verticaux (Reels, TikTok, Shorts). */
export const SAFE = {
  top: 260,
  bottom: 380,
  side: 90,
} as const;

/** Courbes d'animation communes : douces, sans rebond. */
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  soft: Easing.bezier(0.33, 1, 0.68, 1),
} as const;

/** À passer à interpolate() pour bloquer les valeurs hors plage. */
export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** Thème d'une scène : fond, texte principal, accent graphique. */
export type SceneTheme = {
  background: string;
  foreground: string;
  accent: string;
  /** Couleur douce (texte secondaire, grille de fond). */
  muted: string;
  /** Version du logo lisible sur ce fond : blanche ("light") ou bleue ("dark"). */
  logo: "light" | "dark";
};

export const THEMES = {
  nuit: {
    background: COLORS.bleuNuit,
    foreground: COLORS.blanc,
    accent: COLORS.bordeaux,
    muted: COLORS.creme,
    logo: "light",
  },
  creme: {
    background: COLORS.creme,
    foreground: COLORS.bleuNuit,
    accent: COLORS.bordeaux,
    muted: COLORS.bleuNuit,
    logo: "dark",
  },
  bordeaux: {
    background: COLORS.bordeaux,
    foreground: COLORS.blanc,
    accent: COLORS.creme,
    muted: COLORS.creme,
    logo: "light",
  },
} satisfies Record<string, SceneTheme>;

/**
 * Petit logo en haut de l'écran, sur les scènes sans grand logo.
 * position : "center", "left" ou "right".
 */
export const LOGO_BUG = {
  position: "center" as "center" | "left" | "right",
  width: 150,
  top: 96,
  side: 80,
  opacity: 0.95,
};
