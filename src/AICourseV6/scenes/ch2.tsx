import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V6Props,
  sceneMeta,
} from "../ui";

/** S06: Why an editor? — Plain Notepad vs Code Editor */
const S06: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 32 }}>
        <Reveal at={L[0]} dir="left" style={{ display: "flex" }}>
          <Card ring={active <= 1 ? C.amber : C.sub} pad={34} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="PLAIN TEXT EDITOR (NOTEPAD)" color={C.sub} solid size={22} icon="📄" />
              <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 18 }}>
                {s.steps[0].show}
              </div>
              <Reveal at={L[1]} dir="up">
                <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.sub, marginTop: 10 }}>
                  {s.steps[1].show}
                </div>
              </Reveal>
            </div>
            <div style={{ background: C.surface, border: `2px solid ${C.border}`, borderRadius: 16, padding: 24, fontFamily: MONO, fontSize: 26, color: C.ink, lineHeight: 1.65 }}>
              <div>name = "Raju"</div>
              <div>print("Hello", name)</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.sub }}>
              రంగులు లేవు, hints లేవు, Run button ఉండదు.
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[2]} dir="right" style={{ display: "flex" }}>
          <Card ring={active === 2 ? C.amber : C.cyan} bg="#0F172A" pad={34} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="CODE EDITOR (VS CODE)" color={C.cyan} solid size={22} icon="✨" />
              <Pill text="▶ Run Python File" color={C.green} solid size={21} />
            </div>
            <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: "#F8FAFC" }}>
              {s.steps[2].show}
            </div>
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 16, padding: 24, fontFamily: MONO, fontSize: 26, lineHeight: 1.65 }}>
              <div>
                <span style={{ color: "#38BDF8" }}>name</span> <span style={{ color: "#94A3B8" }}>=</span>{" "}
                <span style={{ color: "#34D399" }}>"Raju"</span>
              </div>
              <div>
                <span style={{ color: "#FBBF24" }}>print</span>
                <span style={{ color: "#F8FAFC" }}>(</span>
                <span style={{ color: "#34D399" }}>"Hello"</span>
                <span style={{ color: "#F8FAFC" }}>, </span>
                <span style={{ color: "#38BDF8" }}>name</span>
                <span style={{ color: "#F8FAFC" }}>)</span>
              </div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              Colours + smart hints + ఒక్క click తో run button అన్నీ ఉంటాయి!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S07: What is VS Code? */
const S07: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHAT IS VS CODE? · Microsoft తయారు చేసిన Free Editor"
    cards={[
      { icon: "🆓", color: C.cyan, sub: "ఎటువంటి రుసుము లేకుండా free గా లభిస్తుంది." },
      { icon: "💻", color: C.blue, sub: "Windows, macOS మరియు Linux అన్నింటిలోనూ పనిచేస్తుంది." },
      { icon: "👩‍💻", color: C.green, sub: "ప్రపంచవ్యాప్తంగా కోట్ల మంది developers దీన్ని వాడుతున్నారు." },
    ]}
  />
);

/** S08: The three pieces */
const S08: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="THE THREE PIECES · ఈ మూడు కలిసి పనిచేస్తాయి"
    nodes={[
      { icon: "📝", color: C.blue, sub: "మీరు code రాసి organize చేసుకునే editor." },
      { icon: "🧩", color: C.cyan, sub: "VS Code ని Python తో కలిపే connector." },
      { icon: "🐍", color: C.green, sub: "మీ code ని చదివి నిజంగా run చేసే program." },
    ]}
  />
);

/** S09: What is an extension? */
const S09: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHAT IS AN EXTENSION? · కొత్త శక్తిని ఇచ్చే Add-on"
    cards={[
      { icon: "🔌", color: C.cyan, sub: "VS Code కి అదనపు ఫీచర్లు జోడించే చిన్న add-on." },
      { icon: "🐛", color: C.blue, sub: "Hints, run button మరియు step-by-step debugging ఇస్తుంది." },
      { icon: "⚠️", color: C.rose, sub: "ఇది Python ని install చేయదు — interpreter వేరుగా ఉండాలి." },
    ]}
  />
);

/** S10: A picture: the workshop */
const S10: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WORKSHOP ANALOGY · సులభంగా గుర్తుంచుకోవడానికి"
    cards={[
      { icon: "🛠️", color: C.blue, sub: "మీరు నిలబడి వంట రాసే workbench = VS Code." },
      { icon: "🔗", color: C.cyan, sub: "Workbench ని వంటగదితో కలిపే connector = Extension." },
      { icon: "👨‍🍳", color: C.green, sub: "Recipe ని చూసి సరిగ్గా వండే cook = Interpreter (guess చేయదు!)." },
    ]}
  />
);

/** S13: Recap: the three pieces */
const S13: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.cyan} bg={C.tintInfoBg} pad={52}>
            <Pill text="KEY TAKEAWAY · THREE PIECES" color={C.cyan} solid size={26} icon="🧩" />
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 22, marginTop: 30 }}>
              <Pill text="1. VS Code (Editor)" color={C.blue} solid size={24} />
              <Pill text="2. Python Extension (Connector)" color={C.cyan} solid size={24} />
              <Pill text="3. Python Interpreter (Runner)" color={C.green} solid size={24} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES: Record<number, React.FC<V6Props>> = {
  6: S06,
  7: S07,
  8: S08,
  9: S09,
  10: S10,
  11: TryItSceneView,
  12: TryItSceneView,
  13: S13,
};
