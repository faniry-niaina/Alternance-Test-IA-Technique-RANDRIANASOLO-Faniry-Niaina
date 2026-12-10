/**
 * Durées des scènes (en images, 30 FPS).
 * Une transition fait se chevaucher deux scènes pendant TRANSITION images :
 * la durée totale est calculée automatiquement.
 */
export const TRANSITION = 24;

/** Délai avant les animations d'entrée d'une scène qui arrive par transition. */
export const ENTER = 14;

export const SCENES = {
  opening: 210,
  overview: 95,
  transaction: 165,
  gestion: 165,
  location: 165,
  tagline: 160,
  outro: 150,
} as const;

/** Nombre de transitions « trait » dans la vidéo (voir AviKorssiaVideo.tsx). */
const TRANSITION_COUNT = 5;

export const TOTAL_DURATION =
  Object.values(SCENES).reduce((sum, d) => sum + d, 0) -
  TRANSITION_COUNT * TRANSITION;
