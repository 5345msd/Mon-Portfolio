import { useState, useEffect, useRef, useCallback } from "react";

/* ══════════ DATA ══════════ */
const PROJECTS = [
  {
    id: 1, tag: "EQUITY RESEARCH", title: "French Mid-Cap Hidden Champions", sub: "Screening & Valorisation — Euronext Paris", year: "2025",
    desc: "Modèle de screening fondamental couvrant ~200 mid-caps françaises. Identification de 7 valeurs sous-évaluées avec thèses d'investissement documentées et catalyseurs.",
    stats: [{ v: "~200", l: "titres" }, { v: "7", l: "BUY" }, { v: "DCF", l: "& comps" }],
    details: [
      "Filtrage multicritères : EV/EBITDA < 8x, P/E < 15x, FCF Yield > 5%",
      "Valorisation DCF : WACC, terminal value, tables de sensibilité",
      "Comparables sectoriels : EV/EBITDA, EV/Sales, P/E — décotes identifiées",
      "Thèses d'investissement avec catalyseurs et risques clés",
    ],
    tools: ["Excel", "Bloomberg", "DCF", "Comparables"],
  },
  {
    id: 2, tag: "CORPORATE FINANCE", title: "Valorisation d'Entreprise Cotée", sub: "Analyse Financière Complète — INSEEC", year: "2024–25",
    desc: "Diagnostic financier complet et double valorisation (DCF + multiples) d'une société cotée avec retraitement des non-récurrents et equity bridge.",
    stats: [{ v: "3", l: "états fin." }, { v: "2", l: "approches" }, { v: "1", l: "reco" }],
    details: [
      "Analyse P&L, bilan, tableau de flux — retraitement non-récurrents",
      "SIG, ratios liquidité, solvabilité, rotation BFR",
      "DCF + sensibilité (WACC ± 0.5%, croissance ± 1%)",
      "Trading multiples EV/EBITDA, EV/Sales, P/E — equity bridge",
    ],
    tools: ["Excel", "P&L", "Bilan", "Cash Flow", "WACC"],
  },
  {
    id: 3, tag: "FP&A", title: "Pilotage Financier Entrepreneurial", sub: "Modélisation P&L, Reporting & Trésorerie", year: "2023–Now",
    desc: "Dispositif complet de pilotage financier d'une agence digitale internationale : P&L, dashboards, trésorerie, rentabilité par client.",
    stats: [{ v: "+30%", l: "CA réc." }, { v: "Mensuel", l: "reporting" }, { v: "Intl.", l: "FR–Afrique" }],
    details: [
      "Modèles P&L par projet : revenus, COGS, OPEX, marges",
      "Dashboards mensuels : CA, marge brute, BFR, trésorerie",
      "Écarts réalisé/prévisionnel et re-forecasting",
      "Rentabilité par client : marges contributives, point mort, ROI",
    ],
    tools: ["Excel", "P&L", "KPIs", "Trésorerie", "Budget"],
  },
];

const EXP = [
  { t: "Fondateur & Responsable Financier", c: "Agence Digitale & E-commerce", l: "Paris", p: "2023 – Présent",
    b: ["Modélisation P&L et business plans par projet — revenus, COGS, OPEX, marges", "Tableaux de bord financiers (CA, marges, trésorerie) pour pilotage client", "Structuration pricing et positionnement concurrentiel — +30% CA récurrent", "Gestion end-to-end du cycle client, contexte international France–Afrique"] },
  { t: "Assistant Opérations & Données", c: "Soft-Solutions", l: "Dakar, Sénégal", p: "Juin – Sept. 2023",
    b: ["Contrôle qualité des données opérationnelles — partenaire secteur public", "Environnement process-driven, délais stricts, conformité des livrables"] },
];

const EDU = [
  { s: "INSEEC Grande École", p: "Programme Grande École — Finance (B2)", d: "2024 – Présent" },
  { s: "EFREI Paris", p: "Cycle préparatoire scientifique (achevé)", d: "2022 – 2024" },
];

const CERTS = [
  { n: "Bloomberg Market Concepts", o: "Bloomberg" },
  { n: "Corporate Finance", o: "Wharton — UPenn" },
];

const SKILLS = [
  { k: "Modélisation", v: "Excel avancé (DCF, LBO, P&L, sensibilité), PowerPoint pitchbooks, Bloomberg Terminal" },
  { k: "Corporate Finance", v: "Valorisation (DCF, WACC, comparables, précédents), screening equity, due diligence" },
  { k: "FP&A & Gestion", v: "Contrôle budgétaire, reporting, analyse de portefeuille, trésorerie, prévisions" },
  { k: "Langues", v: "Français (natif) · Anglais (C1) · Wolof (natif)" },
];

/* ══════════ HOOKS ══════════ */
function useReveal(th = 0.08) {
  const r = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = r.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: th });
    o.observe(el);
    return () => o.disconnect();
  }, [th]);
  return [r, v];
}

function Reveal({ children, delay = 0, y = 50 }) {
  const [r, v] = useReveal();
  return (
    <div ref={r} style={{
      opacity: v ? 1 : 0,
      transform: v ? "translate3d(0,0,0)" : `translate3d(0,${y}px,0)`,
      transition: `opacity 0.9s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}s`,
      willChange: "opacity, transform",
    }}>{children}</div>
  );
}

/* ── 3D Tilt Card ── */
function TiltCard({ children, style: s = {}, intensity = 8 }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, shine: { x: 50, y: 50 } });

  const handleMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (y - 0.5) * intensity,
      y: (x - 0.5) * -intensity,
      shine: { x: x * 100, y: y * 100 },
    });
  }, [intensity]);

  const handleLeave = useCallback(() => {
    setTilt({ x: 0, y: 0, shine: { x: 50, y: 50 } });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
        position: "relative",
        ...s,
      }}
    >
      {/* Shine overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", borderRadius: "inherit",
        background: `radial-gradient(circle at ${tilt.shine.x}% ${tilt.shine.y}%, rgba(200,170,120,0.06) 0%, transparent 60%)`,
        transition: "background 0.15s ease-out",
      }} />
      {children}
    </div>
  );
}

/* ══════════ COMPONENTS ══════════ */
function Label({ children }) {
  return <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 5, color: "var(--gold-dim)", textTransform: "uppercase", marginBottom: 32 }}>{children}</div>;
}

function Card({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <TiltCard intensity={4} style={{ marginBottom: 24 }}>
      <div style={{
        background: open ? "rgba(200,170,120,0.04)" : "rgba(255,255,255,0.02)",
        border: `1px solid ${open ? "rgba(200,170,120,0.25)" : "rgba(255,255,255,0.06)"}`,
        transition: "all 0.5s cubic-bezier(.16,1,.3,1)", overflow: "hidden",
        backdropFilter: "blur(8px)",
      }}>
        <div onClick={() => setOpen(!open)} style={{ padding: "30px 34px", cursor: "pointer", userSelect: "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--gold)" }}>{p.tag}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-faint)" }}>{p.year}</span>
          </div>
          <h3 style={{ fontFamily: "var(--display)", fontSize: "clamp(20px,3vw,26px)", fontWeight: 400, color: "var(--text)", margin: "0 0 6px", letterSpacing: -0.3 }}>{p.title}</h3>
          <p style={{ fontFamily: "var(--body)", fontSize: 12, color: "var(--text-dim)", margin: "0 0 18px", fontStyle: "italic" }}>{p.sub}</p>
          <p style={{ fontFamily: "var(--body)", fontSize: 13.5, color: "var(--text-med)", lineHeight: 1.75, margin: 0 }}>{p.desc}</p>
          <div style={{ display: "flex", gap: 48, marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            {p.stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "var(--display)", fontSize: 28, fontWeight: 500, color: "var(--gold)", lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontFamily: "var(--body)", fontSize: 10, color: "var(--text-faint)", marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, textAlign: "right", fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 2, color: "var(--text-faint)" }}>
            {open ? "RÉDUIRE ▲" : "EXPLORER ▼"}
          </div>
        </div>
        <div style={{
          maxHeight: open ? 500 : 0, opacity: open ? 1 : 0,
          transition: "max-height 0.6s cubic-bezier(.16,1,.3,1), opacity 0.5s ease", overflow: "hidden",
        }}>
          <div style={{ padding: "0 34px 30px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ paddingTop: 22 }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--text-faint)", marginBottom: 16 }}>MÉTHODOLOGIE & LIVRABLES</div>
              {p.details.map((d, i) => (
                <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10, fontFamily: "var(--body)", fontSize: 12.5, color: "var(--text-med)", lineHeight: 1.65 }}>
                  <span style={{ color: "var(--gold)", flexShrink: 0, fontSize: 14 }}>→</span><span>{d}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
                {p.tools.map((t, i) => (
                  <span key={i} style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 1, padding: "5px 12px", border: "1px solid rgba(200,170,120,0.18)", color: "var(--gold)", transition: "all 0.3s" }}
                    onMouseEnter={e => { e.target.style.background = "rgba(200,170,120,0.1)"; e.target.style.transform = "translateY(-1px)"; }}
                    onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.transform = "translateY(0)"; }}
                  >{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

/* ── CV content for download ── */
const CV_TEXT = `MAMADOU SOULEYMANE DIOP
Paris, France | +33 7 44 91 62 15 | msdpro1111@gmail.com

FORMATION
INSEEC Grande École — Programme Grande École, Finance (B2) — 2024–Présent
EFREI Paris — Cycle préparatoire scientifique (achevé) — 2022–2024

EXPÉRIENCE
Fondateur & Responsable Financier — Agence Digitale & E-commerce — Paris — 2023–Présent
• Modélisation P&L et business plans par projet
• Tableaux de bord financiers pour pilotage par client
• +30% de CA récurrent sur 12 mois

Assistant Opérations & Données — Soft-Solutions — Dakar — Juin–Sept. 2023
• Contrôle qualité des données pour partenaire secteur public

CERTIFICATIONS
Bloomberg Market Concepts (BMC) — Bloomberg
Introduction to Corporate Finance — Wharton School (UPenn)

COMPÉTENCES
Modélisation : Excel avancé (DCF, LBO, P&L, sensibilité), PowerPoint, Bloomberg Terminal
Corporate Finance : Valorisation (DCF, WACC, comparables), screening equity, due diligence
Langues : Français (natif), Anglais (C1), Wolof (natif)`;

function downloadCV() {
  const blob = new Blob([CV_TEXT], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "CV_Mamadou_Souleymane_Diop.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ══════════ MAIN APP ══════════ */
export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = ["projects", "parcours", "skills", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection("");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const nav = [
    { l: "Projets", id: "projects" },
    { l: "Parcours", id: "parcours" },
    { l: "Compétences", id: "skills" },
    { l: "Contact", id: "contact" },
  ];

  return (
    <div style={{
      "--gold": "#c8aa78", "--gold-dim": "rgba(200,170,120,0.4)",
      "--text": "#ece6db", "--text-med": "rgba(236,230,219,0.55)", "--text-dim": "rgba(236,230,219,0.32)", "--text-faint": "rgba(236,230,219,0.16)",
      "--display": "'Cormorant Garamond',serif", "--body": "'Outfit',sans-serif", "--mono": "'IBM Plex Mono',monospace",
      minHeight: "100vh", color: "var(--text)", position: "relative",
      background: "radial-gradient(ellipse 120% 80% at 20% 10%, #1a1714 0%, #0f100e 40%, #0b0c0e 70%, #08090b 100%)",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Outfit:wght@200;300;400;500&family=IBM+Plex+Mono:wght@300;400&display=swap" rel="stylesheet" />

      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        ::selection{background:rgba(200,170,120,0.3);color:#ece6db}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(200,170,120,0.15);border-radius:4px}
        @keyframes grain{0%,100%{transform:translate(0)}10%{transform:translate(-5%,-10%)}30%{transform:translate(7%,-25%)}50%{transform:translate(-15%,10%)}70%{transform:translate(0,15%)}90%{transform:translate(-10%,10%)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes line-draw{from{stroke-dashoffset:2000}to{stroke-dashoffset:0}}
        @keyframes fade-up{from{opacity:0;transform:translateY(35px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse-glow{0%,100%{opacity:0.3}50%{opacity:0.8}}
        @keyframes orbit{from{transform:rotate(0deg) translateX(160px) rotate(0deg)}to{transform:rotate(360deg) translateX(160px) rotate(-360deg)}}
        .nl{position:relative;color:rgba(236,230,219,0.35);text-decoration:none;font-family:var(--body);font-size:11px;font-weight:300;letter-spacing:2px;text-transform:uppercase;transition:color 0.4s;cursor:pointer;background:none;border:none;padding:0}
        .nl:hover,.nl.active{color:var(--gold)}
        .nl::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1px;background:var(--gold);transition:width 0.4s cubic-bezier(.16,1,.3,1)}
        .nl:hover::after,.nl.active::after{width:100%}
        .ambient{position:fixed;width:500px;height:500px;border-radius:50%;filter:blur(120px);pointer-events:none;z-index:0}
      `}</style>

      {/* GRAIN */}
      <div style={{ position: "fixed", inset: 0, zIndex: 998, pointerEvents: "none", opacity: 0.02, mixBlendMode: "overlay",
        background: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')",
        animation: "grain 8s steps(10) infinite",
      }} />

      {/* AMBIENT LIGHTS */}
      <div className="ambient" style={{ top: "5%", left: "-10%", background: "rgba(200,170,120,0.03)" }} />
      <div className="ambient" style={{ top: "60%", right: "-15%", background: "rgba(160,140,110,0.02)" }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrollY > 80 ? "rgba(11,12,14,0.82)" : "transparent",
        backdropFilter: scrollY > 80 ? "blur(24px) saturate(1.3)" : "none",
        borderBottom: scrollY > 80 ? "1px solid rgba(200,170,120,0.06)" : "none",
        transition: "all 0.5s cubic-bezier(.16,1,.3,1)",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "18px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: 500, color: "var(--gold)", background: "none", border: "none", cursor: "pointer", letterSpacing: 2, fontStyle: "italic" }}>MSD</button>
          <div style={{ display: "flex", gap: 32 }}>
            {nav.map(n => (
              <button key={n.l} onClick={() => scrollTo(n.id)} className={`nl ${activeSection === n.id ? "active" : ""}`}>{n.l}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }} viewBox="0 0 1000 1000" preserveAspectRatio="none">
          {[0,1,2,3,4].map(i => (
            <path key={i}
              d={`M${-50+i*20} ${350+i*60} Q${250+i*30} ${150+i*40} ${500+i*10} ${400+i*50} T${1050-i*20} ${300+i*70}`}
              fill="none" stroke="#c8aa78" strokeWidth={1.2-i*0.2}
              strokeDasharray="2000" strokeDashoffset="2000"
              style={{ animation: `line-draw ${3+i*0.5}s cubic-bezier(.16,1,.3,1) ${i*0.3}s forwards` }}
            />
          ))}
          <circle cx="780" cy="220" r="140" fill="none" stroke="#c8aa78" strokeWidth="0.3" style={{ animation: "float 8s ease-in-out infinite" }} />
          <circle cx="180" cy="700" r="90" fill="none" stroke="#c8aa78" strokeWidth="0.25" style={{ animation: "float 10s ease-in-out 1s infinite" }} />
          {/* Orbiting dot */}
          <g style={{ transformOrigin: "500px 500px", animation: "orbit 30s linear infinite" }}>
            <circle cx="500" cy="500" r="3" fill="#c8aa78" opacity="0.2" />
          </g>
        </svg>

        <div style={{
          textAlign: "center", zIndex: 1, padding: "0 32px",
          transform: `translate3d(0,${scrollY * -0.12}px,0)`,
          opacity: loaded ? 1 : 0, transition: "opacity 1.2s ease",
        }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 8, color: "var(--gold-dim)", marginBottom: 32, animation: "fade-up 1s ease 0.2s both" }}>FINANCE PORTFOLIO</div>
          <h1 style={{ fontFamily: "var(--display)", fontSize: "clamp(40px,7vw,68px)", fontWeight: 300, color: "var(--text)", margin: "0 0 12px", lineHeight: 1.05, letterSpacing: -1.5, animation: "fade-up 1s ease 0.4s both" }}>
            Mamadou Souleymane<br /><span style={{ fontWeight: 500, fontStyle: "italic" }}>Diop</span>
          </h1>
          <p style={{ fontFamily: "var(--body)", fontSize: 14, fontWeight: 200, color: "var(--text-dim)", margin: "0 0 40px", lineHeight: 1.8, letterSpacing: 1, animation: "fade-up 1s ease 0.6s both" }}>
            Étudiant Finance (B2) — INSEEC Grande École<br />
            Corporate Finance · M&A · Asset Management · FP&A
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", animation: "fade-up 1s ease 0.8s both" }}>
            {CERTS.map((c, i) => (
              <TiltCard key={i} intensity={6}>
                <div style={{ padding: "12px 24px", border: "1px solid rgba(200,170,120,0.15)", background: "rgba(200,170,120,0.02)", backdropFilter: "blur(4px)" }}>
                  <div style={{ fontFamily: "var(--body)", fontSize: 12, fontWeight: 400, color: "var(--gold)" }}>{c.n}</div>
                  <div style={{ fontFamily: "var(--body)", fontSize: 10, color: "var(--text-faint)", marginTop: 3 }}>{c.o}</div>
                </div>
              </TiltCard>
            ))}
          </div>
          <div style={{ marginTop: 56, animation: "fade-up 1s ease 1s both" }}>
            <button onClick={() => scrollTo("projects")} style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 4, color: "var(--gold-dim)", background: "none", border: "none", cursor: "pointer", animation: "float 3s ease-in-out infinite" }}>
              DÉCOUVRIR ↓
            </button>
          </div>
        </div>
      </div>

      {/* PROJECTS */}
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "40px 32px 0" }} id="projects">
        <Reveal><Label>Projets Finance</Label></Reveal>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.12}><Card p={p} /></Reveal>
        ))}
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent 5%, rgba(200,170,120,0.12) 50%, transparent 95%)", margin: "80px auto", maxWidth: 840 }} />

      {/* PARCOURS */}
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "0 32px" }} id="parcours">
        <Reveal><Label>Parcours</Label></Reveal>

        <Reveal delay={0.1}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--text-faint)", marginBottom: 24 }}>EXPÉRIENCE PROFESSIONNELLE</div>
        </Reveal>
        {EXP.map((e, i) => (
          <Reveal key={i} delay={0.15 + i * 0.1}>
            <div style={{ marginBottom: 36, paddingLeft: 24, borderLeft: "1.5px solid rgba(200,170,120,0.12)", transition: "border-color 0.4s" }}
              onMouseEnter={ev => ev.currentTarget.style.borderColor = "rgba(200,170,120,0.4)"}
              onMouseLeave={ev => ev.currentTarget.style.borderColor = "rgba(200,170,120,0.12)"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <h4 style={{ fontFamily: "var(--display)", fontSize: 19, fontWeight: 400, color: "var(--text)", margin: 0 }}>{e.t}</h4>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-faint)" }}>{e.p}</span>
              </div>
              <p style={{ fontFamily: "var(--body)", fontSize: 12, color: "var(--gold)", margin: "3px 0 14px", fontStyle: "italic", fontWeight: 300 }}>{e.c} — {e.l}</p>
              {e.b.map((b, j) => (
                <div key={j} style={{ display: "flex", gap: 10, marginBottom: 7, fontFamily: "var(--body)", fontSize: 12.5, color: "var(--text-med)", lineHeight: 1.65, fontWeight: 300 }}>
                  <span style={{ color: "rgba(200,170,120,0.4)" }}>–</span><span>{b}</span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.3}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--text-faint)", margin: "48px 0 24px" }}>FORMATION</div>
        </Reveal>
        {EDU.map((e, i) => (
          <Reveal key={i} delay={0.35 + i * 0.08}>
            <div style={{ marginBottom: 22, paddingLeft: 24, borderLeft: "1.5px solid rgba(200,170,120,0.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <h4 style={{ fontFamily: "var(--display)", fontSize: 17, fontWeight: 400, color: "var(--text)", margin: 0 }}>{e.s}</h4>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-faint)" }}>{e.d}</span>
              </div>
              <p style={{ fontFamily: "var(--body)", fontSize: 12, color: "var(--text-dim)", margin: "3px 0 0", fontWeight: 300 }}>{e.p}</p>
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.4}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--text-faint)", margin: "48px 0 20px" }}>CERTIFICATIONS</div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {CERTS.map((c, i) => (
              <TiltCard key={i} intensity={5} style={{ flex: "1 1 220px" }}>
                <div style={{ padding: "16px 24px", border: "1px solid rgba(200,170,120,0.1)", background: "rgba(255,255,255,0.015)", backdropFilter: "blur(4px)" }}>
                  <div style={{ fontFamily: "var(--body)", fontSize: 13, fontWeight: 400, color: "var(--gold)" }}>{c.n}</div>
                  <div style={{ fontFamily: "var(--body)", fontSize: 11, color: "var(--text-dim)", marginTop: 4, fontWeight: 300 }}>{c.o}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent 5%, rgba(200,170,120,0.12) 50%, transparent 95%)", margin: "80px auto", maxWidth: 840 }} />

      {/* SKILLS */}
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "0 32px" }} id="skills">
        <Reveal><Label>Compétences</Label></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {SKILLS.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <TiltCard intensity={5}>
                <div style={{ padding: "22px 26px", background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.05)", backdropFilter: "blur(4px)", transition: "border-color 0.4s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(200,170,120,0.2)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"}
                >
                  <div style={{ fontFamily: "var(--body)", fontSize: 12, fontWeight: 500, color: "var(--gold)", marginBottom: 10, letterSpacing: 0.5 }}>{s.k}</div>
                  <div style={{ fontFamily: "var(--body)", fontSize: 12, color: "var(--text-med)", lineHeight: 1.7, fontWeight: 300 }}>{s.v}</div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent 5%, rgba(200,170,120,0.12) 50%, transparent 95%)", margin: "80px auto", maxWidth: 840 }} />

      {/* CONTACT */}
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "0 32px 100px" }} id="contact">
        <Reveal><Label>Contact</Label></Reveal>
        <Reveal delay={0.1}>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <h2 style={{ fontFamily: "var(--display)", fontSize: "clamp(24px,4vw,36px)", fontWeight: 300, color: "var(--text)", margin: "0 0 10px" }}>
              Disponible en <span style={{ fontStyle: "italic", color: "var(--gold)" }}>alternance</span>
            </h2>
            <p style={{ fontFamily: "var(--body)", fontSize: 13, color: "var(--text-dim)", fontWeight: 300, margin: "0 0 44px", lineHeight: 1.7 }}>
              À partir de septembre 2026 — Corporate Finance, M&A, Banque Privée, Asset Management, FP&A
            </p>
            <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
              {[
                { l: "EMAIL", v: "msdpro1111@gmail.com", href: "mailto:msdpro1111@gmail.com" },
                { l: "TÉLÉPHONE", v: "+33 7 44 91 62 15", href: "tel:+33744916215" },
                { l: "LIEU", v: "Paris, France" },
              ].map((c, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: 3, color: "var(--text-faint)", marginBottom: 6 }}>{c.l}</div>
                  {c.href ? (
                    <a href={c.href} style={{ fontFamily: "var(--body)", fontSize: 14, color: "var(--gold)", fontWeight: 300, textDecoration: "none", transition: "opacity 0.3s" }}
                      onMouseEnter={e => e.target.style.opacity = "0.7"} onMouseLeave={e => e.target.style.opacity = "1"}
                    >{c.v}</a>
                  ) : (
                    <div style={{ fontFamily: "var(--body)", fontSize: 14, color: "var(--gold)", fontWeight: 300 }}>{c.v}</div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={downloadCV} style={{
                fontFamily: "var(--body)", fontSize: 11, fontWeight: 400, letterSpacing: 2,
                padding: "14px 32px", background: "rgba(200,170,120,0.06)", cursor: "pointer",
                border: "1px solid rgba(200,170,120,0.35)", color: "var(--gold)", transition: "all 0.4s cubic-bezier(.16,1,.3,1)",
              }}
                onMouseEnter={e => { e.target.style.background = "rgba(200,170,120,0.14)"; e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(200,170,120,0.1)"; }}
                onMouseLeave={e => { e.target.style.background = "rgba(200,170,120,0.06)"; e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
              >TÉLÉCHARGER CV</button>
              <button onClick={() => window.location.href = "mailto:msdpro1111@gmail.com?subject=Candidature%20Alternance%20Finance%20—%20Mamadou%20Souleymane%20Diop"} style={{
                fontFamily: "var(--body)", fontSize: 11, fontWeight: 400, letterSpacing: 2,
                padding: "14px 32px", background: "transparent", cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-dim)", transition: "all 0.4s cubic-bezier(.16,1,.3,1)",
              }}
                onMouseEnter={e => { e.target.style.borderColor = "rgba(200,170,120,0.3)"; e.target.style.color = "#c8aa78"; e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.color = "rgba(236,230,219,0.32)"; e.target.style.transform = "translateY(0)"; }}
              >ME CONTACTER</button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.03)", padding: "20px 32px", display: "flex", justifyContent: "space-between", maxWidth: 840, margin: "0 auto", flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontFamily: "var(--body)", fontSize: 10, color: "var(--text-faint)", fontWeight: 300 }}>© 2026 Mamadou Souleymane Diop</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 8, letterSpacing: 3, color: "rgba(255,255,255,0.08)" }}>ALTERNANCE SEPT. 2026</span>
      </footer>
    </div>
  );
}
