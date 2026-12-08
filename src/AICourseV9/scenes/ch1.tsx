import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V9Props,
  sceneMeta,
} from "../ui";

export const S01: React.FC<V9Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three core ideas + one extra: Strings, Quotes, Escapes, and Print"
    cards={[
      {
        icon: "ABC",
        sub: "Strings: text data inside Python — prompts, replies, labels",
        color: C.blue,
        pill: "IDEA 1",
      },
      {
        icon: '" "',
        sub: "Quotes & Escapes: wrap text cleanly with ' ', \" \", \\n, \\t, \\\\",
        color: C.violet,
        pill: "IDEA 2",
      },
      {
        icon: "print",
        sub: "Print options: commas, triple quotes, sep, and end — go slowly",
        color: C.green,
        pill: "IDEA 3",
      },
    ]}
  />
);

export const S02: React.FC<V9Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Every AI app reads text in and writes text out"
    nodes={[
      {
        icon: "IN",
        sub: "User prompt or file text enters your Python script",
        color: C.blue,
        pill: "PROMPT",
      },
      {
        icon: "AI",
        sub: "Model processes strings and returns a text reply",
        color: C.violet,
        pill: "REPLY",
      },
      {
        icon: "OK",
        sub: "Clean quotes and print formatting prevent syntax crashes",
        color: C.green,
        pill: "SAFE",
      },
    ]}
  />
);

export const S03: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;
export const S04: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;
export const S05: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;

export const CH1_MAP: Record<string, React.FC<V9Props>> = {
  s01: S01,
  s02: S02,
  s03: S03,
  s04: S04,
  s05: S05,
};

// Keep unused-import-free reference for future shared helpers if needed
export { Card, CheckBanner, Pill, Reveal, StageHeading, sceneMeta, FONT, MONO };
