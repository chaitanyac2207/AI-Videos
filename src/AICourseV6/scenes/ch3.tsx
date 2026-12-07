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

/** S14: Where to download */
const S14: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="OFFICIAL DOWNLOAD · code.visualstudio.com మాత్రమే"
    cards={[
      { icon: "🌐", color: C.violet, sub: "Browser లో code.visualstudio.com open చేయండి." },
      { icon: "💻", color: C.blue, sub: "మీ Windows, macOS లేదా Linux version download చేయండి." },
      { icon: "🚫", color: C.rose, sub: "తెలియని third-party download sites వాడకండి." },
    ]}
  />
);

/** S15: Install on Windows */
const S15: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="WINDOWS INSTALL · మూడు సులభమైన Steps"
    nodes={[
      { icon: "📂", color: C.blue, sub: "Download చేసిన VS Code installer open చేయండి." },
      { icon: "📜", color: C.violet, sub: "Licence accept చేసి Next నొక్కండి." },
      { icon: "✅", color: C.green, sub: "Default options అలాగే ఉంచి Finish నొక్కండి." },
    ]}
  />
);

/** S16: Install on macOS */
const S16: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="macOS INSTALL · Applications లోకి Drag చేయండి"
    nodes={[
      { icon: "📦", color: C.amber, sub: "Download చేసిన file ని open చేయండి." },
      { icon: "➡️", color: C.violet, sub: "VS Code icon ని Applications folder లోకి drag చేయండి." },
      { icon: "🚀", color: C.green, sub: "Applications folder నుండి open చేయండి." },
    ]}
  />
);

/** S17: Install on Linux */
const S17: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="LINUX INSTALL · Official Package లేదా Store"
    cards={[
      { icon: "📖", color: C.violet, sub: "మీ Linux distribution కోసం official guide చూడండి." },
      { icon: "📦", color: C.blue, sub: "Package (.deb / .rpm) లేదా software store వాడొచ్చు." },
      { icon: "📱", color: C.green, sub: "Install తర్వాత Apps menu నుండి VS Code open చేయండి." },
    ]}
  />
);

/** S18: The first launch */
const S18: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FIRST LAUNCH · మొదటిసారి ఎలా కనిపిస్తుంది?"
    cards={[
      { icon: "👋", color: C.violet, sub: "మొదట Welcome tab open అవుతుంది." },
      { icon: "🌙", color: C.blue, sub: "సాధారణంగా dark theme తో మొదలవుతుంది." },
      { icon: "❌", color: C.green, sub: "Welcome tab ని X నొక్కి close చేయొచ్చు." },
    ]}
  />
);

/** S19 & S20: VS Code Window Anatomy Mockup */
const WindowAnatomy: React.FC<V6Props & { part: 1 | 2 }> = ({ idx, dur, speechFrames, part }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const hl = (matchStep: number) => active === matchStep;
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={part === 1 ? "Window Anatomy (1/2)" : "Window Anatomy (2/2)"} />

      <div style={{ position: "absolute", left: 96, top: 158, width: 1728, height: 565, display: "flex", gap: 30 }}>
        <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* VS Code Layout Mockup */}
        <Reveal at={L[0]} dir="right" style={{ flex: 1.25, display: "flex" }}>
          <Card ring={C.violet} bg="#0F172A" pad={20} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            {part === 2 && hl(2) && (
              <div style={{ background: "#1E293B", border: `2px solid ${C.amber}`, borderRadius: 10, padding: "8px 16px", fontFamily: MONO, fontSize: 21, color: "#FBBF24", textAlign: "center" }}>
                &gt; Command Palette (Ctrl+Shift+P / Shift+Cmd+P)
              </div>
            )}
            <div style={{ display: "flex", flex: 1, gap: 10 }}>
              {/* Activity Bar */}
              <div style={{ width: 64, background: "#1E293B", borderRadius: 10, border: part === 2 && hl(0) ? `2.5px solid ${C.amber}` : "1.5px solid #334155", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 16, fontSize: 26 }}>
                <span>📁</span>
                <span>🔍</span>
                <span>🧩</span>
              </div>
              {/* Explorer */}
              <div style={{ width: 250, background: "#111827", borderRadius: 10, border: part === 1 && hl(0) ? `2.5px solid ${C.amber}` : "1.5px solid #334155", padding: 14, color: "#E2E8F0", fontFamily: FONT, fontSize: 20 }}>
                <div style={{ fontWeight: 900, color: "#38BDF8", marginBottom: 10 }}>EXPLORER</div>
                <div>📂 AI-Engineer-Course</div>
                <div style={{ paddingLeft: 16, color: "#94A3B8", marginTop: 6 }}>📄 notes.txt</div>
              </div>
              {/* Editor + Panel */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ flex: 1.3, background: "#0B1220", borderRadius: 10, border: part === 1 && hl(1) ? `2.5px solid ${C.amber}` : "1.5px solid #334155", padding: 16, fontFamily: MONO, fontSize: 22, color: "#E2E8F0" }}>
                  <div style={{ color: "#94A3B8" }}># Editor: where you write code</div>
                </div>
                <div style={{ flex: 0.9, background: "#0B1220", borderRadius: 10, border: part === 1 && hl(2) ? `2.5px solid ${C.amber}` : "1.5px solid #334155", padding: 16, fontFamily: MONO, fontSize: 21, color: "#34D399" }}>
                  PANEL / TERMINAL &gt; _
                </div>
              </div>
            </div>
            {/* Status Bar */}
            <div style={{ background: C.blue, borderRadius: 8, border: part === 2 && hl(1) ? `2.5px solid ${C.amber}` : "none", padding: "6px 16px", display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 19, fontWeight: 800, color: "#FFFFFF" }}>
              <span>Status Bar</span>
              <span>Python 3.14.x</span>
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

const S19: React.FC<V6Props> = (p) => <WindowAnatomy {...p} part={1} />;
const S20: React.FC<V6Props> = (p) => <WindowAnatomy {...p} part={2} />;

/** S23: Recap: install and window */
const S23: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.violet} bg={C.tintVioletBg} pad={52}>
            <Pill text="KEY TAKEAWAY · VS CODE WINDOW" color={C.violet} solid size={26} icon="🖥️" />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 30, flexWrap: "wrap" }}>
              <Pill text="Explorer" color={C.blue} solid size={22} />
              <Pill text="Editor" color={C.cyan} solid size={22} />
              <Pill text="Panel (Terminal)" color={C.green} solid size={22} />
              <Pill text="Activity Bar" color={C.violet} solid size={22} />
              <Pill text="Status Bar" color={C.amber} solid size={22} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES: Record<number, React.FC<V6Props>> = {
  14: S14,
  15: S15,
  16: S16,
  17: S17,
  18: S18,
  19: S19,
  20: S20,
  21: TryItSceneView,
  22: TryItSceneView,
  23: S23,
};
