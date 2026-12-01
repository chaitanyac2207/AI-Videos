import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneSpec } from "../script";
import { C } from "../theme";
import { lineStarts } from "../timing";
import { BuildList, Callout, Card, Pill, Pop, Reveal, Sfx, StageHeading, TryItCard } from "../ui";
import {
  AiCirclesViz,
  NeuralLayersViz,
  RulesVsLearningViz,
  SpamExamplesViz,
  SpamPredictViz,
  ThreeQuestionsViz,
  ThreeWordsViz,
  TrainPredViz,
} from "../viz";

const ICON_MAP: Record<string, string> = {
  EXPLAIN: "💡",
  PICTURE: "🖼️",
  "TRY IT": "⏸️",
  RECAP: "🔁",
};

export const Video2Scene: React.FC<{
  scene: SceneSpec;
  dur: number;
  speechFrames: number[] | null;
}> = ({ scene, dur, speechFrames }) => {
  const f = useCurrentFrame();
  const L = lineStarts(scene.lines, dur);
  const badge = `SCENE ${String(scene.sceneNo).padStart(2, "0")} · ${scene.kind}`;

  if (scene.kind === "TRY IT") {
    const qStart = L[0];
    const aStart = L[1] ?? qStart + 240;
    const qStep = scene.steps[0];
    const aStep = scene.steps[1];

    return (
      <>
        <StageHeading no={badge} title={scene.title} accent={C.amber} right={scene.chapter} />
        <div style={{ position: "absolute", left: 96, top: 205, width: 1728 }}>
          {f < aStart ? (
            <TryItCard
              at={qStart}
              label={qStep.label}
              prompt={qStep.show}
              hint="No timer and no countdown — pause the video to think before Answer appears."
            />
          ) : (
            aStep && (
              <Pop at={aStart}>
                <Card w={1728} ring={C.green} bg={C.tintOkBg} pad={46}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                    <Pill text={`✅ ${aStep.label}`} size={28} color={C.green} solid />
                    <Pill text="ANSWER" size={24} color={C.green} />
                  </div>
                  <div style={{ fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.32 }}>
                    {aStep.show}
                  </div>
                </Card>
              </Pop>
            )
          )}
        </div>
        <Sfx name="chime" at={qStart} vol={0.3} />
        {aStep && <Sfx name="chime" at={aStart} vol={0.4} />}
      </>
    );
  }

  if (scene.diagram === "next_v3") {
    return (
      <>
        <StageHeading no={badge} title={scene.title} accent={C.green} right={scene.chapter} />
        <div style={{ position: "absolute", left: 96, top: 190, width: 1728 }}>
          <Pop at={L[0]}>
            <Card w={1728} h={560} ring={C.green} bg={C.tintOkBg} pad={46}>
              <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 26, textAlign: "center" }}>
                <div>
                  <Pill text="NEXT · VIDEO 3 (V003)" size={28} color={C.green} solid />
                </div>
                <div style={{ fontSize: 58, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                  AI Jobs: Roles, Skills &amp; Honest Picture
                </div>
                <div style={{ fontSize: 36, fontWeight: 700, color: C.tintOkInk }}>
                  What Companies Ask For, Real Numbers With Sources &amp; How Projects Help
                </div>
                {f >= L[1] && (
                  <Pop at={L[1]}>
                    <div
                      style={{
                        display: "inline-block",
                        marginTop: 8,
                        padding: "14px 36px",
                        borderRadius: 999,
                        background: C.hlBg,
                        border: `2.5px solid ${C.amber}`,
                        fontSize: 34,
                        fontWeight: 900,
                        color: C.ink,
                      }}
                    >
                      మళ్ళీ కలుద్దాం! See you slowly in Video 3! 👋
                    </div>
                  </Pop>
                )}
              </div>
            </Card>
          </Pop>
        </div>
        <Sfx name="pop" at={L[0]} vol={0.3} />
        <Sfx name="chime" at={L[1] ?? L[0] + 60} vol={0.45} />
      </>
    );
  }

  let activeStep = 0;
  L.forEach((st, idx) => {
    if (f >= st) activeStep = idx;
  });

  const hasDiagram = Boolean(scene.diagram);
  const lastIdx = scene.steps.length - 1;
  const lastSpokenEnd = L[lastIdx] + Math.max(18, Math.round((speechFrames?.[lastIdx] ?? 60) * 0.6));
  const items = scene.steps.map((st, idx) => ({
    at: L[idx],
    icon: idx === 0 ? ICON_MAP[scene.kind] ?? "💡" : idx === 1 ? "🧭" : "✅",
    text: st.show,
    tag: st.label,
  }));

  return (
    <>
      <StageHeading no={badge} title={scene.title} accent={scene.accent} right={scene.chapter} />
      <div style={{ position: "absolute", left: 96, top: hasDiagram ? 166 : 195, width: 1728 }}>
        <BuildList items={items} accent={scene.accent} w={1728} compact={hasDiagram} />

        {scene.diagram === "three_words" && (
          <div style={{ marginTop: 18 }}>
            <ThreeWordsViz step={activeStep} />
          </div>
        )}
        {(scene.diagram === "rules_way" || scene.diagram === "learning_way") && (
          <div style={{ marginTop: 18 }}>
            <RulesVsLearningViz mode={scene.diagram === "rules_way" ? "rules" : "learning"} step={activeStep} />
          </div>
        )}
        {scene.diagram === "spam_examples" && (
          <div style={{ marginTop: 18 }}>
            <SpamExamplesViz step={activeStep} />
          </div>
        )}
        {scene.diagram === "spam_predict" && (
          <div style={{ marginTop: 18 }}>
            <SpamPredictViz step={activeStep} />
          </div>
        )}
        {scene.diagram === "train_pred" && (
          <div style={{ marginTop: 18 }}>
            <TrainPredViz step={activeStep} />
          </div>
        )}
        {scene.diagram === "neural_layers" && (
          <div style={{ marginTop: 18 }}>
            <NeuralLayersViz step={activeStep} />
          </div>
        )}
        {(scene.diagram === "ai_circles" || scene.diagram === "genai_circles") && (
          <div style={{ marginTop: 18 }}>
            <AiCirclesViz step={scene.diagram === "genai_circles" ? 2 : activeStep} showGenAi={scene.diagram === "genai_circles"} />
          </div>
        )}
        {scene.diagram === "three_questions" && (
          <div style={{ marginTop: 18 }}>
            <ThreeQuestionsViz step={activeStep} />
          </div>
        )}

        {scene.check && (
          <Reveal at={lastSpokenEnd} style={{ position: "relative", marginTop: hasDiagram ? 16 : 26 }}>
            <Callout kind="check" w={1728}>
              {scene.check}
            </Callout>
          </Reveal>
        )}
      </div>

      {scene.steps.map((_s, idx) =>
        idx > 0 ? <Sfx key={idx} name="pop" at={L[idx]} vol={0.3} /> : null
      )}
      {scene.check && <Sfx name="chime" at={lastSpokenEnd} vol={0.35} />}
    </>
  );
};
