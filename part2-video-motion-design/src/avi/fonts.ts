import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/**
 * Polices embarquées dans public/fonts/ (licence SIL OFL) :
 * le rendu ne dépend pas d'Internet et reste identique d'un export à l'autre.
 *  - Cormorant Garamond : serif élégante, proche des empattements du logo (titres)
 *  - Montserrat : sans-serif fine en capitales espacées (détails, coordonnées)
 */
const SERIF = "Cormorant Garamond";
const SANS = "Montserrat";

const files: { family: string; file: string; weight: string; style?: string }[] = [
  { family: SERIF, file: "cormorant-garamond-latin-500-normal.woff2", weight: "500" },
  { family: SERIF, file: "cormorant-garamond-latin-600-normal.woff2", weight: "600" },
  { family: SERIF, file: "cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  { family: SANS, file: "montserrat-latin-400-normal.woff2", weight: "400" },
  { family: SANS, file: "montserrat-latin-500-normal.woff2", weight: "500" },
  { family: SANS, file: "montserrat-latin-600-normal.woff2", weight: "600" },
];

files.forEach(({ family, file, weight, style }) => {
  loadFont({ family, url: staticFile(`fonts/${file}`), weight, style: style ?? "normal" });
});

export const FONTS = {
  serif: `"${SERIF}", Georgia, serif`,
  sans: `"${SANS}", Helvetica, Arial, sans-serif`,
} as const;
