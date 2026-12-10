import React from "react";
import { FONTS } from "../fonts";
import { Reveal } from "./Reveal";

/** Petite ligne en capitales espacées, dans l'esprit de « IMMOBILIER » du logo. */
export const Kicker: React.FC<{
  children: React.ReactNode;
  color: string;
  delay?: number;
  size?: number;
}> = ({ children, color, delay = 0, size = 34 }) => {
  return (
    <Reveal delay={delay}>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 500,
          fontSize: size,
          letterSpacing: "0.32em",
          // compense l'espacement après la dernière lettre pour un centrage exact
          marginRight: "-0.32em",
          textTransform: "uppercase",
          color,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </div>
    </Reveal>
  );
};
