import { Composition } from "remotion";
import { AviKorssiaVideo } from "./avi/AviKorssiaVideo";
import { VIDEO } from "./avi/theme";
import { TOTAL_DURATION } from "./avi/timeline";

export const AviKorssiaComposition = () => {
  return (
    <Composition
      id="AviKorssia"
      component={AviKorssiaVideo}
      durationInFrames={TOTAL_DURATION}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
