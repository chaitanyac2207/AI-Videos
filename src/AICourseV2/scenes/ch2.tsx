import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V2Props, sceneMeta } from "../ui";

/* SCENE 06: Why some tasks are hard — Human Easy vs Exact Rules Hard */
export const S06: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 185, width: 820 }}>
        <Card w={820} h={505} pad={36} ring={active <= 1 ? C.amber : C.green} bg={active <= 1 ? C.tintOkBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="😊 EASY FOR HUMANS" color={C.green} size={26} solid />
            <Pill text={s.steps[active === 1 ? 1 : 0].label} color={C.green} size={22} />
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ padding: "24px", borderRadius: 20, background: "#FFFFFF", border: `3px solid ${active === 1 ? C.amber : C.green}`, display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ fontSize: 56 }}>🧑</span>
            <span style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>
              {active >= 1 ? s.steps[1].show : "..."}
            </span>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[2]} dir="right" style={{ left: 960, top: 185, width: 864 }}>
        <Card w={864} h={505} pad={36} ring={active >= 2 ? C.amber : C.rose} bg={active >= 2 ? C.hlBg : C.tintErrBg} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="❌ HARD BY EXACT RULES" color={C.rose} size={26} solid />
            <Pill text={s.steps[2].label} color={C.amber} size={22} solid />
          </div>
          <div style={{ fontSize: 72, textAlign: "center" }}>📜❓🤯</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: C.ink, textAlign: "center", lineHeight: 1.28 }}>
            {s.steps[2].show}
          </div>
          <div style={{ padding: "16px 20px", borderRadius: 16, background: "#FFFFFF", fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.rose, textAlign: "center" }}>
            If nose is 2cm and cheek angle... Impossible!
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S07: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="More tasks easy for brains, hard as strict rules"
    cards={[
      { icon: "🗣️", sub: "Instant voice match in 1 second.", color: C.blue },
      { icon: "✍️", sub: "You still decode messy scribbled notes!", color: C.violet },
      { icon: "🐱", sub: "Any lighting, pose, colour — clearly a cat.", color: C.green },
    ]}
  />
);

export const S08: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Working Definition: What Is AI?"
    cards={[
      { icon: "🧠", sub: "Working definition — tasks needing intelligence.", color: C.blue },
      { icon: "🎙️", sub: "Voice notes converted cleanly into words.", color: C.cyan },
      { icon: "📺", sub: "Smart video feeds matching your taste.", color: C.green },
    ]}
  />
);

/* SCENE 09: AI is not human */
export const S09: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 185, width: 820 }}>
        <Card w={820} h={505} pad={36} ring={active === 0 ? C.amber : C.rose} bg={active === 0 ? C.hlBg : C.tintErrBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="🚫 NOT A HUMAN MIND" color={C.rose} size={24} solid />
            <Pill text={s.steps[0].label} color={C.rose} size={20} />
          </div>
          <div style={{ fontSize: 78 }}>🤖 ≠ 🧠</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="right" style={{ left: 960, top: 185, width: 864 }}>
        <Card w={864} h={505} pad={36} ring={active >= 1 ? C.amber : C.blue} bg="rgba(255,255,255,0.96)" style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ padding: "22px 26px", borderRadius: 20, background: active === 1 ? C.hlBg : C.tintInfoBg, border: `2.5px solid ${active === 1 ? C.amber : C.blue}` }}>
            <Pill text={s.steps[1].label} color={C.blue} size={20} solid />
            <div style={{ fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 10 }}>🔍 {s.steps[1].show}</div>
          </div>
          {active >= 2 && (
            <Reveal at={L[2]} dir="up">
              <div style={{ padding: "22px 26px", borderRadius: 20, background: C.tintErrBg, border: `3px solid ${C.rose}` }}>
                <Pill text={`⚠ ${s.steps[2].label}`} color={C.rose} size={20} solid />
                <div style={{ fontSize: 34, fontWeight: 900, color: C.rose, marginTop: 10 }}>{s.steps[2].show}</div>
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

export const S10: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Data + Patterns: How AI Spots Clues"
    nodes={[
      { icon: "🖼️📧", sub: "Raw photos, emails, numbers", color: C.blue, pill: "DATA" },
      { icon: "🔁", sub: "Clues appearing again & again", color: C.violet, pill: "PATTERN" },
      { icon: "🚫", sub: 'Words like "win a prize"!', color: C.rose, pill: "SPAM CLUE" },
    ]}
  />
);

export const S11: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Everyday AI Around You — Set 1"
    cards={[
      { icon: "🗺️", sub: "Traffic & arrival predictions.", color: C.blue },
      { icon: "🎬", sub: "Learns what kind of videos you enjoy.", color: C.rose },
      { icon: "🎙️", sub: "Turns spoken voice notes into text.", color: C.green },
    ]}
  />
);

export const S12: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Everyday AI Around You — Set 2"
    cards={[
      { icon: "📧", sub: "Blocks suspicious junk mail.", color: C.amber },
      { icon: "🌐", sub: "Telugu ⇄ English in seconds.", color: C.cyan },
      { icon: "📱🔓", sub: "Unlocks safely using your face.", color: C.violet },
    ]}
  />
);

/* SCENE 13: AI is many tools */
export const S13: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="up" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={135} pad={26} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>🧰 {s.steps[0].show}</span>
            <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="left" style={{ left: 96, top: 330, width: 1120 }}>
        <Card w={1120} h={365} pad={32} ring={active === 1 ? C.amber : C.cyan} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</span>
            <Pill text={s.steps[1].label} color={C.cyan} size={22} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr", alignItems: "center", gap: 16, textAlign: "center" }}>
            <div style={{ padding: 24, borderRadius: 20, background: C.tintInfoBg, border: `2.5px solid ${C.blue}` }}><div style={{ fontSize: 48 }}>🛡️</div><div style={{ fontSize: 28, fontWeight: 900 }}>Spam Filter</div></div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.rose }}>≠</div>
            <div style={{ padding: 24, borderRadius: 20, background: C.tintVioletBg, border: `2.5px solid ${C.violet}` }}><div style={{ fontSize: 48 }}>💬</div><div style={{ fontSize: 28, fontWeight: 900 }}>Chatbot</div></div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[2]} dir="right" style={{ left: 1246, top: 330, width: 578 }}>
        <Card w={578} h={365} pad={32} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text={s.steps[2].label} color={C.green} size={22} solid /></div>
          <div style={{ fontSize: 64 }}>🏷️</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: C.tintOkInk }}>{s.steps[2].show}</div>
          <div style={{ fontSize: 23, fontWeight: 700, color: C.sub }}>One umbrella word for many tools!</div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S14: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S15: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;

export const S16: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.cyan} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 1 RECAP · ARTIFICIAL INTELLIGENCE" color={C.cyan} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
            <Pill text="🔍 Finds Patterns" color={C.blue} size={28} />
            <Pill text="≠ Human Brain" color={C.violet} size={28} />
            <Pill text="⚠ Can Be Wrong" color={C.amber} size={28} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES = [S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16];
