"use client";

import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";
import MinimalHeader from "@/components/MinimalHeader";
import ScrollIndicator from "@/components/ScrollIndicator";
import SideNav from "@/components/SideNav";
import SectionReveal from "@/components/SectionReveal";
import CanvasLogo from "@/components/CanvasLogo";
import { useState, useEffect, useRef } from "react";

const WebGLBackground = dynamic(
  () => import("@/components/WebGLBackground"),
  { ssr: false }
);

// ─── DATA ───
const projects = [
  {
    title: "Gemfund",
    desc: "Web3 Crowdfunding App with AI Fraud Detection, integrating smart contracts on Ethereum Sepolia and Gemini API.",
    tags: ["Flutter", "Dart", "Gemini API", "Ethereum", "Web3"],
  },
  {
    title: "Siaprak",
    desc: "Vocational Internship Monitoring App to streamline communication between students, schools, and industry partners.",
    tags: ["Kotlin", "REST API", "Firebase", "React.js"],
  },
  {
    title: "BioFace",
    desc: "Facial Skin Disease Detection App utilizing TensorFlow Lite for real-time on-device machine learning inference.",
    tags: ["Kotlin", "TensorFlow Lite", "Retrofit", "MVVM"],
  },
];

const expertise = [
  {
    title: "Mobile Development",
    subtitle: "Native Android apps with Kotlin/MVVM and cross-platform apps with Flutter/Dart. Offline-first architectures.",
    icon: "mobile",
  },
  {
    title: "AI & Machine Learning",
    subtitle: "Integrating Gemini API and deploying TensorFlow Lite models for on-device real-time machine learning inference.",
    icon: "ai",
  },
  {
    title: "IT Support & Systems",
    subtitle: "Hardware & software troubleshooting, network maintenance (LAN), system monitoring, and IT infrastructure.",
    icon: "it",
  },
];

// ─── DIAMOND ICON SVG ───
function DiamondIcon() {
  return (
    <svg width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 4L72 38L38 72L4 38L38 4Z" stroke="#F8F7F2" strokeWidth="0.8" fill="none" />
      <path d="M38 16L60 38L38 60L16 38L38 16Z" stroke="#F8F7F2" strokeWidth="0.5" fill="none" opacity="0.4" />
      <circle cx="38" cy="38" r="4" fill="#F8F7F2" opacity="0.6" />
    </svg>
  );
}

// ─── SCROLL HOOK ───
function useScrollRatio(id: string) {
  const [ratio, setRatio] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const r = 1 - (rect.top / vh);
      setRatio(Math.max(0, Math.min(1, r)));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [id]);
  return ratio;
}

// ─── MAIN PAGE ───
export default function Home() {
  const aboutRatio = useScrollRatio("home-everblade");
  const expRatio = useScrollRatio("home-relayers");

  return (
    <>
      <Preloader />
      <WebGLBackground />
      <MinimalHeader />
      <ScrollIndicator />
      <SideNav />

      <div id="ui">
        <main className="page">
          {/* ═══════════ SECTION 1: HERO ═══════════ */}
          <section id="home-hero" className="section" style={{ minHeight: "100vh" }}>
            <div className="section__content">
              <SectionReveal delay={0.3}>
                <p className="kicker">Mobile Developer & IT Support.</p>
              </SectionReveal>
              <SectionReveal delay={0.5}>
                <h1 className="title">Ardhi<span className="italic-serif">a</span>nsyah</h1>
              </SectionReveal>
              <SectionReveal delay={0.8}>
                <p className="subtitle" style={{ marginTop: "1.5rem", opacity: 0.5 }}>
                  Scroll to start
                </p>
              </SectionReveal>
            </div>
          </section>

          {/* ═══════════ SECTION 2: ABOUT ("One Pool" equivalent) ═══════════ */}
          <section id="home-everblade" className="section" style={{ minHeight: "120vh" }}>
            <div className="section__content">
              <SectionReveal>
                <div className="title-wrapper">
                  <h2 className="title">
                    <span style={{ display: "block" }}>About</span>
                    <span style={{ display: "block" }}>Me</span>
                  </h2>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.15}>
                <CanvasLogo ratio={aboutRatio} style={{ margin: "2rem auto" }} />
              </SectionReveal>

              <SectionReveal delay={0.2}>
                <p className="subtitle" style={{ marginBottom: "1.5rem" }}>
                  Developer. Builder. Creator.
                </p>
              </SectionReveal>

              <SectionReveal delay={0.3}>
                <p className="body1 description">
                  Informatics graduate from Universitas Teknologi Yogyakarta. IT Support Specialist 
                  turned Mobile Developer. I build native Android apps with Kotlin and cross-platform apps 
                  with Flutter, integrating Web3 networks and AI systems.
                </p>
              </SectionReveal>
            </div>
          </section>

          {/* ═══════════ SECTION 3: PROJECTS ("Where Liquidity Flows" equivalent) ═══════════ */}
          <section id="home-evernet" className="section" style={{ minHeight: "120vh" }}>
            <div className="section__content">
              <SectionReveal>
                <p className="subtitle" style={{ marginBottom: "0.5rem" }}>Where code</p>
                <h2 className="title">Flows</h2>
              </SectionReveal>

              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "3rem",
                marginTop: "3rem",
                width: "100%",
                maxWidth: "48rem",
              }}>
                {projects.map((project, i) => (
                  <SectionReveal key={project.title} delay={0.1 * (i + 1)}>
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                      textAlign: "left",
                      padding: "2rem",
                      border: "1px solid rgba(248, 247, 242, 0.06)",
                      borderRadius: "2px",
                      background: "rgba(248, 247, 242, 0.02)",
                      transition: "border-color 0.3s ease, background 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(248, 247, 242, 0.12)";
                      e.currentTarget.style.background = "rgba(248, 247, 242, 0.04)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(248, 247, 242, 0.06)";
                      e.currentTarget.style.background = "rgba(248, 247, 242, 0.02)";
                    }}
                    >
                      <h3 className="title" style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}>
                        {project.title}
                      </h3>
                      <p className="body2">{project.desc}</p>
                      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              padding: "0.25rem 0.75rem",
                              borderRadius: "100px",
                              border: "1px solid rgba(248, 247, 242, 0.1)",
                              fontSize: "0.7rem",
                              color: "var(--color-text-muted)",
                              letterSpacing: "0.04em",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ═══════════ SECTION 4: EXPERTISE ("Made for EVERyone" equivalent) ═══════════ */}
          <section id="home-everyone" className="section" style={{ minHeight: "100vh" }}>
            <div className="section__content">
              <SectionReveal>
                <p className="kicker">Built with</p>
              </SectionReveal>

              <div className="cards-grid" style={{ marginTop: "2.5rem" }}>
                {expertise.map((card, i) => (
                  <SectionReveal key={card.title} delay={0.15 * (i + 1)}>
                    <div className="everyone-card">
                      <div className="icon-wrapper" style={{ "--opacity": 1 } as React.CSSProperties}>
                        <DiamondIcon />
                      </div>
                      <h3 className="title">{card.title}</h3>
                      <p className="body2">{card.subtitle}</p>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ═══════════ SECTION 5: EXPERIENCE ("ReDeFined" equivalent) ═══════════ */}
          <section id="home-relayers" className="section" style={{ minHeight: "120vh" }}>
            <div className="section__content">
              <SectionReveal>
                <CanvasLogo ratio={expRatio} style={{ margin: "0 auto 2rem" }} />
              </SectionReveal>

              <SectionReveal delay={0.1}>
                <h2 className="title">
                  Re<span style={{ fontWeight: 600 }}>Built</span>
                </h2>
              </SectionReveal>

              <SectionReveal delay={0.2}>
                <p className="body1 description" style={{ marginTop: "1.5rem" }}>
                  From resolving network issues to architecting Kotlin and Flutter mobile apps. 
                  My professional journey is centered on technical troubleshooting, machine learning integrations, 
                  and Web3 development.
                </p>
              </SectionReveal>

              <SectionReveal delay={0.3}>
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  marginTop: "2.5rem",
                  textAlign: "left",
                  width: "100%",
                  maxWidth: "36rem",
                }}>
                  {[
                    {
                      role: "IT Support Officer",
                      company: "PT Benua Green Energy",
                      period: "Jun 2026 — Present",
                    },
                    {
                      role: "Mobile Developer Cohort",
                      company: "Bangkit Academy (Google, GoTo, Traveloka)",
                      period: "Sep 2024 — Jan 2025",
                    },
                    {
                      role: "Academic Accreditation Assistant",
                      company: "Universitas Teknologi Yogyakarta",
                      period: "Feb 2024 — Nov 2024",
                    },
                    {
                      role: "IT Support",
                      company: "Seven Computer",
                      period: "Feb 2021 — May 2021",
                    },
                  ].map((exp, i) => (
                    <SectionReveal key={exp.role} delay={0.35 + i * 0.1}>
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        padding: "1rem 0",
                        borderBottom: "1px solid rgba(248, 247, 242, 0.06)",
                      }}>
                        <div>
                          <p style={{ fontWeight: 400, color: "var(--color-text)" }}>{exp.role}</p>
                          <p className="body2" style={{ marginTop: "0.25rem" }}>{exp.company}</p>
                        </div>
                        <p className="body2" style={{ whiteSpace: "nowrap" }}>{exp.period}</p>
                      </div>
                    </SectionReveal>
                  ))}
                </div>
              </SectionReveal>
            </div>
          </section>

          {/* ═══════════ SECTION 6: CONTACT CTA ("One Pool Every Function" equivalent) ═══════════ */}
          <section id="home-pool" className="section" style={{ minHeight: "100vh" }}>
            <div className="section__content">
              <SectionReveal>
                <div className="content-inner">
                  <h2 className="title">
                    <span style={{ display: "block" }}>One Goal</span>
                    <span style={{ display: "block" }}>Every Skill</span>
                  </h2>
                  <p className="body1" style={{ marginTop: "1rem" }}>
                    Looking for a developer who can ship Kotlin/Flutter mobile apps, build Web3 integrations, 
                    and handle complete system & network infrastructures? Let&apos;s talk.
                  </p>
                  <a
                    href="mailto:ardhiansyahwahyu@gmail.com"
                    className="button"
                    style={{ marginTop: "1.5rem" }}
                  >
                    <span>Hire Me</span>
                    <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </SectionReveal>
            </div>
          </section>

          {/* ═══════════ SECTION 7: FOOTER ("Climb with EverSwap" equivalent) ═══════════ */}
          <section id="home-join" className="section">
            <div className="section__content">
              <SectionReveal>
                <p className="subtitle">Stay connected</p>
              </SectionReveal>
              <SectionReveal delay={0.1}>
                <h2 className="title" style={{ marginTop: "0.5rem" }}>
                  <span>Build with</span>
                  <span>Ardhiansyah</span>
                </h2>
              </SectionReveal>
              <SectionReveal delay={0.2}>
                <div className="btn2" style={{ marginTop: "2rem" }}>
                  <a href="https://linkedin.com/in/wahyuardi" target="_blank" rel="noopener noreferrer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a href="https://github.com/whyuardi" target="_blank" rel="noopener noreferrer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    GitHub
                  </a>
                  <a href="mailto:ardhiansyahwahyu@gmail.com">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 7l-10 6L2 7" />
                    </svg>
                    Email
                  </a>
                </div>
              </SectionReveal>
 
              <SectionReveal delay={0.3}>
                <p className="body2" style={{ marginTop: "3rem" }}>
                  © {new Date().getFullYear()} Ardhiansyah. Yogyakarta, Indonesia.
                </p>
              </SectionReveal>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
