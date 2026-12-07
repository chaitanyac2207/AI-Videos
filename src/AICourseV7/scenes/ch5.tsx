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
  V7Props,
  sceneMeta,
} from "../ui";

/** S30: Where to keep your work — Folder Tree Visual */
const S30: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.amber, C.blue, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[0]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.amber} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="YOUR COURSE FOLDER TREE" color={C.amber} solid size={22} icon="🌳" />
            <div style={{ background: "#0F172A", borderRadius: 18, padding: 28, fontFamily: MONO, fontSize: 27, color: "#F8FAFC", lineHeight: 1.8 }}>
              <div style={{ color: "#FBBF24" }}>📁 Documents /</div>
              <div style={{ paddingLeft: 28, color: "#38BDF8" }}>└── 📁 AI-Engineer-Course /</div>
              <div style={{ paddingLeft: 66, color: "#34D399" }}>├── 📁 video-07-terminal /</div>
              <div style={{ paddingLeft: 66, color: "#94A3B8" }}>└── 📁 video-08-first-program /</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              అంతా ఒకే main folder లో ఉంటే ఎప్పుడూ files వెతకాల్సిన పని ఉండదు!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S31: Open the folder in VS Code */
const S31: React.FC<V7Props> = (p) => (
  <StepChainScene
    {...p}
    banner="OPEN IN VS CODE · File ➔ Open Folder"
    nodes={[
      { icon: "📂", color: C.amber, sub: "VS Code లో File menu నుండి Open Folder నొక్కండి." },
      { icon: "📁", color: C.blue, sub: "మీ video-07-terminal folder ఎంచుకోండి." },
      { icon: "🧭", color: C.green, sub: "Left లో ఉన్న Explorer లో ఆ folder కనిపిస్తుంది." },
    ]}
  />
);

/** S32: The terminal inside VS Code */
const S32: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="VS CODE TERMINAL · లోపలే Terminal Open చేయండి"
    cards={[
      { icon: "📋", color: C.amber, sub: "View menu లోకి వెళ్లి Terminal క్లిక్ చేయండి." },
      { icon: "⌨️", color: C.blue, sub: "లేదా Control + backtick (`) shortcut నొక్కండి." },
      { icon: "📍", color: C.green, sub: "నేరుగా మీరు open చేసిన folder లోనే open అవుతుంది!" },
    ]}
  />
);

/** S33: Check where you are */
const S33: React.FC<V7Props> = (p) => (
  <StepChainScene
    {...p}
    banner="VERIFY YOUR FOLDER · pwd తో సరిచూసుకోండి"
    nodes={[
      { icon: "⌨️", color: C.amber, sub: "VS Code terminal లో pwd అని type చేయండి." },
      { icon: "✅", color: C.green, sub: "అది మీ video-07-terminal folder ని చూపించాలి." },
      { icon: "➡️", color: C.blue, sub: "వేరే చోట ఉంటే cd వాడి అక్కడికి వెళ్లండి." },
    ]}
  />
);

/** S34: code dot: a shortcut */
const S34: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="code . SHORTCUT · కానీ File, Open Folder ఎప్పుడూ సేఫ్"
    cards={[
      { icon: "⚡", color: C.amber, sub: "code . కొడితే ప్రస్తుత folder లో VS Code open అవుతుంది." },
      { icon: "🍎", color: C.blue, sub: "Mac వంటి కొన్ని systems లో దీనికి setup అవసరం కావచ్చు." },
      { icon: "🛡️", color: C.green, sub: "File ➔ Open Folder ఎప్పుడూ అన్ని systems లో పనిచేస్తుంది." },
    ]}
  />
);

/** S35: Habits for your folders */
const S35: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FOLDER HABITS · క్రమమైన అలవాట్లు"
    cards={[
      { icon: "➖", color: C.amber, sub: "Clear names వాడండి, spaces బదులు hyphens." },
      { icon: "🚫", color: C.rose, sub: "Desktop లేదా random చోట్ల folders చేయకండి." },
      { icon: "📓", color: C.green, sub: "మీ folder tree ని notebook లో గీసి పెట్టుకోండి." },
    ]}
  />
);

/** S37: Recap: project folder */
const S37: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.amber} bg={C.tintWarnBg} pad={52}>
            <Pill text="KEY TAKEAWAY · PROJECT FOLDER" color={C.amber} solid size={26} icon="📁" />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="AI-Engineer-Course" color={C.blue} solid size={23} />
              <Pill text="File ➔ Open Folder" color={C.green} solid size={23} />
              <Pill text="Check with pwd" color={C.amber} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES: Record<number, React.FC<V7Props>> = {
  30: S30,
  31: S31,
  32: S32,
  33: S33,
  34: S34,
  35: S35,
  36: TryItSceneView,
  37: S37,
};
