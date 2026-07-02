import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { PrototypeComposition } from "./Prototype";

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
    </>
  );
};
