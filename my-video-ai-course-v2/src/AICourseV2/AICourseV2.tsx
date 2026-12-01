import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { LEAD, RoadmapProps, TAIL, cuesFor, defaultDurations } from "./timing";
import { Background, CL, SceneShell, Sfx } from "./ui";
import { D01 } from "./scenes/D01_Recap";
import { D02 } from "./scenes/D02_Software";
import { D03 } from "./scenes/D03_Python";
import { D04 } from "./scenes/D04_VSCode";
import { D05 } from "./scenes/D05_Git";
import { D06 } from "./scenes/D06_Folder";
import { D07 } from "./scenes/D07_FirstFile";
import { D08 } from "./scenes/D08_Run";
import { D09 } from "./scenes/D09_Conclusion";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [D01, D02, D03, D04, D05, D06, D07, D08, D09];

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

export const AICourseV2: React.FC<RoadmapProps> = ({ durations, voiceReady, subtitles }) => {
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
                <Audio src={staticFile(`audio/course2/vo/${s.id}.mp3`)} volume={1} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      {subtitles && <Subtitles starts={starts} durations={durations} />}
    </AbsoluteFill>
  );
};

/* --------------- Composition: duration comes from the real voice-over --------------- */
const calc: CalculateMetadataFunction<RoadmapProps> = async ({ props }) => {
  let data: { voiceReady?: boolean; scenes?: number[] } | null = null;
  try {
    const r = await fetch(staticFile("audio/course2/durations.json"));
    data = await r.json();
  } catch {
    data = null;
  }
  const secs = data?.scenes && data.scenes.length === SCENES.length ? data.scenes : null;
  const ready = Boolean(data?.voiceReady && secs);
  const durations = ready && secs ? secs.map((s) => Math.ceil(s * FPS) + LEAD + TAIL) : defaultDurations();
  return { durationInFrames: durations.reduce((a, b) => a + b, 0), props: { ...props, durations, voiceReady: ready } };
};

export const AICourseV2Root: React.FC = () => (
  <Composition
    id="AICourseV2"
    component={AICourseV2}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={defaultDurations().reduce((a, b) => a + b, 0)}
    defaultProps={{ durations: defaultDurations(), voiceReady: false, subtitles: true } satisfies RoadmapProps}
    calculateMetadata={calc}
  />
);
