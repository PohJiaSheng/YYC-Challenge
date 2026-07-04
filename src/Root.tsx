import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { FinalComposition } from "./Final";
import { FinalComicV1Composition } from "./FinalComicV1";
import { FinalV3Composition, FinalV3DebugComposition } from "./FinalV3";
import { PrototypeComposition } from "./Prototype";
import { verifiedDurationInFrames } from "./timingV3Verified";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YYCTest"
        component={MyComposition}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YYCPrototype"
        component={PrototypeComposition}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YYCFinal"
        component={FinalComposition}
        durationInFrames={5156}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YYCFinalV3"
        component={FinalV3Composition}
        durationInFrames={verifiedDurationInFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YYCFinalV3Debug"
        component={FinalV3DebugComposition}
        durationInFrames={verifiedDurationInFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="YYCFinalComicV1"
        component={FinalComicV1Composition}
        durationInFrames={verifiedDurationInFrames}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
