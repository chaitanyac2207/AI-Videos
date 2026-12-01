import React from "react";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Stage, T } from "../kit";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;

/* =========================================================================
   SCENE 1: Introduction and Recap (01)
   ========================================================================= */
export const C01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 14", "Linear Algebra: Matrix Types, Determinants, Inverse & Eigenvalues", "లీనియర్ ఆల్జీబ్రా అడ్వాన్స్డ్ కాన్సెప్ట్స్", C.blue)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="AI Foundations Series · Video 14 📐" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 13 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video 13 Recap: Vectors, Matrices & NumPy Operations ⚡" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "Scalars & Vectors", desc: "1D numerical arrays & magnitudes", c: C.blue, at: L[2] },
          { name: "2D Matrices", desc: "Grids of rows & columns for data", c: C.green, at: L[2] + 8 },
          { name: "Dot Product", desc: "Vector similarity & projections", c: C.amber, at: L[2] + 16 },
          { name: "Matrix Multiply", desc: "C-speed array arithmetic in NumPy", c: C.rose, at: L[2] + 24 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* 4 Pillars of Video 14 */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 210 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          <Card w={405} h={430} ring={C.blue} pad={26}>
            <div style={{ fontSize: 52 }}>📊</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue, margin: "12px 0" }}>1. Matrix Types</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Row, Column, Square, Zero, Identity, Diagonal, and Symmetric matrices.
            </div>
          </Card>
          <Card w={405} h={430} ring={C.cyan} pad={26}>
            <div style={{ fontSize: 52 }}>🔢</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan, margin: "12px 0" }}>2. Determinants</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Single scalar value det(A) = ad - bc. Determines if matrix is invertible.
            </div>
          </Card>
          <Card w={405} h={430} ring={C.green} pad={26}>
            <div style={{ fontSize: 52 }}>🔄</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.green, margin: "12px 0" }}>3. Matrix Inverse</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              A · A⁻¹ = I. Solving linear systems, non-singular vs singular checks.
            </div>
          </Card>
          <Card w={405} h={430} ring={C.purple} pad={26}>
            <div style={{ fontSize: 52 }}>⭐</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.purple, margin: "12px 0" }}>4. Eigenvalues</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Av = λv. Direction-preserving vectors powering PCA & Dimensionality Reduction!
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[5]} dir="scale" style={{ left: 340, top: 690 }}>
        <Pill text="Foundations for Machine Learning, Deep Learning & Computer Vision! 🚀" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[3]} vol={0.4} />
      <Sfx name="pop" at={L[5]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: Types of Matrices (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "Types of Matrices", "వివిధ రకాల మాట్రిసెస్", C.cyan)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Matrices have specific geometric and structural forms 📐" size={32} color={C.cyan} />
      </Reveal>

      {/* Row 1: 4 Matrix types */}
      <div style={{ position: "absolute", left: 110, top: 220, display: "flex", gap: 20 }}>
        {/* 1. Row Matrix */}
        <Reveal at={L[2]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.blue}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>1. Row Matrix</div>
              <Pill text="1 × 3" size={18} color={C.blue} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Single row only</div>
            <div style={{ marginTop: 16, padding: "12px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 22, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ 1 &nbsp; 2 &nbsp; 3 ]
            </div>
          </Card>
        </Reveal>

        {/* 2. Column Matrix */}
        <Reveal at={L[3]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.cyan}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan }}>2. Column Matrix</div>
              <Pill text="3 × 1" size={18} color={C.cyan} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Single vertical column</div>
            <div style={{ marginTop: 10, padding: "8px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ 1 ]<br />[ 2 ]<br />[ 3 ]
            </div>
          </Card>
        </Reveal>

        {/* 3. Rectangular Matrix */}
        <Reveal at={L[4]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.amber}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>3. Rectangular</div>
              <Pill text="Rows ≠ Cols" size={18} color={C.amber} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Different rows & columns (2×3)</div>
            <div style={{ marginTop: 14, padding: "10px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ 1 &nbsp; 2 &nbsp; 3 ]<br />[ 4 &nbsp; 5 &nbsp; 6 ]
            </div>
          </Card>
        </Reveal>

        {/* 4. Square Matrix */}
        <Reveal at={L[5]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.rose}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.rose }}>4. Square Matrix ⭐</div>
              <Pill text="Rows = Cols" size={18} solid color={C.rose} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Equal dimensions (2×2, 3×3)</div>
            <div style={{ marginTop: 14, padding: "10px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ 1 &nbsp; 2 ]<br />[ 3 &nbsp; 4 ]
            </div>
          </Card>
        </Reveal>
      </div>

      {/* Row 2: 4 Special Matrix types */}
      <div style={{ position: "absolute", left: 110, top: 490, display: "flex", gap: 20 }}>
        {/* 5. Zero Matrix */}
        <Reveal at={L[7]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.slate}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.slate }}>5. Zero Matrix</div>
              <Pill text="All 0s" size={18} color={C.slate} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>All entries are 0 (np.zeros)</div>
            <div style={{ marginTop: 14, padding: "10px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ 0 &nbsp; 0 ]<br />[ 0 &nbsp; 0 ]
            </div>
          </Card>
        </Reveal>

        {/* 6. Identity Matrix */}
        <Reveal at={L[8]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.green}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.green }}>6. Identity (I) ⭐</div>
              <Pill text="A · I = A" size={18} solid color={C.green} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Diagonal is 1s, others 0 (np.eye)</div>
            <div style={{ marginTop: 14, padding: "10px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ <span style={{ color: C.green, fontWeight: 900 }}>1</span> &nbsp; 0 ]<br />[ 0 &nbsp; <span style={{ color: C.green, fontWeight: 900 }}>1</span> ]
            </div>
          </Card>
        </Reveal>

        {/* 7. Diagonal Matrix */}
        <Reveal at={L[10]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.purple}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.purple }}>7. Diagonal Matrix</div>
              <Pill text="Non-zeros diag" size={18} color={C.purple} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Values only on main diagonal</div>
            <div style={{ marginTop: 14, padding: "10px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ <span style={{ color: C.purple, fontWeight: 900 }}>2</span> &nbsp; 0 ]<br />[ 0 &nbsp; <span style={{ color: C.purple, fontWeight: 900 }}>3</span> ]
            </div>
          </Card>
        </Reveal>

        {/* 8. Symmetric Matrix */}
        <Reveal at={L[11]} dir="up" style={{ position: "relative" as const }}>
          <Card w={395} h={240} pad={20} ring={C.blue}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>8. Symmetric Matrix</div>
              <Pill text="Aᵀ = A" size={18} solid color={C.blue} />
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Equals its own Transpose!</div>
            <div style={{ marginTop: 14, padding: "10px", background: "#F1F5F9", borderRadius: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, textAlign: "center", color: C.dark }}>
              [ 1 &nbsp; <span style={{ color: C.blue }}>2</span> ]<br />[ <span style={{ color: C.blue }}>2</span> &nbsp; 4 ]
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[6]} out={L[7] - 4} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="⭐ Important: Determinants & Inverse exist ONLY for Square Matrices!" size={30} solid color={C.rose} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="chime" at={L[8]} vol={0.4} />
      <Sfx name="pop" at={L[11]} />
    </>
  );
};

/* =========================================================================
   SCENE 3: What is a Determinant? (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  return (
    <>
      {H("03", "What is a Determinant?", "డిటర్మినెంట్ అంటే ఏమిటి?", C.blue)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Determinant: A single scalar value computed from a Square Matrix 🔢" size={32} color={C.blue} />
      </Reveal>

      {/* Main Container */}
      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: 2x2 Formula */}
        <Reveal at={L[3]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={480} ring={C.blue} pad={32}>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.sub }}>2 × 2 MATRIX FORMULA</div>
            <div style={{ margin: "24px 0", padding: "20px", background: "#F8FAFC", borderRadius: 14, border: `2px dashed ${C.blue}` }}>
              <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.dark, textAlign: "center" }}>
                det(A) = |A| = <span style={{ color: C.blue }}>a·d</span> − <span style={{ color: C.rose }}>b·c</span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 30, marginTop: 30 }}>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, padding: "16px 28px", background: "#EFF6FF", borderRadius: 12, border: `3px solid ${C.blue}` }}>
                A = ⎡ <span style={{ color: C.blue }}>a</span> &nbsp; <span style={{ color: C.rose }}>b</span> ⎤<br />
                &nbsp;&nbsp;&nbsp; ⎣ <span style={{ color: C.rose }}>c</span> &nbsp; <span style={{ color: C.blue }}>d</span> ⎦
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.6 }}>
                1. Multiply main diagonal: <b style={{ color: C.blue }}>a × d</b><br />
                2. Multiply off diagonal: <b style={{ color: C.rose }}>b × c</b><br />
                3. Subtract: <b style={{ color: C.dark }}>ad − bc</b>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Right: Step-by-Step Numerical Example */}
        <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={480} ring={C.green} pad={32}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: C.green }}>NUMERICAL EXAMPLE</div>
              <Pill text="det(A) = 10" size={22} solid color={C.green} />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 24 }}>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, padding: "16px 24px", background: "#F0FDF4", borderRadius: 12, border: `3px solid ${C.green}` }}>
                A = ⎡ 4 &nbsp; 7 ⎤<br />
                &nbsp;&nbsp;&nbsp; ⎣ 2 &nbsp; 6 ⎦
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>
                Here: <b style={{ color: C.blue }}>a=4, b=7, c=2, d=6</b>
              </div>
            </div>

            {/* Calculations breakdown */}
            <div style={{ marginTop: 24, padding: "18px 24px", background: "#F8FAFC", borderRadius: 14 }}>
              <Reveal at={L[5]} dir="left" style={{ position: "relative" as const }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.dark }}>
                  det(A) = (4 × 6) − (7 × 2)
                </div>
              </Reveal>
              <Reveal at={L[6]} dir="left" style={{ position: "relative" as const, marginTop: 12 }}>
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.green }}>
                  det(A) = 24 − 14 = <span style={{ textDecoration: "underline" }}>10</span>
                </div>
              </Reveal>
            </div>

            {/* Invertibility condition */}
            <Reveal at={L[9]} dir="up" style={{ marginTop: 20 }}>
              <div style={{ padding: "14px 20px", background: "#EFF6FF", borderRadius: 12, borderLeft: `6px solid ${C.blue}`, fontSize: 20, fontWeight: 800, color: C.blue }}>
                det(A) = 10 ≠ 0 ➔ Matrix Inverse Exists! (Non-Singular)
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[10]} dir="scale" style={{ left: 360, top: 780 }}>
        <Pill text="If det(A) = 0 ➔ No Inverse! | If det(A) ≠ 0 ➔ Inverse Exists! 💡" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
      <Sfx name="pop" at={L[10]} />
    </>
  );
};

/* =========================================================================
   SCENE 4: Determinant of a 3x3 Matrix (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("04", "Determinant of a 3x3 Matrix", "3x3 మాట్రిక్స్ డిటర్మినెంట్ లెక్కింపు", C.purple)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Expansion Along the First Row (Laplace Expansion) 📐" size={32} color={C.purple} />
      </Reveal>

      {/* Formula Card */}
      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 260 }}>
        <Card w={1700} pad={24} ring={C.purple}>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.sub }}>3 × 3 EXPANSION FORMULA</div>
          <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.dark, marginTop: 12, textAlign: "center" }}>
            det(A) = <span style={{ color: C.blue }}>a</span>·(ei − fh) − <span style={{ color: C.rose }}>b</span>·(di − fg) + <span style={{ color: C.green }}>c</span>·(dh − eg)
          </div>
        </Card>
      </Reveal>

      {/* Step by step calculation cards */}
      <div style={{ position: "absolute", left: 110, top: 380, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: 3x3 Matrix Visualization */}
        <Reveal at={L[3]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={560} h={350} ring={C.blue} pad={26}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.blue }}>3 × 3 GIVEN MATRIX</div>
            <div style={{ marginTop: 24, padding: "20px", background: "#EFF6FF", borderRadius: 16, fontFamily: MONO, fontSize: 32, fontWeight: 900, textAlign: "center", lineHeight: 1.8, color: C.dark }}>
              ⎡ <span style={{ color: C.blue }}>1</span> &nbsp; <span style={{ color: C.rose }}>2</span> &nbsp; <span style={{ color: C.green }}>3</span> ⎤<br />
              ⎢ 0 &nbsp; -4 &nbsp; -6 ⎥<br />
              ⎣ -1 &nbsp; 0 &nbsp; 1 ⎦
            </div>
          </Card>
        </Reveal>

        {/* Right: Sub-matrices & Result */}
        <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={1100} h={350} ring={C.green} pad={28}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>STEP-BY-STEP ARITHMETIC</div>

            <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
              <Reveal at={L[5]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "16px 20px", background: "#F1F5F9", borderRadius: 12, borderTop: `4px solid ${C.blue}` }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.blue }}>Term 1 (a = 1)</div>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.dark, marginTop: 8 }}>1 × (-24) = -24</div>
                </div>
              </Reveal>

              <Reveal at={L[5]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "16px 20px", background: "#F1F5F9", borderRadius: 12, borderTop: `4px solid ${C.rose}` }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.rose }}>Term 2 (b = 2)</div>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.dark, marginTop: 8 }}>-2 × (-20) = +40</div>
                </div>
              </Reveal>

              <Reveal at={L[5]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "16px 20px", background: "#F1F5F9", borderRadius: 12, borderTop: `4px solid ${C.green}` }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.green }}>Term 3 (c = 3)</div>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.dark, marginTop: 8 }}>3 × (-5) = -15</div>
                </div>
              </Reveal>
            </div>

            {/* Sum */}
            <Reveal at={L[6]} dir="scale" style={{ marginTop: 24 }}>
              <div style={{ padding: "14px 24px", background: "#F0FDF4", borderRadius: 14, border: `2px solid ${C.green}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.dark }}>
                  Total = -24 + 40 - 15 = <span style={{ color: C.green, fontSize: 34 }}>1</span>
                </div>
                <Pill text="det(A) = 1" size={22} solid color={C.green} />
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[7]} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="In Python NumPy, np.linalg.det(A) calculates this instantly in 1 line! ⚡" size={30} solid color={C.purple} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 5: What is a Matrix Inverse? (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("05", "What is a Matrix Inverse?", "Matrix Inverse మరియు లక్షణాలు", C.green)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Inverse of A (written A⁻¹) reverses the matrix transformation 🔄" size={32} color={C.green} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Definition & Fundamental Law */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.green} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.sub }}>FUNDAMENTAL DEFINITION</div>

            <div style={{ margin: "24px 0", padding: "20px", background: "#F0FDF4", borderRadius: 14, border: `3px solid ${C.green}` }}>
              <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.dark, textAlign: "center" }}>
                A · <span style={{ color: C.green }}>A⁻¹</span> = <span style={{ color: C.blue }}>I</span> &nbsp;(Identity Matrix)
              </div>
            </div>

            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.6, marginTop: 16 }}>
              Just like 5 × ⅕ = 1 in standard arithmetic:<br />
              Multiplying a square matrix by its inverse results in the <b>Identity Matrix I</b>!
            </div>

            <div style={{ marginTop: 24, display: "flex", gap: 16 }}>
              <div style={{ flex: 1, padding: "14px", background: "#F8FAFC", borderRadius: 10, borderLeft: `5px solid ${C.green}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.green }}>Non-Singular Matrix</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>det(A) ≠ 0 ➔ Inverse Exists ✅</div>
              </div>
              <div style={{ flex: 1, padding: "14px", background: "#F8FAFC", borderRadius: 10, borderLeft: `5px solid ${C.rose}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.rose }}>Singular Matrix</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>det(A) = 0 ➔ No Inverse ❌</div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Right: 2x2 Inverse Formula & Calculation */}
        <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.blue} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>2 × 2 INVERSE FORMULA</div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#EFF6FF", borderRadius: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.dark, textAlign: "center" }}>
                A⁻¹ = <span style={{ color: C.blue }}>¹⁄(ad − bc)</span> ⎡ &nbsp;d &nbsp; -b ⎤<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ⎣ -c &nbsp;&nbsp; a ⎦
              </div>
            </div>

            <Reveal at={L[6]} dir="up" style={{ marginTop: 14 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub }}>
                For Matrix A = [[4, 7], [2, 6]] with det(A) = 10:
              </div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.dark, marginTop: 10, padding: "12px 18px", background: "#F1F5F9", borderRadius: 10 }}>
                A⁻¹ = ¹⁄₁₀ ⎡ 6 &nbsp; -7 ⎤ = <b style={{ color: C.blue }}>⎡ 0.6 &nbsp; -0.7 ⎤</b><br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ⎣ -2 &nbsp;&nbsp; 4 ⎦ &nbsp;&nbsp; <b style={{ color: C.blue }}>⎣ -0.2 &nbsp;&nbsp; 0.4 ⎦</b>
              </div>
            </Reveal>

            <Reveal at={L[8]} dir="scale" style={{ marginTop: 16 }}>
              <div style={{ padding: "12px 18px", background: "#FEF2F2", borderRadius: 10, border: `2px solid ${C.rose}`, fontSize: 19, fontWeight: 800, color: C.rose }}>
                ⚠️ Warning: If det(A) = 0, division by 0 is undefined! Hence Singular.
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[9]} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="Non-Singular matrices (det ≠ 0) are essential for solving linear equations! 💡" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 6: What are Eigenvalues and Eigenvectors? (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  return (
    <>
      {H("06", "Eigenvalues & Eigenvectors", "ఐగెన్ వాల్యూస్ మరియు ఐగెన్ వెక్టర్స్", C.purple)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Eigen = 'Own' or 'Characteristic' (German) — Direction-Preserving Vectors ⭐" size={32} color={C.purple} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Mathematical Definition & Equation */}
        <Reveal at={L[3]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={470} ring={C.purple} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.purple }}>THE EIGEN EQUATION</div>

            <div style={{ margin: "24px 0", padding: "24px", background: "#FAF5FF", borderRadius: 16, border: `3px solid ${C.purple}` }}>
              <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.dark, textAlign: "center" }}>
                <span style={{ color: C.blue }}>A</span> · <span style={{ color: C.green }}>v</span> = <span style={{ color: C.rose }}>λ</span> · <span style={{ color: C.green }}>v</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Pill text="A" size={20} solid color={C.blue} />
                <span style={{ fontSize: 21, fontWeight: 700, color: C.dark }}>Square Transformation Matrix</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Pill text="v" size={20} solid color={C.green} />
                <span style={{ fontSize: 21, fontWeight: 700, color: C.dark }}>Eigenvector (Direction remains unchanged!)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Pill text="λ" size={20} solid color={C.rose} />
                <span style={{ fontSize: 21, fontWeight: 700, color: C.dark }}>Eigenvalue (Scaling multiplier factor: stretch/shrink)</span>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Right: Visual 2D Geometric Intuition */}
        <Reveal at={L[6]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={840} h={470} ring={C.blue} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>GEOMETRIC TRANSFORMATION INTUITION</div>

            {/* Visual Vector Transformation Stage */}
            <div style={{ margin: "20px 0", height: 250, background: "#0F2A5C", borderRadius: 16, position: "relative", overflow: "hidden" }}>
              {/* Axes */}
              <div style={{ position: "absolute", left: 0, right: 0, top: 125, height: 2, background: "#335C9E" }} />
              <div style={{ position: "absolute", top: 0, bottom: 0, left: 160, width: 2, background: "#335C9E" }} />

              {/* Dotted Direction line */}
              <div style={{ position: "absolute", left: 160, top: 125, width: 550, height: 2, background: "#64748B", transformOrigin: "0 0", transform: "rotate(-25deg)", borderTop: "2px dashed #94A3B8" }} />

              {/* Original Vector v */}
              <div style={{ position: "absolute", left: 160, top: 125, width: 220, height: 6, background: C.green, borderRadius: 3, transformOrigin: "0 50%", transform: "rotate(-25deg)" }}>
                <div style={{ position: "absolute", right: -4, top: -7, fontSize: 20 }}>➔</div>
              </div>
              <div style={{ position: "absolute", left: 360, top: 40, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.green }}>Vector v</div>

              {/* Scaled Vector Av = λv */}
              <div style={{ position: "absolute", left: 160, top: 125, width: 440, height: 6, background: C.rose, borderRadius: 3, transformOrigin: "0 50%", transform: "rotate(-25deg)", opacity: 0.85 }}>
                <div style={{ position: "absolute", right: -4, top: -7, fontSize: 20 }}>➔</div>
              </div>
              <div style={{ position: "absolute", left: 540, top: -10, fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.rose }}>A·v = λ·v (Scaled!)</div>
            </div>

            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, textAlign: "center" }}>
              The vector does <b>NOT rotate</b>. It stays strictly along its eigen-axis!
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[7]} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="In AI, Eigenvectors identify the primary axes of data variation! 🧠" size={30} solid color={C.purple} />
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 7: How Do We Calculate Eigenvalues? (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("07", "How Do We Calculate Eigenvalues?", "Eigenvalues గణిత సూత్రం", C.rose)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="The Characteristic Equation: det(A − λI) = 0 📐" size={32} color={C.rose} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Derivation Steps */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={470} ring={C.rose} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.rose }}>ALGEBRAIC DERIVATION</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
              <div style={{ padding: "14px 20px", background: "#FFF1F2", borderRadius: 12 }}>
                <div style={{ fontSize: 18, color: C.sub }}>Step 1: Start from core definition</div>
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.dark, marginTop: 4 }}>A · v = λ · v</div>
              </div>

              <div style={{ padding: "14px 20px", background: "#FFF1F2", borderRadius: 12 }}>
                <div style={{ fontSize: 18, color: C.sub }}>Step 2: Move everything to one side using Identity (I)</div>
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.dark, marginTop: 4 }}>(A − λI) · v = 0</div>
              </div>

              <div style={{ padding: "18px 20px", background: "#FFE4E6", borderRadius: 14, border: `2px solid ${C.rose}` }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: C.rose }}>Step 3: Characteristic Equation (for non-zero v)</div>
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.rose, marginTop: 6, textAlign: "center" }}>
                  det(A − λI) = 0
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Right: Worked Diagonal Example */}
        <Reveal at={L[3]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={840} h={470} ring={C.blue} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>WORKED EXAMPLE (DIAGONAL MATRIX)</div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#EFF6FF", borderRadius: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.dark }}>
                A = ⎡ 2 &nbsp; 0 ⎤ &nbsp;➔ (A − λI) = ⎡ 2−λ &nbsp;&nbsp; 0 &nbsp;&nbsp; ⎤<br />
                &nbsp;&nbsp;&nbsp; ⎣ 0 &nbsp; 3 ⎦ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ⎣ &nbsp;0 &nbsp;&nbsp;&nbsp; 3−λ ⎦
              </div>
            </div>

            <Reveal at={L[4]} dir="left" style={{ marginTop: 16 }}>
              <div style={{ padding: "16px 20px", background: "#F8FAFC", borderRadius: 12 }}>
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.dark }}>
                  det(A − λI) = (2 − λ)(3 − λ) = 0
                </div>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.green, marginTop: 10 }}>
                  ➔ λ₁ = 2 &nbsp;&nbsp; and &nbsp;&nbsp; λ₂ = 3
                </div>
              </div>
            </Reveal>

            <Reveal at={L[5]} dir="scale" style={{ marginTop: 20 }}>
              <div style={{ padding: "14px 20px", background: "#F0FDF4", borderRadius: 12, borderLeft: `6px solid ${C.green}`, fontSize: 20, fontWeight: 800, color: C.green }}>
                For larger matrices, solving by hand is tedious. Python & NumPy solve it in milliseconds! ⚡
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[5]} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="Now let's switch to VS Code and execute these concepts with NumPy! 💻" size={30} solid color={C.rose} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 8: Installing NumPy / Verification (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const code = [
    "import numpy as np",
    "",
    "print('NumPy environment ready!')",
    "print(f'NumPy Version: {np.__version__}')",
  ];
  return (
    <>
      {H("08", "Installing NumPy / Verification", "NumPy ప్యాకేజ్ వెరిఫికేషన్", C.cyan)}

      <Stage
        at={L[1]}
        file="matrix_test.py"
        code={code}
        typeFrom={L[1] + 10}
        typeTo={L[2] - 10}
        term={[
          {
            at: L[2],
            lines: [
              T("python matrix_test.py", L[2]),
              { t: "NumPy environment ready!", at: L[2] + 18, kind: "ok" },
              { t: "NumPy Version: 2.2.0", at: L[2] + 32, kind: "out" },
            ],
          },
        ]}
      />

      <Reveal at={L[3]} dir="scale" style={{ left: 400, top: 810 }}>
        <Pill text="Environment ready! Let's build matrix operations and determinants. 🚀" size={32} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[2] + 25} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Practical Coding: Matrix Types and Determinants (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const code = [
    "import numpy as np",
    "",
    "# 1. Define a 2x2 Square Matrix",
    "A = np.array([[4, 7], [2, 6]])",
    "",
    "# 2. Calculate Determinant",
    "det = np.linalg.det(A)",
    "print('Raw Determinant:  ', det)",
    "print('Clean Determinant:', round(float(det), 2))",
    "",
    "# 3. Special Matrices: Identity and Zero",
    "I = np.eye(3)",
    "Z = np.zeros((2, 2))",
    "print('Identity 3x3:\\n', I)",
    "print('Zero 2x2:\\n', Z)",
  ];
  return (
    <>
      {H("09", "Matrix Types & Determinants in NumPy", "డిటర్మినెంట్స్ కోడింగ్ ఇంప్లిమెంటేషన్", C.blue)}

      <Stage
        at={L[1]}
        file="matrix_determinant.py"
        code={code}
        typeFrom={L[1] + 10}
        typeTo={L[3] - 10}
        hl={[
          { line: 6, from: L[3], to: L[5], color: C.blue },
          { line: 8, from: L[5], to: L[6], color: C.green },
          { line: 11, from: L[6], to: dur - 10, color: C.purple },
        ]}
        term={[
          {
            at: L[4],
            lines: [
              T("python matrix_determinant.py", L[4]),
              { t: "Raw Determinant:   10.000000000000002", at: L[4] + 15, kind: "out" },
              { t: "Clean Determinant: 10.0", at: L[5] + 5, kind: "ok" },
              { t: "Identity 3x3:\n[[1. 0. 0.]\n [0. 1. 0.]\n [0. 0. 1.]]", at: L[6] + 10, kind: "dim" },
              { t: "Zero 2x2:\n[[0. 0.]\n [0. 0.]]", at: L[6] + 20, kind: "dim" },
            ],
          },
        ]}
      />

      <Reveal at={L[5]} out={L[6] - 4} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Floating-point precision: Use round(float(det), 2) for clean 10.0! 💡" size={30} solid color={C.blue} />
      </Reveal>

      <Reveal at={L[7]} dir="scale" style={{ left: 420, top: 810 }}>
        <Pill text="np.eye() and np.zeros() generate standard matrices in one call! ⚡" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Practical Coding: Matrix Inverse (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const code = [
    "import numpy as np",
    "",
    "A = np.array([[4, 7], [2, 6]])",
    "det = np.linalg.det(A)",
    "",
    "# Check if Non-Singular before inverting",
    "if not np.isclose(det, 0):",
    "    inv = np.linalg.inv(A)",
    "    print('Matrix Inverse A^-1:\\n', np.round(inv, 2))",
    "",
    "    # Verification: A @ A^-1 must equal Identity Matrix I",
    "    identity_test = A @ inv",
    "    print('Verification (A @ inv):\\n', np.round(identity_test, 2))",
  ];
  return (
    <>
      {H("10", "Matrix Inverse in NumPy", "మాట్రిక్స్ ఇన్వర్స్ కోడింగ్", C.green)}

      <Stage
        at={L[1]}
        file="matrix_inverse.py"
        code={code}
        typeFrom={L[1] + 10}
        typeTo={L[3] - 10}
        hl={[
          { line: 6, from: L[2], to: L[3], color: C.amber },
          { line: 7, from: L[3], to: L[5], color: C.green },
          { line: 11, from: L[5], to: dur - 10, color: C.blue },
        ]}
        term={[
          {
            at: L[3],
            lines: [
              T("python matrix_inverse.py", L[3]),
              { t: "Matrix Inverse A^-1:\n[[ 0.6 -0.7]\n [-0.2  0.4]]", at: L[4] + 5, kind: "ok" },
              { t: "Verification (A @ inv):\n[[1. 0.]\n [0. 1.]]", at: L[5] + 15, kind: "out" },
            ],
          },
        ]}
      />

      <Reveal at={L[4]} out={L[5] - 4} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="np.linalg.inv(A) gives [[0.6, -0.7], [-0.2, 0.4]] exactly! ✅" size={30} solid color={C.green} />
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 380, top: 810 }}>
        <Pill text="A @ inv = [[1, 0], [0, 1]] ➔ Proven: A · A⁻¹ = I Identity! 🎉" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Practical Coding: Eigenvalues and Eigenvectors (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  const code = [
    "import numpy as np",
    "",
    "A = np.array([[2, 0], [0, 3]])",
    "",
    "# np.linalg.eig returns eigenvalues and normalized eigenvectors",
    "values, vectors = np.linalg.eig(A)",
    "",
    "print('Eigenvalues (lambda):')",
    "print(values)",
    "",
    "print('Eigenvectors (column vectors):')",
    "print(vectors)",
  ];
  return (
    <>
      {H("11", "Eigenvalues & Eigenvectors in NumPy", "ఐగెన్ వాల్యూస్ కోడింగ్ ఇంప్లిమెంటేషన్", C.purple)}

      <Stage
        at={L[1]}
        file="eigenvalues.py"
        code={code}
        typeFrom={L[1] + 10}
        typeTo={L[3] - 10}
        hl={[
          { line: 5, from: L[2], to: L[4], color: C.purple },
          { line: 8, from: L[4], to: L[5], color: C.green },
          { line: 11, from: L[5], to: dur - 10, color: C.blue },
        ]}
        term={[
          {
            at: L[3],
            lines: [
              T("python eigenvalues.py", L[3]),
              { t: "Eigenvalues (lambda):\n[2. 3.]", at: L[4] + 10, kind: "ok" },
              { t: "Eigenvectors (column vectors):\n[[1. 0.]\n [0. 1.]]", at: L[5] + 10, kind: "out" },
            ],
          },
        ]}
      />

      <Reveal at={L[4]} out={L[5] - 4} dir="scale" style={{ left: 400, top: 810 }}>
        <Pill text="Eigenvalues: [2.0, 3.0] matches our paper calculation exactly! 🎯" size={30} solid color={C.green} />
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Eigenvectors returned as columns: Pure vector directions along axes! ⚡" size={30} solid color={C.purple} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 12: How are These Concepts Useful in AI? (12)
   ========================================================================= */
export const C12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  return (
    <>
      {H("12", "Applications in Artificial Intelligence", "AI లో లీనియర్ ఆల్జీబ్రా వినియోగం", C.blue)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Linear Algebra is the mathematical engine behind modern AI algorithms 🤖" size={32} color={C.blue} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* App 1: Matrix Types */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={530} h={470} ring={C.blue} pad={28}>
            <div style={{ fontSize: 48 }}>🧱</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue, margin: "14px 0" }}>1. Matrix Types</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.6 }}>
              Deep Neural Networks structure inputs, internal layers, and convolution filters as specific matrices.
            </div>
            <div style={{ marginTop: 24, padding: "14px", background: "#EFF6FF", borderRadius: 12, fontSize: 18, fontWeight: 800, color: C.blue }}>
              • Weight matrices<br />
              • Diagonal attention masks<br />
              • Identity residual connections (ResNet)
            </div>
          </Card>
        </Reveal>

        {/* App 2: Determinants & Inverse */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={530} h={470} ring={C.cyan} pad={28}>
            <div style={{ fontSize: 48 }}>⚖️</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan, margin: "14px 0" }}>2. Inverses & Systems</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.6 }}>
              Used in analytical solutions for Linear Regression (Normal Equation) and robotics kinematics.
            </div>
            <div style={{ marginTop: 24, padding: "14px", background: "#ECFEFF", borderRadius: 12, fontSize: 18, fontWeight: 800, color: C.cyan }}>
              • Normal Eq: θ = (XᵀX)⁻¹ Xᵀy<br />
              • Multi-variable optimization<br />
              • Kalman filters in robotics
            </div>
          </Card>
        </Reveal>

        {/* App 3: Eigenvalues & PCA */}
        <Reveal at={L[3]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={550} h={470} ring={C.purple} pad={28}>
            <div style={{ fontSize: 48 }}>💡</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.purple, margin: "14px 0" }}>3. PCA & Eigenvalues ⭐</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.6 }}>
              Principal Component Analysis (PCA) uses eigenvectors of the Covariance Matrix for Dimensionality Reduction!
            </div>
            <div style={{ marginTop: 24, padding: "14px", background: "#FAF5FF", borderRadius: 12, fontSize: 18, fontWeight: 800, color: C.purple }}>
              • Compress 1000s of features to top 10<br />
              • Retains 95%+ of dataset variance<br />
              • Eliminates collinear noise
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[5]} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="Eigenvectors uncover the hidden patterns and dominant directions in big data! 🌟" size={30} solid color={C.purple} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[3]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 13: Summary, Homework & Next Video (13)
   ========================================================================= */
export const C13: React.FC<P> = ({ dur }) => {
  const L = Ls(12, dur);
  return (
    <>
      {H("13", "Summary, Homework & Next Video", "సమ్మరీ మరియు హోంవర్క్ టాస్క్స్", C.green)}

      {/* Video Recap Milestone Chips */}
      <Reveal at={L[0]} out={L[3] - 4} dir="down" style={{ left: 110, top: 190 }}>
        <Pill text="Video 14 Milestones Achieved 🏆" size={32} solid color={C.green} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", flexWrap: "wrap", gap: 16, width: 1700 }}>
        {[
          "8 Matrix Types",
          "2x2 Determinant (ad - bc)",
          "3x3 Laplace Expansion",
          "Singular vs Non-Singular",
          "Matrix Inverse (A · A⁻¹ = I)",
          "Eigenvalues & Eigenvectors",
          "Characteristic Eq det(A - λI) = 0",
          "NumPy: np.linalg.det()",
          "NumPy: np.linalg.inv()",
          "NumPy: np.linalg.eig()",
        ].map((item, idx) => (
          <Reveal key={item} at={L[1] + idx * 4} out={L[3] - 4} dir="scale" style={{ position: "relative" as const }}>
            <div style={{ padding: "14px 22px", background: "#FFFFFF", borderRadius: 14, border: `2px solid ${C.blue}`, fontSize: 20, fontWeight: 800, color: C.dark, boxShadow: "0 4px 12px rgba(20,70,160,0.08)" }}>
              ✅ {item}
            </div>
          </Reveal>
        ))}
      </div>

      {/* 5 Homework Tasks */}
      <Reveal at={L[3]} out={L[10] - 4} dir="up" style={{ left: 110, top: 200 }}>
        <div style={{ width: 1700 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <Pill text="5 Practical Homework Tasks 📝 (Practice in VS Code)" size={30} color={C.blue} />
            <div style={{ fontSize: 20, fontWeight: 800, color: C.sub }}>Do not skip these tasks!</div>
          </div>

          <div style={{ display: "flex", gap: 18 }}>
            {[
              { num: "01", t: "Identify Matrix Types", d: "Classify 3 given matrices as Identity, Diagonal, or Rectangular." },
              { num: "02", t: "Calculate Determinant", d: "For A = [[5, 3], [2, 4]], calculate det by hand and verify with NumPy." },
              { num: "03", t: "Find Matrix Inverse", d: "Compute the inverse of Matrix [[2, 1], [1, 1]] using formula." },
              { num: "04", t: "3x3 Det & Inverse", d: "Create a 3x3 matrix in NumPy; print its determinant and inverse." },
              { num: "05", t: "Eigenvalues & Vectors", d: "For Matrix [[4, 0], [0, 6]], compute eigenvalues and eigenvectors." },
            ].map((hw) => (
              <Card key={hw.num} w={325} h={360} ring={C.blue} pad={20}>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>TASK {hw.num}</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.dark, margin: "14px 0" }}>{hw.t}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{hw.d}</div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Video 15 Teaser */}
      <Reveal at={L[10]} dir="scale" style={{ left: 110, top: 210 }}>
        <Card w={1700} h={480} ring={C.purple} pad={36}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text="UP NEXT · VIDEO 15 🚀" size={28} solid color={C.purple} />
            <Pill text="Mathematical Foundations" size={24} color={C.purple} />
          </div>

          <div style={{ fontSize: 44, fontWeight: 900, color: C.dark, margin: "28px 0 16px" }}>
            Calculus for AI: Functions, Limits, Derivatives & Gradients!
          </div>

          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, lineHeight: 1.6, maxWidth: 1400 }}>
            Discover how Neural Networks actually learn! We will break down <b>Derivatives, Partial Derivatives, Gradients</b>, and the foundation of all AI training: <b>Gradient Descent</b>!
          </div>

          <div style={{ display: "flex", gap: 20, marginTop: 32 }}>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              📈 Functions & Limits
            </div>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              ⚡ Rates of Change & Derivatives
            </div>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              🤖 Gradient Descent Optimization
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[11]} dir="scale" style={{ left: 420, top: 760 }}>
        <Pill text="Keep practicing, keep learning, and I will see you in Video 15! 🎓" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[3]} vol={0.4} />
      <Sfx name="chime" at={L[10]} vol={0.5} />
    </>
  );
};
