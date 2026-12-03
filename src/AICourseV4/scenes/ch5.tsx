import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V4Props,
  sceneMeta,
} from "../ui";

/** S28: Notes: the basics */
const S28: React.FC<V4Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="HOW TO TAKE NOTES · వేరే వాళ్ళ కోసం కాదు, మీ కోసమే"
    cards={[
      { icon: "📓", color: C.amber, sub: "అందంగా చూపించడానికి కాదు — మీకు అర్థం కావడానికి రాయండి." },
      { icon: "✍️", color: C.blue, sub: "Slides కాపీ కొట్టకుండా మీ సొంత మాటల్లో రాయండి." },
      { icon: "✂️", color: C.green, sub: "పెద్ద పేజీల కంటే చిన్న, సూటి notes 10x useful." },
    ]}
  />
);

/** S29: One page per video — One-Page Notebook Mockup */
const S29: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 158, width: 1728, height: 565, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.amber, C.blue, C.green][k];
            const icon = ["📄", "1️⃣", "2️⃣"][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1, display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ fontSize: 42 }}>{icon}</span>
                  <div>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                    <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                      {s.steps[k].show}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* One-Page Layout Mockup */}
        <Reveal at={L[1]} dir="right" style={{ flex: 1.2, display: "flex" }}>
          <Card ring={C.amber} pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${C.border}`, paddingBottom: 12 }}>
              <span style={{ fontFamily: FONT, fontSize: 26, fontWeight: 900, color: C.ink }}>📓 Page: Video 4 — Study Method</span>
              <Pill text="1 VIDEO = 1 PAGE" color={C.amber} solid size={20} />
            </div>

            <div style={{ background: C.tintInfoBg, border: `2px solid ${C.blue}44`, borderRadius: 16, padding: "18px 22px" }}>
              <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 900, color: C.blue, marginBottom: 8 }}>
                PART 1 · KEY IDEAS (one line each)
              </div>
              <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.ink, lineHeight: 1.55 }}>
                • Self-testing shows gaps; rereading hides gaps.<br />
                • Space reviews on Day 1, Day 7, Day 30.
              </div>
            </div>

            <div style={{ background: C.tintOkBg, border: `2px solid ${C.green}44`, borderRadius: 16, padding: "18px 22px" }}>
              <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 900, color: C.green, marginBottom: 8 }}>
                PART 2 · EXAMPLES &amp; SELF-TEST QUESTIONS
              </div>
              <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.ink, lineHeight: 1.55 }}>
                Q1: Watched Wednesday ➔ When are Day 1 &amp; Day 7?<br />
                Q2: What goes into an error log?
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S30: The error log — 3-Column Table */
const S30: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 158, width: 1728, height: 565, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.rose, C.amber, C.green][k];
            const icon = ["🐞", "🔍", "🔄"][k];
            return (
              <Reveal key={k} at={L[k]} dir="up">
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} h={175}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : col} solid={cur} size={20} />
                    <span style={{ fontSize: 34 }}>{icon}</span>
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 14 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[1]} dir="up" style={{ flex: 1, display: "flex" }}>
          <Card ring={C.blue} pad={26} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="SAMPLE ERROR LOG ENTRY" color={C.blue} solid size={22} icon="📒" />
              <span style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.sub }}>3 Columns: Message · Cause · Fix</span>
            </div>

            <div style={{ border: `2px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.1fr 1.2fr", background: C.tintWarnBg, padding: "14px 20px", fontFamily: FONT, fontSize: 22, fontWeight: 900, color: C.tintWarnInk }}>
                <div>1. Error Message</div>
                <div>2. Real Cause</div>
                <div>3. How I Fixed It</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.1fr 1.2fr", padding: "18px 20px", borderTop: `1.5px solid ${C.border}`, background: "#FFFFFF", fontSize: 22, fontWeight: 700, color: C.ink, gap: 16 }}>
                <div style={{ fontFamily: MONO, color: C.rose }}>FileNotFoundError: notes.txt</div>
                <div style={{ fontFamily: FONT }}>Wrong working folder path</div>
                <div style={{ fontFamily: FONT, color: C.green }}>cd into folder &amp; check exact name</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.1fr 1.2fr", padding: "18px 20px", borderTop: `1.5px solid ${C.border}`, background: C.surface, fontSize: 22, fontWeight: 700, color: C.ink, gap: 16 }}>
                <div style={{ fontFamily: MONO, color: C.rose }}>SyntaxError: missing ':'</div>
                <div style={{ fontFamily: FONT }}>Forgot colon at end of if</div>
                <div style={{ fontFamily: FONT, color: C.green }}>Add ':' on the line before error</div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S31: How many videos a week? */
const S31: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Estimate · Not a Strict Limit" />

      <div style={{ position: "absolute", left: 96, top: 168, width: 1728, height: 550, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28, flex: 1 }}>
          {[
            { icon: "🎬 + 💻", col: C.blue, te: "చూడటం + మీరే ప్రాక్టీస్ చేయడం" },
            { icon: "⏱️ 1h : 2–3h", col: C.amber, te: "1 గంట video కి 2–3 గంటల practice" },
            { icon: "📅 10h ➔ 3–4", col: C.green, te: "వారానికి 10 గంటల్లో 3–4 videos (అంచనా)" },
          ].map((item, k) => {
            const cur = active === k;
            return (
              <Reveal key={k} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card ring={cur ? C.amber : item.col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={34} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : item.col} solid={cur} size={22} />
                  <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 900, color: item.col }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: FONT, fontSize: 33, fontWeight: 900, color: C.ink, lineHeight: 1.3 }}>
                      {s.steps[k].show}
                    </div>
                    <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub, marginTop: 12 }}>
                      {item.te}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Pop at={L[2]} style={{ alignSelf: "center" }}>
          <Pill text="Important: Videos per week depend on your pace — this is an estimate!" color={C.amber} size={24} />
        </Pop>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S32: Sample week (1) — Mon, Tue, Wed */
const S32: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const days = [
    { day: "MON · 2h", icon: "🎬", color: C.blue, te: "కొత్త video చూసి, examples మీరే మళ్లీ చేయండి." },
    { day: "TUE · 2h", icon: "📝", color: C.amber, te: "Practice tiers పూర్తి చేసి, one-page notes రాయండి." },
    { day: "WED · 2h", icon: "💻", color: C.green, te: "ఇంకో కొత్త video చూసి, దాని examples చేయండి." },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Sample 10h Week · Part 1" />

      <div style={{ position: "absolute", left: 96, top: 165, width: 1728, height: 555, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28, flex: 1 }}>
          {days.map((d, k) => {
            const cur = active === k;
            return (
              <Reveal key={d.day} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card ring={cur ? C.amber : d.color} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={34} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Pill text={d.day} color={cur ? C.amber : d.color} solid size={24} />
                    <span style={{ fontSize: 52 }}>{d.icon}</span>
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink, lineHeight: 1.3 }}>
                    {s.steps[k].show}
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: d.color, background: `${d.color}12`, padding: "14px 18px", borderRadius: 14 }}>
                    {d.te}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
        <Pop at={L[2]} style={{ marginTop: 18, alignSelf: "center" }}>
          <Pill text="Mon + Tue + Wed = 6 Hours completed (Thu & Sat next ➔)" color={C.blue} size={23} />
        </Pop>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S33: Sample week (2) — Complete Mon-Sat 10-hour Weekly Plan */
const S33: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const week = [
    { d: "Mon", t: "Video A + examples", h: "2h", col: C.blue, dim: true },
    { d: "Tue", t: "Practice + 1-page notes", h: "2h", col: C.amber, dim: true },
    { d: "Wed", t: "Video B + examples", h: "2h", col: C.cyan, dim: true },
    { d: "Thu", t: "Practice + Day 1 review", h: "2h", col: C.violet, step: 0 },
    { d: "Fri", t: "Rest / Catch-up", h: "Off", col: C.sub, dim: true },
    { d: "Sat", t: "Day 7 review + quiz + error log", h: "2h", col: C.green, step: 1 },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="5 Days × 2h = 10 Hours" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 18, flex: 1 }}>
          {week.map((w) => {
            const highlighted = w.step !== undefined && active === w.step;
            const at = w.step !== undefined ? L[w.step] : L[0];
            return (
              <Reveal key={w.d} at={at} dir="up" style={{ display: "flex" }}>
                <Card
                  ring={highlighted ? C.amber : w.col}
                  bg={highlighted ? "rgba(255, 251, 235, 0.98)" : w.dim ? "rgba(248, 250, 252, 0.94)" : undefined}
                  pad={22}
                  style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Pill text={w.d.toUpperCase()} color={highlighted ? C.amber : w.col} solid={!w.dim || highlighted} size={20} />
                    <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: w.col }}>{w.h}</span>
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 900, color: w.dim ? C.sub : C.ink, lineHeight: 1.35 }}>
                    {w.t}
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: w.dim ? `${w.col}33` : w.col }} />
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[2]} dir="up">
          <Card ring={C.green} bg={C.tintOkBg} pad={24} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ fontSize: 40 }}>🧮</span>
              <span style={{ fontFamily: FONT, fontSize: 32, fontWeight: 900, color: C.tintOkInk }}>{s.steps[2].show}</span>
            </div>
            <Pill text="Example Plan · Customize Yours" color={C.green} solid size={22} />
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S34: Short blocks beat long ones — 25 min Focus + 5 min Break */
const S34: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.amber} pad={32} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
            <div style={{ flex: 2, background: C.tintInfoBg, border: `2.5px solid ${C.blue}`, borderRadius: 20, padding: "24px 30px" }}>
              <Pill text="FOCUS BLOCK" color={C.blue} solid size={21} icon="🎯" />
              <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 900, color: C.ink, marginTop: 12 }}>25 Minutes</div>
              <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.sub }}>Phone దూరంగా పెట్టి ఏకాగ్రతతో</div>
            </div>
            <div style={{ fontSize: 42, fontWeight: 900, color: C.amber }}>+</div>
            <Reveal at={L[1]} dir="scale" style={{ flex: 1.1 }}>
              <div style={{ background: C.tintOkBg, border: `2.5px solid ${C.green}`, borderRadius: 20, padding: "24px 30px" }}>
                <Pill text="SHORT BREAK" color={C.green} solid size={21} icon="☕" />
                <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 900, color: C.tintOkInk, marginTop: 12 }}>5 Minutes</div>
                <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.tintOkInk }}>నీళ్ళు తాగి, నడిచి రండి</div>
              </div>
            </Reveal>
          </Card>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.green, C.violet][k];
            return (
              <Reveal key={k} at={L[k]} dir="up">
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} solid={cur} size={20} />
                  <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 12 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S35: When you feel stuck */
const S35: React.FC<V4Props> = (p) => (
  <StepChainScene
    {...p}
    banner="3-STEP STUCK PROTOCOL · భయపడకుండా ఇలా చేయండి"
    nodes={[
      { icon: "🔍", color: C.rose, sub: "Error వచ్చినప్పుడు అన్నిటికంటే చివరి line జాగ్రత్తగా చదవండి." },
      { icon: "📝", color: C.amber, sub: "మీరు ఏం try చేశారు, దాని result ఏమైందో రాసుకోండి." },
      { icon: "🙋", color: C.green, sub: "అప్పుడు ఆ details తో స్పష్టంగా question అడగండి." },
    ]}
  />
);

/** S36: Using AI helpers wisely — Rules + Privacy Guard */
const S36: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const rules = [
    { icon: "💪", tag: "RULE 1 · EFFORT FIRST", color: C.blue, te: "ముందు మీరే ప్రయత్నించండి, అప్పుడే AI సాయం తీసుకోండి." },
    { icon: "🧠", tag: "RULE 2 · UNDERSTAND ALL", color: C.green, te: "మీరు వాడే ప్రతి line మీకు అర్థమై ఉండాలి." },
    { icon: "🔒", tag: "RULE 3 · PRIVACY GUARD", color: C.rose, bg: C.tintErrBg, te: "Passwords, API keys, private data ఎప్పుడూ paste చేయకండి!" },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Smart & Safe AI Usage" />

      <div style={{ position: "absolute", left: 96, top: 165, width: 1728, height: 550, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
        {rules.map((r, k) => {
          const cur = active === k;
          return (
            <Reveal key={r.tag} at={L[k]} dir="up" style={{ display: "flex" }}>
              <Card
                ring={cur ? C.amber : r.color}
                bg={cur ? "rgba(255, 251, 235, 0.98)" : r.bg}
                pad={34}
                style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div>
                  <Pill text={r.tag} color={cur ? C.amber : r.color} solid size={21} />
                  <div style={{ fontSize: 64, margin: "24px 0 14px" }}>{r.icon}</div>
                  <div style={{ fontFamily: FONT, fontSize: 33, fontWeight: 900, color: C.ink, lineHeight: 1.28 }}>
                    {s.steps[k].show}
                  </div>
                </div>
                <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 800, color: r.color, background: "#FFFFFFBB", padding: "14px 18px", borderRadius: 14 }}>
                  {r.te}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S39: Recap: notes and weekly plan */
const S39: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const habits = [
    { icon: "📝", title: "One-Page Notes", sub: "Key ideas + Self-test questions", color: C.blue },
    { icon: "📒", title: "Error Log", sub: "Message + Cause + Fix", color: C.rose },
    { icon: "🗓️", title: "Weekly Plan", sub: "10h across 5 days + 25m blocks", color: C.amber },
    { icon: "🤖", title: "Wise AI Use", sub: "Try first · Understand · Zero secrets", color: C.green },
  ];

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 165, width: 1728, height: 550, display: "flex", flexDirection: "column", gap: 22 }}>
        <Reveal at={L[0]} dir="up">
          <Pill text={s.steps[0].show} color={C.amber} solid size={28} icon="⭐" />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, flex: 1 }}>
          {habits.map((h, i) => (
            <Pop key={h.title} at={L[0] + i * 7} style={{ display: "flex" }}>
              <Card ring={h.color} pad={28} style={{ flex: 1, display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ width: 78, height: 78, borderRadius: 20, background: `${h.color}18`, border: `2px solid ${h.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42 }}>
                  {h.icon}
                </div>
                <div>
                  <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 900, color: C.ink }}>{h.title}</div>
                  <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: h.color, marginTop: 6 }}>{h.sub}</div>
                </div>
              </Card>
            </Pop>
          ))}
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES: Record<number, React.FC<V4Props>> = {
  28: S28,
  29: S29,
  30: S30,
  31: S31,
  32: S32,
  33: S33,
  34: S34,
  35: S35,
  36: S36,
  37: TryItSceneView,
  38: TryItSceneView,
  39: S39,
};
