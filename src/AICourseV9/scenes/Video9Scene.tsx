import React from "react";
import { SceneSpec } from "../script";
import { TryItSceneView, V9Props } from "../ui";
import { CH1_MAP } from "./ch1";
import { CH2_MAP } from "./ch2";
import { CH3_MAP } from "./ch3";
import { CH4_MAP } from "./ch4";
import { CH5_MAP } from "./ch5";
import { CH6_MAP } from "./ch6";

const ALL_MAPS: Record<string, React.FC<V9Props>> = {
  ...CH1_MAP,
  ...CH2_MAP,
  ...CH3_MAP,
  ...CH4_MAP,
  ...CH5_MAP,
  ...CH6_MAP,
};

export const Video9Scene: React.FC<{
  scene: SceneSpec;
  dur: number;
  speechFrames: number[] | null;
}> = ({ scene, dur, speechFrames }) => {
  const Comp = ALL_MAPS[scene.id] ?? TryItSceneView;
  return <Comp idx={scene.sceneNo - 1} dur={dur} speechFrames={speechFrames} />;
};
