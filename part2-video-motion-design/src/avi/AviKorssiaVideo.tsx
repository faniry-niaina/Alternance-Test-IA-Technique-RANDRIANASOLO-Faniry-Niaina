import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile, useVideoConfig } from "remotion";
import { CONTENT, MUSIC } from "./content";
import "./fonts";
import { Building } from "./illustrations/Building";
import { DoorKey } from "./illustrations/DoorKey";
import { House } from "./illustrations/House";
import { ActivityScene } from "./scenes/ActivityScene";
import { Opening } from "./scenes/Opening";
import { Outro } from "./scenes/Outro";
import { Overview } from "./scenes/Overview";
import { Tagline } from "./scenes/Tagline";
import { CLAMP, COLORS, EASE, THEMES } from "./theme";
import { SCENES, TRANSITION } from "./timeline";
import { traitWipe } from "./transitions/traitWipe";

const wipeTiming = linearTiming({ durationInFrames: TRANSITION, easing: EASE.inOut });

const [transaction, gestion, location] = CONTENT.activities;

/** Vidéo complète AVI KORSSIA IMMOBILIER — 1080 × 1920, 30 FPS. */
export const AviKorssiaVideo: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bleuNuit }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENES.opening} name="1-2 · Ouverture & logo">
          <Opening />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={SCENES.overview} name="3 · Aperçu des activités">
          <Overview />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={traitWipe({ color: COLORS.bordeaux })} timing={wipeTiming} />

        <TransitionSeries.Sequence durationInFrames={SCENES.transaction} name="4 · Transaction">
          <ActivityScene activity={transaction} theme={THEMES.creme} Illustration={House} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={traitWipe({ color: COLORS.bordeaux })} timing={wipeTiming} />

        <TransitionSeries.Sequence durationInFrames={SCENES.gestion} name="5 · Gestion">
          <ActivityScene activity={gestion} theme={THEMES.nuit} Illustration={Building} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={traitWipe({ color: COLORS.creme })} timing={wipeTiming} />

        <TransitionSeries.Sequence durationInFrames={SCENES.location} name="6 · Location">
          <ActivityScene activity={location} theme={THEMES.bordeaux} Illustration={DoorKey} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={traitWipe({ color: COLORS.bleuNuit })} timing={wipeTiming} />

        <TransitionSeries.Sequence durationInFrames={SCENES.tagline} name="7 · Accroche & territoire">
          <Tagline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={traitWipe({ color: COLORS.bordeaux })} timing={wipeTiming} />

        <TransitionSeries.Sequence durationInFrames={SCENES.outro} name="8 · Logo & contact">
          <Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {MUSIC.src ? (
        <Audio
          src={staticFile(MUSIC.src)}
          trimBefore={Math.round(MUSIC.startFromSeconds * fps)}
          volume={(f) =>
            MUSIC.volume *
            Math.min(
              interpolate(f, [0, MUSIC.fadeInSeconds * fps], [0, 1], CLAMP),
              interpolate(f, [durationInFrames - MUSIC.fadeOutSeconds * fps, durationInFrames - 1], [1, 0], CLAMP),
            )
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
