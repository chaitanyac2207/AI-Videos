import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import { C01 } from "./scenes/C01_Intro";
import { C02 } from "./scenes/C02_WhatIsAI";
import { C03 } from "./scenes/C03_Terms";
import { C04 } from "./scenes/C04_Engineer";
import { C05 } from "./scenes/C05_Skills";
import { C06 } from "./scenes/C06_Roadmap";
import { C07 } from "./scenes/C07_HowWeLearn";
import { C08 } from "./scenes/C08_Software";
import { C09 } from "./scenes/C09_Conclusion";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [C01, C02, C03, C04, C05, C06, C07, C08, C09];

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

/* ------------------------------ BGM (low, ducked) ------------------------------ */
const Bgm: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return <Audio src={staticFile("audio/bgm.wav")} loop volume={(f) => 0.13 * interpolate(f, [0, 60, durationInFrames - 90, durationInFrames], [0, 1, 1, 0], CL)} />;
};

export const AICourseV1: React.FC<RoadmapProps> = ({ durations, voiceReady, subtitles }) => {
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
                <Audio src={staticFile(`audio/course1/vo/${s.id}.mp3`)} volume={1} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      <Bgm />
      {subtitles && <Subtitles starts={starts} durations={durations} />}
    </AbsoluteFill>
  );
};

/* --------------- Composition: duration comes from the real voice-over --------------- */
const calc: CalculateMetadataFunction<RoadmapProps> = async ({ props }) => {
  let data: { voiceReady?: boolean; scenes?: number[] } | null = null;
  try {
    const r = await fetch(staticFile("audio/course1/durations.json"));
    data = await r.json();
  } catch {
    data = null;
  }
  const secs = data?.scenes && data.scenes.length === SCENES.length ? data.scenes : null;
  const ready = Boolean(data?.voiceReady && secs);
  const durations = ready && secs ? secs.map((s) => Math.ceil(s * FPS) + LEAD + TAIL) : defaultDurations();
  return { durationInFrames: durations.reduce((a, b) => a + b, 0), props: { ...props, durations, voiceReady: ready } };
};

export const AICourseV1Root: React.FC = () => (
  <Composition
    id="AICourseV1"
    component={AICourseV1}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultDurations().reduce((a, b) => a + b, 0)}
    defaultProps={{ durations: defaultDurations(), voiceReady: false, subtitles: true } satisfies RoadmapProps}
    calculateMetadata={calc}
  />
);
