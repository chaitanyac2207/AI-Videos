import React from "react";
import { SceneSpec } from "../script";
import { V7Props } from "../ui";
import { CH1_SCENES } from "./ch1";
import { CH2_SCENES } from "./ch2";
import { CH3_SCENES } from "./ch3";
import { CH4_SCENES } from "./ch4";
import { CH5_SCENES } from "./ch5";
import { CH6_SCENES } from "./ch6";

const REGISTRY: Record<number, React.FC<V7Props>> = {
  ...CH1_SCENES,
  ...CH2_SCENES,
  ...CH3_SCENES,
  ...CH4_SCENES,
  ...CH5_SCENES,
  ...CH6_SCENES,
};

export const Video7Scene: React.FC<{
  scene: SceneSpec;
  dur: number;
  speechFrames: number[] | null;
}> = ({ scene, dur, speechFrames }) => {
  const Comp = REGISTRY[scene.sceneNo];
  if (!Comp) return null;
  return <Comp idx={scene.sceneNo - 1} dur={dur} speechFrames={speechFrames} />;
};
