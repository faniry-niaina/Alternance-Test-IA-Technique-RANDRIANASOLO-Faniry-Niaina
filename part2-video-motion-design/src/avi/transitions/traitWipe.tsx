import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { CLAMP } from "../theme";

type TraitWipeProps = {
  /** Couleur du trait qui balaie l'écran. */
  color: string;
};

/**
 * Transition maison « Le Trait » : un trait légèrement incliné monte du bas
 * de l'écran et dévoile la scène suivante ; l'ancienne scène glisse vers le haut.
 */
const TraitWipePresentation: React.FC<TransitionPresentationComponentProps<TraitWipeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const p = presentationProgress;

  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill style={{ translate: `0px ${interpolate(p, [0, 1], [0, -180], CLAMP)}px` }}>
        {children}
      </AbsoluteFill>
    );
  }

  const slope = 180; // différence de hauteur entre les bords gauche et droit
  const edge = interpolate(p, [0, 1], [height + slope, -slope], CLAMP);
  const yLeft = edge + slope / 2;
  const yRight = edge - slope / 2;

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `polygon(0px ${yLeft}px, ${width}px ${yRight}px, ${width}px ${height}px, 0px ${height}px)`,
        }}
      >
        <AbsoluteFill style={{ translate: `0px ${interpolate(p, [0, 1], [160, 0], CLAMP)}px` }}>
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <line x1={0} y1={yLeft} x2={width} y2={yRight} stroke={passedProps.color} strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};

export const traitWipe = (props: TraitWipeProps): TransitionPresentation<TraitWipeProps> => ({
  component: TraitWipePresentation,
  props,
});
