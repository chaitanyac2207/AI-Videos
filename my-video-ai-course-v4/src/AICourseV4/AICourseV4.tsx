import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { GAP, LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations, lineSpans, setLineTiming } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import { F01 } from "./scenes/F01_Recap";
import { F02 } from "./scenes/F02_UserInput";
import { F03 } from "./scenes/F03_InputFunction";
import { F04 } from "./scenes/F04_WhyConversion";
import { F05 } from "./scenes/F05_TypeConversion";
import { F06 } from "./scenes/F06_Numbers";
import { F07 } from "./scenes/F07_StringsIntro";
import { F08 } from "./scenes/F08_IndexSlice";
import { F09 } from "./scenes/F09_Methods";
import { F10 } from "./scenes/F10_FStrings";
import { F11 } from "./scenes/F11_Student";
import { F12 } from "./scenes/F12_Summary";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [F01, F02, F03, F04, F05, F06, F07, F08, F09, F10, F11, F12];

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

export const AICourseV4: React.FC<RoadmapProps> = ({ durations, lineFrames, voiceReady, subtitles, music }) => {
  const frame = useCurrentFrame();
  setLineTiming(voiceReady ? lineFrames : []); // exact per-line timing for subtitles + visuals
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
            {voiceReady && lineFrames[i] && lineSpans(s.lines, durations[i]).map((sp, k) => (
              <Sequence key={k} from={sp.s} durationInFrames={sp.e - sp.s + GAP} layout="none">
                <Audio src={staticFile(`audio/course4/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
              </Sequence>
            ))}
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
  let data: { voiceReady?: boolean; scenes?: { lines: number[] }[] } | null = null;
  try {
    const r = await fetch(staticFile("audio/course4/timing.json"));
    data = await r.json();
  } catch {
    data = null;
  }
  const ok = Boolean(data?.voiceReady && data.scenes && data.scenes.length === SCENES.length && data.scenes.every((sc, i) => sc.lines.length === SCENES[i].lines.length));
  const lineFrames: (number[] | null)[] = ok && data?.scenes ? data.scenes.map((sc) => sc.lines.map((sec) => Math.ceil(sec * FPS))) : SCENES.map(() => null);
  const durations = lineFrames.map((lf, i) => (lf ? LEAD + lf.reduce((a, b) => a + b + GAP, 0) + TAIL : defaultDurations()[i]));
  return { durationInFrames: durations.reduce((a, b) => a + b, 0), props: { ...props, durations, lineFrames, voiceReady: ok } };
};

export const AICourseV4Root: React.FC = () => (
  <Composition
    id="AICourseV4"
    component={AICourseV4}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultDurations().reduce((a, b) => a + b, 0)}
    defaultProps={{ durations: defaultDurations(), lineFrames: SCENES.map(() => null), voiceReady: false, subtitles: true, music: false } satisfies RoadmapProps}
    calculateMetadata={calc}
  />
);
