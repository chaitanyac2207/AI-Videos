import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { GAP, LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations, lineSpans, setLineTiming } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import { Video1Scene } from "./scenes";
import timingData from "./timingData.json";

const rawScenes = (timingData?.scenes ?? []) as Array<{
  id: string;
  lines: number[];
  speechLines?: number[];
}>;

const defaultLineFrames: (number[] | null)[] = SCENES.map((sc, i) => {
  const row = rawScenes[i];
  return row && row.lines.length === sc.lines.length ? row.lines.map((sec) => Math.ceil(sec * FPS)) : null;
});

const defaultSpeechFrames: (number[] | null)[] = SCENES.map((sc, i) => {
  const row = rawScenes[i];
  if (row?.speechLines && row.speechLines.length === sc.lines.length) {
    return row.speechLines.map((sec) => Math.ceil(sec * FPS));
  }
  return defaultLineFrames[i];
});

const defaultComputedDurations = defaultLineFrames.map((lf, i) =>
  lf ? LEAD + lf.reduce((a, b) => a + b + GAP, 0) + TAIL : defaultDurations()[i]
);

/* ----------------------- Telugu + English SAY Subtitles (WCAG High Contrast) ----------------------- */
const Subtitles: React.FC<{
  starts: number[];
  durations: number[];
  speechFrames: (number[] | null)[];
}> = ({ starts, durations, speechFrames }) => {
  const f = useCurrentFrame();
  const i = starts.reduce((m, s, k) => (f >= s ? k : m), 0);
  const rel = f - starts[i];
  const cue = cuesFor(SCENES[i].lines, durations[i], speechFrames[i]).find((c) => rel >= c.s && rel < c.e);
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
        bottom: 36,
        display: "flex",
        justifyContent: "center",
        opacity: op,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1640,
          padding: "14px 40px",
          borderRadius: 24,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.42,
          color: C.ink,
          background: "rgba(255,255,255,0.94)",
          border: `3px solid ${C.cyan}`,
          boxShadow: "0 14px 40px rgba(20,70,160,0.22)",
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

export const AICourseV1: React.FC<RoadmapProps> = ({
  durations,
  lineFrames,
  speechFrames,
  voiceReady,
  subtitles,
  music,
}) => {
  const frame = useCurrentFrame();
  setLineTiming(voiceReady ? lineFrames : defaultLineFrames);
  const starts = durations.reduce<number[]>((a, d, i) => [...a, i === 0 ? 0 : a[i - 1] + durations[i - 1]], []);
  const accent = interpolateColors(frame, starts, SCENES.map((s) => s.accent));

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Background accent={accent} />
      {SCENES.map((s, i) => (
        <Sequence key={s.id} from={starts[i]} durationInFrames={durations[i]}>
          <SceneShell dur={durations[i]}>
            <Video1Scene scene={s} dur={durations[i]} speechFrames={speechFrames[i]} />
          </SceneShell>
          {i > 0 && <Sfx name="whoosh" at={0} vol={0.35} />}
          {voiceReady &&
            lineFrames[i] &&
            lineSpans(s.lines, durations[i]).map((sp, k) => (
              <Sequence key={k} from={sp.s} durationInFrames={sp.e - sp.s + GAP} premountFor={90} style={{ pointerEvents: "none" }}>
                <Audio src={staticFile(`audio/course1/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
              </Sequence>
            ))}
        </Sequence>
      ))}
      {music && <Bgm />}
      {subtitles && <Subtitles starts={starts} durations={durations} speechFrames={speechFrames} />}
    </AbsoluteFill>
  );
};

export const calc: CalculateMetadataFunction<RoadmapProps> = async ({ props }) => {
  const data = timingData as {
    voiceReady?: boolean;
    scenes?: Array<{ id: string; lines: number[]; speechLines?: number[] }>;
  };
  const ok = Boolean(
    data?.voiceReady &&
      data.scenes &&
      data.scenes.length === SCENES.length &&
      data.scenes.every((sc, i) => sc.lines.length === SCENES[i].lines.length)
  );
  const lineFrames: (number[] | null)[] =
    ok && data?.scenes ? data.scenes.map((sc) => sc.lines.map((sec) => Math.ceil(sec * FPS))) : defaultLineFrames;
  const speechFrames: (number[] | null)[] =
    ok && data?.scenes
      ? data.scenes.map((sc, i) =>
          sc.speechLines && sc.speechLines.length === SCENES[i].lines.length
            ? sc.speechLines.map((sec) => Math.ceil(sec * FPS))
            : lineFrames[i]
        )
      : defaultSpeechFrames;
  const durations = lineFrames.map((lf, i) =>
    lf ? LEAD + lf.reduce((a, b) => a + b + GAP, 0) + TAIL : defaultComputedDurations[i]
  );
  return {
    durationInFrames: durations.reduce((a, b) => a + b, 0),
    props: { ...props, durations, lineFrames, speechFrames, voiceReady: ok },
  };
};


export const DEFAULT_DURATION = defaultComputedDurations.reduce((a, b) => a + b, 0);
export const DEFAULT_PROPS: RoadmapProps = {
  durations: defaultComputedDurations,
  lineFrames: defaultLineFrames,
  speechFrames: defaultSpeechFrames,
  voiceReady: true,
  subtitles: true,
  music: false,
};

export const AICourseV1Root: React.FC = () => (
  <Composition
    id="AICourseV1"
    component={AICourseV1}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultComputedDurations.reduce((a, b) => a + b, 0)}
    calculateMetadata={calc}
    defaultProps={{
      durations: defaultComputedDurations,
      lineFrames: defaultLineFrames,
      speechFrames: defaultSpeechFrames,
      voiceReady: true,
      subtitles: true,
      music: false,
    }}
  />
);
