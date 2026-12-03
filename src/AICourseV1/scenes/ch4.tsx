import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V1Props, sceneMeta } from "../ui";

/* SCENE 33: Why: where things are kept */
export const S33: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Idea 3 begins: Where do your photos and notes live?"
    nodes={[
      { icon: "🖼️📝", sub: "Your pictures, voice clips & homework", color: C.violet },
      { icon: "💻📱", sub: "Stored permanently on your drive", color: C.blue },
      { icon: "📄", sub: "Each item lives inside its own file", color: C.green },
    ]}
  />
);

/* SCENE 34: What is a file? */
export const S34: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="A File = Information stored safely under a name"
    cards={[
      { icon: "🏷️", sub: "Name + Data stored together permanently.", color: C.violet },
      { icon: "📷", sub: "holiday.jpg is one picture file.", color: C.blue },
      { icon: "🎵", sub: "song.mp3 is one music file.", color: C.green },
    ]}
  />
);

/* SCENE 35: File name and extension — Big Interactive Dissection */
export const S35: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="right" style={{ left: 96, top: 155 }}>
        <Pill text={`${s.steps[0].label} · ${s.steps[0].show}`} size={28} solid color={C.violet} />
      </Reveal>

      <Reveal at={L[1]} dir="scale" style={{ left: 96, top: 235, width: 1728 }}>
        <Card w={1728} h={475} pad={42} ring={active >= 2 ? C.amber : C.violet} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text={s.steps[1].show} color={C.violet} size={26} />
            <Pill text={s.steps[active >= 2 ? 2 : 1].label} color={C.amber} size={22} solid={active >= 2} />
          </div>

          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 20, fontFamily: MONO }}>
            <div
              style={{
                padding: "28px 56px",
                borderRadius: 24,
                background: active >= 2 ? C.tintInfoBg : C.surface,
                border: `4px solid ${C.blue}`,
                fontSize: 78,
                fontWeight: 900,
                color: C.tintInfoInk,
              }}
            >
              notes
            </div>
            <div style={{ fontSize: 88, fontWeight: 900, color: C.ink }}>.</div>
            <div
              style={{
                padding: "28px 56px",
                borderRadius: 24,
                background: active >= 2 ? C.hlBg : C.surface,
                border: `4px solid ${active >= 2 ? C.amber : C.border}`,
                fontSize: 78,
                fontWeight: 900,
                color: C.tintWarnInk,
              }}
            >
              txt
            </div>
          </div>

          {active >= 2 ? (
            <Reveal at={L[2]} dir="up" style={{ display: "flex", justifyContent: "center", gap: 36 }}>
              <Pill text="PART 1: File Name = notes" color={C.blue} size={28} solid />
              <Pill text="PART 2: Extension = .txt" color={C.amber} size={28} solid />
            </Reveal>
          ) : (
            <div style={{ fontSize: 28, fontWeight: 700, color: C.sub }}>Look at the dot ( . ) splitting the name into two parts...</div>
          )}
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* Helper for File Extension Showcase */
const ExtGridScene: React.FC<
  V1Props & {
    banner: string;
    cards: Array<{ icon: string; ext: string; ex: string; color: string; sub: string }>;
  }
> = ({ idx, dur, speechFrames, banner, cards }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="right" style={{ left: 96, top: 155 }}>
        <Pill text={banner} size={28} solid color={s.accent} />
      </Reveal>
      <div style={{ position: "absolute", left: 96, top: 235, width: 1728, display: "flex", gap: 36 }}>
        {cards.map((c, k) => {
          const isCur = active === k;
          return (
            <Reveal key={c.ext} at={L[k]} dir="scale" style={{ width: 552 }}>
              <Card
                w={552}
                h={465}
                pad={32}
                ring={isCur ? C.amber : c.color}
                bg={isCur ? "rgba(255,251,235,0.98)" : "rgba(255,255,255,0.96)"}
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 54 }}>{c.icon}</span>
                  <Pill text={s.steps[k].label} color={isCur ? C.amber : c.color} size={20} solid={isCur} />
                </div>
                <div style={{ padding: "22px", borderRadius: 20, background: `${c.color}14`, border: `3px solid ${c.color}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 900, color: c.color }}>{c.ext}</div>
                  <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.sub, marginTop: 6 }}>{c.ex}</div>
                </div>
                <div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[k].show}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, marginTop: 6 }}>{c.sub}</div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S36: React.FC<V1Props> = (p) => (
  <ExtGridScene
    {...p}
    banner="Common File Extensions — Set 1"
    cards={[
      { icon: "📝", ext: ".txt", ex: "notes.txt", color: C.blue, sub: "Words without fancy styles" },
      { icon: "🖼️", ext: ".jpg", ex: "photo.jpg", color: C.amber, sub: "Camera photos & images" },
      { icon: "🐍", ext: ".py", ex: "code.py", color: C.violet, sub: "We will write this soon!" },
    ]}
  />
);

export const S37: React.FC<V1Props> = (p) => (
  <ExtGridScene
    {...p}
    banner="Common File Extensions — Set 2"
    cards={[
      { icon: "📕", ext: ".pdf", ex: "report.pdf", color: C.rose, sub: "Printable books & forms" },
      { icon: "🎵", ext: ".mp3", ex: "song.mp3", color: C.violet, sub: "Songs, voice notes & audio" },
      { icon: "🎬", ext: ".mp4", ex: "lesson.mp4", color: C.green, sub: "Movies & recorded videos" },
    ]}
  />
);

/* SCENE 38: Why the extension matters — File Type Launcher Match */
export const S38: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="up" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={135} pad={26} ring={active === 0 ? C.amber : C.violet} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>🧠 {s.steps[0].show}</span>
            <Pill text={s.steps[0].label} color={C.violet} size={22} solid />
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="left" style={{ left: 96, top: 325, width: 1728 }}>
        <Card w={1728} h={175} pad={28} ring={active === 1 ? C.amber : C.blue} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <Pill text="photo.jpg" color={C.amber} size={30} solid />
              <span style={{ fontSize: 44, fontWeight: 900, color: C.blue }}>➔</span>
              <span style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>🖼️ {s.steps[1].show}</span>
            </div>
            <Pill text={s.steps[1].label} color={C.blue} size={22} />
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[2]} dir="right" style={{ left: 96, top: 525, width: 1728 }}>
        <Card w={1728} h={175} pad={28} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <Pill text="song.mp3" color={C.violet} size={30} solid />
              <span style={{ fontSize: 44, fontWeight: 900, color: C.green }}>➔</span>
              <span style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>🎧 {s.steps[2].show}</span>
            </div>
            <Pill text={s.steps[2].label} color={C.green} size={22} />
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 39: File names are exact — Visual Differences */
export const S39: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="File names are exact — every single character matters"
    cards={[
      { icon: "≠", sub: "notes.txt and notes-2.txt are two different files.", color: C.blue },
      { icon: "📎", sub: "notes.txt and notes.pdf are different files too!", color: C.violet },
      { icon: "🔍", sub: "Write clear names like math-notes.txt to find easily.", color: C.green },
    ]}
  />
);

export const S40: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S41: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 42: Recap: file */
export const S42: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.violet} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 3 RECAP · FILE" color={C.violet} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
            <Pill text="notes (Name)" color={C.blue} size={30} />
            <Pill text="+ dot ( . ) +" color={C.sub} size={30} />
            <Pill text=".txt (Extension Type)" color={C.amber} size={30} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES = [S33, S34, S35, S36, S37, S38, S39, S40, S41, S42];
