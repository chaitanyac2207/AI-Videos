import React from "react";
import { CH1_SCENES } from "./ch1";
import { CH2_SCENES } from "./ch2";
import { CH3_SCENES } from "./ch3";
import { CH4_SCENES } from "./ch4";
import { CH5_SCENES } from "./ch5";
import { CH6_SCENES } from "./ch6";
import { V2Props } from "../ui";
import { SceneSpec } from "../script";

export const ALL_V2_SCENES: React.FC<V2Props>[] = [
  ...CH1_SCENES,
  ...CH2_SCENES,
  ...CH3_SCENES,
  ...CH4_SCENES,
  ...CH5_SCENES,
  ...CH6_SCENES,
];

export const Video2Scene: React.FC<{
  scene: SceneSpec;
  dur: number;
  speechFrames: number[] | null;
}> = ({ scene, dur, speechFrames }) => {
  const idx = Math.max(0, scene.sceneNo - 1);
  const Comp = ALL_V2_SCENES[idx] ?? ALL_V2_SCENES[0];
  return <Comp idx={idx} dur={dur} speechFrames={speechFrames} />;
};
