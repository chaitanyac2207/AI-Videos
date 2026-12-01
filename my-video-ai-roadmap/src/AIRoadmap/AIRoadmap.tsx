import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import { S01 } from "./scenes/S01_Intro";
import { S02 } from "./scenes/S02_AIField";
import { S03 } from "./scenes/S03_Programming";
import { S04 } from "./scenes/S04_Math";
import { S05 } from "./scenes/S05_DataScience";
import { S06 } from "./scenes/S06_ML";
import { S07 } from "./scenes/S07_DeepLearning";
import { S08 } from "./scenes/S08_Specializations";
import { S09 } from "./scenes/S09_GenAI";
import { S10 } from "./scenes/S10_Agents";
import { S11 } from "./scenes/S11_Deployment";
import { S12 } from "./scenes/S12_Projects";
import { S13 } from "./scenes/S13_JobsSalaries";
import { S14 } from "./scenes/S14_Final";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14];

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

export const AIRoadmap: React.FC<RoadmapProps> = ({ durations, voiceReady, subtitles }) => {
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
                <Audio src={staticFile(`audio/vo/${s.id}.mp3`)} volume={1} />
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
    const r = await fetch(staticFile("audio/durations.json"));
    data = await r.json();
  } catch {
    data = null;
  }
  const secs = data?.scenes && data.scenes.length === SCENES.length ? data.scenes : null;
  const ready = Boolean(data?.voiceReady && secs);
  const durations = ready && secs ? secs.map((s) => Math.ceil(s * FPS) + LEAD + TAIL) : defaultDurations();
  return { durationInFrames: durations.reduce((a, b) => a + b, 0), props: { ...props, durations, voiceReady: ready } };
};

export const AIRoadmapRoot: React.FC = () => (
  <Composition
    id="AIRoadmap"
    component={AIRoadmap}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultDurations().reduce((a, b) => a + b, 0)}
    defaultProps={{ durations: defaultDurations(), voiceReady: false, subtitles: true } satisfies RoadmapProps}
    calculateMetadata={calc}
  />
);
