import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V1Props, sceneMeta } from "../ui";

/* SCENE 43: Why: files get messy — Chaos vs Clean Folder */
export const S43: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 185, width: 780 }}>
        <Card w={780} h={505} pad={36} ring={active === 0 ? C.rose : C.border} bg={active === 0 ? C.tintErrBg : "rgba(255,255,255,0.95)"} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="🤯 WITHOUT FOLDERS" color={C.rose} size={24} solid />
            <Pill text={s.steps[0].label} color={C.rose} size={20} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, padding: 18, borderRadius: 18, background: "#FFFFFF", border: `2px dashed ${C.rose}` }}>
            {["img1.jpg", "bill.pdf", "song.mp3", "note.txt", "vid.mp4", "pic9.jpg"].map((f) => (
              <span key={f} style={{ padding: "8px 14px", borderRadius: 10, background: C.tintErrBg, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.rose }}>{f}</span>
            ))}
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="right" style={{ left: 920, top: 185, width: 904 }}>
        <Card w={904} h={505} pad={36} ring={active >= 1 ? C.amber : C.green} bg={active >= 1 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="🗂️ WITH FOLDERS" color={C.green} size={24} solid />
            <Pill text={s.steps[active >= 2 ? 2 : 1].label} color={C.amber} size={20} solid />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <div style={{ padding: 18, borderRadius: 18, background: "#FFFFFF", border: `2px solid ${C.blue}`, textAlign: "center" }}><div style={{ fontSize: 44 }}>📁</div><div style={{ fontWeight: 900, fontSize: 24 }}>Photos</div></div>
            <div style={{ padding: 18, borderRadius: 18, background: "#FFFFFF", border: `2px solid ${C.amber}`, textAlign: "center" }}><div style={{ fontSize: 44 }}>📁</div><div style={{ fontWeight: 900, fontSize: 24 }}>Notes</div></div>
            <div style={{ padding: 18, borderRadius: 18, background: "#FFFFFF", border: `2px solid ${C.violet}`, textAlign: "center" }}><div style={{ fontSize: 44 }}>📁</div><div style={{ fontWeight: 900, fontSize: 24 }}>Music</div></div>
          </div>
          <div style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>
            {active >= 2 ? `🗄️ ${s.steps[2].show}` : `✅ ${s.steps[1].show}`}
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 44: A folder example — Nested Boxes Picture */
export const S44: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 170, width: 1728 }}>
        <Card w={1728} h={530} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? "rgba(255,251,235,0.95)" : C.tintInfoBg}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.tintInfoInk }}>📁 Documents ({s.steps[0].show})</span>
            <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
          </div>

          {active >= 1 && (
            <Reveal at={L[1]} dir="up">
              <div style={{ padding: 30, borderRadius: 24, background: active === 1 ? C.hlBg : "#FFFFFF", border: `3px solid ${active === 1 ? C.amber : C.cyan}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                  <span style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.cyan }}>📁 AI-Course ({s.steps[1].show})</span>
                  <Pill text={s.steps[1].label} color={C.cyan} size={22} solid={active === 1} />
                </div>

                {active >= 2 && (
                  <Reveal at={L[2]} dir="scale">
                    <div style={{ padding: "26px 32px", borderRadius: 20, background: C.tintOkBg, border: `3px solid ${C.green}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: C.tintOkInk }}>📄 notes.txt ({s.steps[2].show})</span>
                      <Pill text={s.steps[2].label} color={C.green} size={22} solid />
                    </div>
                  </Reveal>
                )}
              </div>
            </Reveal>
          )}
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 45: Folders inside folders */
export const S45: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Folders inside folders form a branching Tree"
    cards={[
      { icon: "📂", sub: "One outer folder holds many inner folders.", color: C.amber },
      { icon: "🌳", sub: "Branches open outward into smaller folders.", color: C.green },
      { icon: "🗄️", sub: "Big cupboard -> Medium drawer -> Small box.", color: C.blue },
    ]}
  />
);

/* SCENE 46: What is a path? */
export const S46: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="A Path = The Exact Address of Any File"
    nodes={[
      { icon: "📍", sub: "Tells the computer exactly where to look", color: C.blue },
      { icon: "🪜", sub: "Folders listed from outside to inside", color: C.amber },
      { icon: "📄", sub: "Ends cleanly at the target file name", color: C.green, pill: "FULL PATH" },
    ]}
  />
);

/* SCENE 47: How to read a path — Left-to-Right Visual Pointer */
export const S47: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const parts = [
    { icon: "📁", name: "Documents", desc: s.steps[0].show, color: C.blue },
    { icon: "📂", name: "AI-Course", desc: s.steps[1].show, color: C.amber },
    { icon: "📄", name: "notes.txt", desc: s.steps[2].show, color: C.green },
  ];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="right" style={{ left: 96, top: 155 }}>
        <Pill text="Read a Path from Left ➔ Right" size={28} solid color={C.amber} />
      </Reveal>

      <div style={{ position: "absolute", left: 96, top: 245, width: 1728, display: "flex", alignItems: "center", gap: 20 }}>
        {parts.map((p, k) => {
          const isCur = active === k;
          return (
            <React.Fragment key={p.name}>
              <Reveal at={L[k]} dir="up" style={{ width: 516 }}>
                <Card w={516} h={435} pad={32} ring={isCur ? C.amber : p.color} bg={isCur ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
                  <div><Pill text={s.steps[k].label} color={isCur ? C.amber : p.color} size={22} solid /></div>
                  <div style={{ fontSize: 64 }}>{p.icon}</div>
                  <div style={{ fontFamily: MONO, fontSize: 42, fontWeight: 900, color: p.color }}>{p.name}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: C.ink }}>{p.desc}</div>
                </Card>
              </Reveal>
              {k < 2 && <Reveal at={L[k + 1]} dir="scale"><div style={{ fontSize: 54, fontWeight: 900, color: C.amber }}>❯</div></Reveal>}
            </React.Fragment>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 48: Real paths use slashes — Windows vs Mac/Linux */
export const S48: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="up" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={135} pad={28} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>✏️ {s.steps[0].show}</span>
            <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="left" style={{ left: 96, top: 335, width: 830 }}>
        <Card w={830} h={355} pad={34} ring={active === 1 ? C.amber : C.blue} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="🪟 WINDOWS · Backslash ( \ )" color={C.blue} size={26} solid />
            <Pill text={s.steps[1].label} color={C.blue} size={20} />
          </div>
          <div style={{ padding: "24px", borderRadius: 18, background: "#0F172A", color: "#F8FAFC", fontFamily: MONO, fontSize: 34, fontWeight: 900, textAlign: "center" }}>
            Documents<span style={{ color: "#FBBF24" }}>\</span>AI-Course<span style={{ color: "#FBBF24" }}>\</span>notes.txt
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: C.ink }}>{s.steps[1].show}</div>
        </Card>
      </Reveal>

      <Reveal at={L[2]} dir="right" style={{ left: 970, top: 335, width: 854 }}>
        <Card w={854} h={355} pad={34} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="🍎🐧 MAC & LINUX · Forward slash ( / )" color={C.green} size={26} solid />
            <Pill text={s.steps[2].label} color={C.green} size={20} />
          </div>
          <div style={{ padding: "24px", borderRadius: 18, background: "#0F172A", color: "#F8FAFC", fontFamily: MONO, fontSize: 34, fontWeight: 900, textAlign: "center" }}>
            Documents<span style={{ color: "#34D399" }}>/</span>AI-Course<span style={{ color: "#34D399" }}>/</span>notes.txt
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: C.ink }}>{s.steps[2].show}</div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S49: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S50: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 51: Recap: folders and paths */
export const S51: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.amber} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 4 RECAP · FOLDERS & PATHS" color={C.amber} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 36 }}>
            <Pill text="📁 Folder = Drawer holding files" color={C.blue} size={28} />
            <Pill text="📍 Path = Exact address to reach a file" color={C.green} size={28} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES = [S43, S44, S45, S46, S47, S48, S49, S50, S51];
