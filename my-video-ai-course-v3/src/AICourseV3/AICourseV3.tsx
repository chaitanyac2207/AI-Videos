import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import { E01 } from "./scenes/E01_Recap";
import { E02 } from "./scenes/E02_WhatIsPython";
import { E03 } from "./scenes/E03_Variables";
import { E04 } from "./scenes/E04_DataTypes";
import { E05 } from "./scenes/E05_OperatorsIntro";
import { E06 } from "./scenes/E06_Arithmetic";
import { E07 } from "./scenes/E07_Comparison";
import { E08 } from "./scenes/E08_Logical";
import { E09 } from "./scenes/E09_Calculator";
import { E10 } from "./scenes/E10_Summary";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [E01, E02, E03, E04, E05, E06, E07, E08, E09, E10];

/* ----------------------- Telugu + English subtitles ----------------------- */
const Subtitles: React.FC<{ starts: number[]; durations: number[] }> = ({ starts, durations }) => {
  const f = useCurrentFrame();
  const i = starts.reduce((m, s, k) => (f >= s ? k : m), 0);
  const rel = f - starts[i];
  const cue = cuesFor(SCENES[i].lines, durations[i]).find((c) => rel >= c.s && rel < c.e);
  if (!cue) return null;
  const op = interpolate(rel, [cue.s, cue.s + 6, cue.e - 5, cue.e], [0, 1, 1, 0], CL);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center", opacity: op }}>
      <div style={{ maxWidth: 1640, padding: "14px 40px", borderRadius: 24, textAlign: "center", fontFamily: FONT, fontSize: 38, fontWeight: 700, lineHeight: 1.45, color: C.ink, background: "rgba(255,255,255,0.94)", border: `3px solid ${C.cyan}`, boxShadow: "0 14px 40px rgba(20,70,160,0.22)" }}>{cue.t}</div>
    </div>
  );
};

/* Optional soft background music — OFF by default (enable with --props="{\"music\":true}") */
const Bgm: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return <Audio src={staticFile("audio/bgm.wav")} loop volume={(fr) => 0.1 * interpolate(fr, [0, 60, durationInFrames - 90, durationInFrames], [0, 1, 1, 0], CL)} />;
};

export const AICourseV3: React.FC<RoadmapProps> = ({ durations, voiceReady, subtitles, music }) => {
  const frame = useCurrentFrame();
  const starts = durations.reduce<number[]>((a, d, i) => [...a, i === 0 ? 0 : a[i - 1] + durations[i - 1]], []);
  const accent = interpolateColors(frame, starts, SCENES.map((s) => s.accent));
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Background accent={accent} />
      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        return (
          <Sequence key={s.id} from={starts[i]} durationInFrames={durations[i]}>
            <SceneShell dur={durations[i]}>
              <Comp dur={durations[i]} />
            </SceneShell>
            {i > 0 && <Sfx name="whoosh" at={0} vol={0.35} />}
            {voiceReady && (
              <Sequence from={LEAD} layout="none">
                <Audio src={staticFile(`audio/course3/vo/${s.id}.mp3`)} volume={1} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      {music && <Bgm />}
      {subtitles && <Subtitles starts={starts} durations={durations} />}
    </AbsoluteFill>
  );
};

/* --------------- Composition: duration comes from the real voice-over --------------- */
const calc: CalculateMetadataFunction<RoadmapProps> = async ({ props }) => {
  let data: { voiceReady?: boolean; scenes?: number[] } | null = null;
  try {
    const r = await fetch(staticFile("audio/course3/durations.json"));
    data = await r.json();
  } catch {
    data = null;
  }
  const secs = data?.scenes && data.scenes.length === SCENES.length ? data.scenes : null;
  const ready = Boolean(data?.voiceReady && secs);
  const durations = ready && secs ? secs.map((s) => Math.ceil(s * FPS) + LEAD + TAIL) : defaultDurations();
  return { durationInFrames: durations.reduce((a, b) => a + b, 0), props: { ...props, durations, voiceReady: ready } };
};

export const AICourseV3Root: React.FC = () => (
  <Composition
    id="AICourseV3"
    component={AICourseV3}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultDurations().reduce((a, b) => a + b, 0)}
    defaultProps={{ durations: defaultDurations(), voiceReady: false, subtitles: true, music: false } satisfies RoadmapProps}
    calculateMetadata={calc}
  />
);
