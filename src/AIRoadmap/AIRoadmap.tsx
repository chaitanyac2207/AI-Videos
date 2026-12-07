import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { GAP, LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations, lineSpans, setLineTiming } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import {
  S01, S02, S03, S04, S05, S06, S07, S08, S09, S10,
  S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
} from "./scenes";
import timingData from "./timingData.json";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [
  S01, S02, S03, S04, S05, S06, S07, S08, S09, S10,
  S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
];

const defaultLineFrames: (number[] | null)[] = timingData.scenes.map((sc) =>
  sc.lines.map((sec) => Math.ceil(sec * FPS))
);
const defaultComputedDurations = defaultLineFrames.map((lf, i) =>
  lf ? LEAD + lf.reduce((a, b) => a + b + GAP, 0) + TAIL : defaultDurations()[i]
);

/* ----------------------- Natural Tenglish Subtitles (WCAG High Contrast) ----------------------- */
const Subtitles: React.FC<{ starts: number[]; durations: number[] }> = ({ starts, durations }) => {
  const f = useCurrentFrame();
  const i = starts.reduce((m, s, k) => (f >= s ? k : m), 0);
  const rel = f - starts[i];
  const cue = cuesFor(SCENES[i].lines, durations[i]).find((c) => rel >= c.s && rel < c.e);
  if (!cue) return null;
  const fadeIn = Math.min(6, (cue.e - cue.s) / 4);
  const fadeOut = Math.min(5, (cue.e - cue.s) / 4);
  const op =
    cue.e - cue.s <= 4
      ? 1
      : interpolate(rel, [cue.s, cue.s + fadeIn, cue.e - fadeOut, cue.e], [0, 1, 1, 0], CL);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 34,
        display: "flex",
        justifyContent: "center",
        opacity: op,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1680,
          padding: "12px 34px",
          borderRadius: 16,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.4,
          color: C.ink,
          background: "rgba(255,255,255,0.96)",
          border: `2.5px solid ${C.blue}`,
          boxShadow: "0 10px 28px rgba(15,23,42,0.14)",
        }}
      >
        {cue.t}
      </div>
    </div>
  );
};

/* Background music strictly disabled; SFX only */
const Bgm: React.FC = () => {
  useVideoConfig();
  return null;
};

export const AIRoadmap: React.FC<RoadmapProps> = ({ durations, lineFrames, voiceReady, subtitles, music }) => {
  const frame = useCurrentFrame();
  setLineTiming(voiceReady ? lineFrames : defaultLineFrames);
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
            {voiceReady &&
              lineFrames[i] &&
              lineSpans(s.lines, durations[i]).map((sp, k) => (
                <Sequence key={k} from={sp.s} durationInFrames={sp.e - sp.s + GAP} premountFor={90} style={{ pointerEvents: "none" }}>
                  <Audio src={staticFile(`audio/roadmap/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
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

export const calc: CalculateMetadataFunction<RoadmapProps> = async ({ props }) => {
  const data = timingData;
  const ok = Boolean(
    data?.voiceReady &&
      data.scenes &&
      data.scenes.length === SCENES.length &&
      data.scenes.every((sc, i) => sc.lines.length === SCENES[i].lines.length)
  );
  const lineFrames: (number[] | null)[] =
    ok && data?.scenes ? data.scenes.map((sc) => sc.lines.map((sec) => Math.ceil(sec * FPS))) : defaultLineFrames;
  const durations = lineFrames.map((lf, i) =>
    lf ? LEAD + lf.reduce((a, b) => a + b + GAP, 0) + TAIL : defaultComputedDurations[i]
  );
  return {
    durationInFrames: durations.reduce((a, b) => a + b, 0),
    props: { ...props, durations, lineFrames, voiceReady: ok },
  };
};


export const DEFAULT_DURATION = defaultComputedDurations.reduce((a, b) => a + b, 0);
export const DEFAULT_PROPS: RoadmapProps = {
  durations: defaultComputedDurations,
  lineFrames: defaultLineFrames,
  voiceReady: true,
  subtitles: true,
  music: false,
};

export const AIRoadmapRoot: React.FC = () => (
  <Composition
    id="AIRoadmap"
    component={AIRoadmap}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultComputedDurations.reduce((a, b) => a + b, 0)}
    calculateMetadata={calc}
    defaultProps={{
      durations: defaultComputedDurations,
      lineFrames: defaultLineFrames,
      voiceReady: true,
      subtitles: true,
      music: false,
    }}
  />
);
