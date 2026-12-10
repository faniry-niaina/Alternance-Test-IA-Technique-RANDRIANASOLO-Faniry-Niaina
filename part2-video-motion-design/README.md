# AVI KORSSIA IMMOBILIER — vidéo motion design

Vidéo verticale 1080 × 1920, 30 FPS, 33 secondes, réalisée avec Remotion.
Direction artistique « Le Trait » : une ligne fine, comme sur un plan d'architecte, fait le lien entre toutes les scènes.

## Commandes

```console
npm i              # installer les dépendances
npm run dev        # ouvrir Remotion Studio (aperçu et réglages)
npm run render     # exporter le MP4 final dans out/avi-korssia-immobilier.mp4
npm run lint       # vérifier le code (ESLint + TypeScript)
```

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Un texte (activités, accroche, téléphone, site) | `src/avi/content.ts` |
| Les couleurs, les courbes d'animation, les marges | `src/avi/theme.ts` |
| La position ou la taille du petit logo en haut (centre, gauche, droite) | `LOGO_BUG` dans `src/avi/theme.ts` |
| La durée d'une scène ou des transitions | `src/avi/timeline.ts` |
| Les polices | `src/avi/fonts.ts` (fichiers dans `public/fonts/`) |
| La musique | `MUSIC` dans `src/avi/content.ts` (fichier dans `public/music/`) |
| L'ordre des scènes et les transitions | `src/avi/AviKorssiaVideo.tsx` |

## Structure

```
src/
  Root.tsx, Composition.tsx     # déclaration de la composition « AviKorssia »
  avi/
    AviKorssiaVideo.tsx         # enchaînement des scènes + musique
    content.ts theme.ts timeline.ts fonts.ts
    components/                 # Background, Reveal, Trait, Kicker, Logo, Draw
    illustrations/              # House (Transaction), Building (Gestion), DoorKey (Location)
    scenes/                     # Opening, Overview, ActivityScene, Tagline, Outro
    transitions/traitWipe.tsx   # transition maison « Le Trait »
public/
  images/logo-avi.webp          # logo officiel blanc (fonds bleu nuit et bordeaux)
  images/logo-avi-dark.webp     # logo officiel bleu nuit du site (fond crème)
  fonts/                        # Cormorant Garamond + Montserrat (licence SIL OFL)
  music/                        # musique libre de droits (Pixabay)
```

## Storyboard

| Scène | Temps | Contenu |
|---|---|---|
| 1-2 | 0 – 7 s | Une porte se dessine et s'ouvre sur la lumière, puis le logo apparaît |
| 3 | 7 – 9,5 s | Aperçu : Transaction, Gestion, Location |
| 4 | Transaction | Maison au trait, fond crème |
| 5 | Gestion | Immeuble dont les fenêtres s'allument, fond bleu nuit |
| 6 | Location | Porte entrouverte et clé, fond bordeaux |
| 7 | Accroche | Phrase du site, puis Villeurbanne · Lyon · Métropole lyonnaise |
| 8 | Fin | Logo, avikorssia-immobilier.fr, 07 59 58 14 06 |

## Musique

« Luxury Real Estate » de Jonas Blakewood, sur Pixabay Music (licence Pixabay).
Le fichier n'est pas inclus dans le dépôt, car la licence ne permet pas de redistribuer le morceau seul.
Pour exporter la vidéo avec le son :

1. Téléchargez le morceau sur Pixabay Music (recherche : « Luxury Real Estate Jonas Blakewood »).
2. Enregistrez-le sous `public/music/luxury-real-estate-jonasblakewood.mp3`.
3. Lancez `npm run render`.

Sans ce fichier, mettez `MUSIC.src` à `null` dans `src/avi/content.ts` pour exporter une version muette.

Textes : uniquement les consignes du test et le site officiel avikorssia-immobilier.fr.
