"use client";

import { useEffect, useRef } from "react";
import useInView from "@/hooks/useInView";
import "./career-path.css";

const STEPS = [
  { title: "Follow the 3A Rule", text: "Attendance, Assignments and Assessments. Show up, practise and test yourself in every module." },
  { title: "Learn Industry Skills", text: "Master the tools and methods companies use today, taught by working professionals." },
  { title: "Build Your Profile", text: "Create a strong resume, LinkedIn profile and portfolio of real projects." },
  { title: "Clear the Final Exam", text: "Prove what you have learned in a practical exam based on real work." },
  { title: "Earn Global Certification", text: "Get a course certificate you can share with employers in India and abroad." },
  { title: "Integrated Internship", text: "Work on live projects in a paid internship and step into your first job." },
];

// Wave in a 1200 x 160 box. Nodes sit under each card column (x = 100, 300 … 1100):
// up for steps 1, 3, 5 (cards above), down for 2, 4, 6 (cards below).
const WAVE =
  "M0 80 C40 80 60 40 100 40 C160 40 240 120 300 120 C360 120 440 40 500 40 " +
  "C560 40 640 120 700 120 C760 120 840 40 900 40 C960 40 1040 120 1100 120 C1140 120 1170 80 1200 80";
const NODES = [100, 300, 500, 700, 900, 1100].map((x, i) => ({ x, y: i % 2 ? 120 : 40 }));
const BOX_W = 1200;
const BOX_H = 160;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function CareerPath() {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  const waveRef = useRef<SVGPathElement>(null);
  const waveBoxRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLImageElement>(null);
  const railMascotRef = useRef<HTMLImageElement>(null);

  // Move the mascot along the line as the section scrolls through the screen.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const path = waveRef.current;
      const box = waveBoxRef.current;
      if (path && box && box.offsetParent !== null && mascotRef.current) {
        const r = box.getBoundingClientRect();
        const p = reduce ? 1 : clamp((vh * 0.85 - r.top) / (vh * 0.6));
        const pt = path.getPointAtLength(path.getTotalLength() * p);
        mascotRef.current.style.left = `${(pt.x / BOX_W) * 100}%`;
        mascotRef.current.style.top = `${(pt.y / BOX_H) * 100}%`;
      }
      const rail = railRef.current;
      if (rail && rail.offsetParent !== null && railMascotRef.current) {
        const r = rail.getBoundingClientRect();
        const p = reduce ? 1 : clamp((vh * 0.6 - r.top) / r.height);
        railMascotRef.current.style.top = `${p * 100}%`;
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const card = (i: number) => (
    <li key={i} className="cp-card" style={{ ["--i" as string]: i }}>
      <span className="cp-card__num">{String(i + 1).padStart(2, "0")}</span>
      <h3 className="cp-card__title">{STEPS[i].title}</h3>
      <p className="cp-card__text">{STEPS[i].text}</p>
    </li>
  );

  return (
    <section ref={ref} className={`cp-section${inView ? " is-visible" : ""}`} aria-labelledby="cp-heading">
      <div className="container">
        <div className="cp-head">
          <span className="cp-head__eyebrow">Your career path</span>
          <h2 id="cp-heading" className="cp-head__title">Turn Your Learning Into a Career You&apos;re Proud Of</h2>
          <p className="cp-head__text">
            A clear, step-by-step path from your first class to your first job in digital marketing, design,
            development or data science.
          </p>
        </div>

        {/* Desktop: cards above and below a winding line */}
        <div className="cp-desktop" aria-hidden="false">
          <ol className="cp-row cp-row--top">
            {[0, 2, 4].map((i) => card(i))}
          </ol>
          <div className="cp-wave" ref={waveBoxRef}>
            <svg viewBox={`0 0 ${BOX_W} ${BOX_H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="cp-wave__base" d={WAVE} vectorEffect="non-scaling-stroke" />
              <path ref={waveRef} className="cp-wave__dash" d={WAVE} vectorEffect="non-scaling-stroke" />
            </svg>
            {NODES.map((n, i) => (
              <span key={i} className="cp-node" style={{ left: `${(n.x / BOX_W) * 100}%`, top: `${(n.y / BOX_H) * 100}%` }} aria-hidden="true" />
            ))}
            <span className="cp-flag" aria-hidden="true"><i className="fas fa-flag-checkered"></i></span>
            {/* eslint-disable-next-line @next/next/no-img-element -- small decorative badge moved by script */}
            <img ref={mascotRef} className="cp-mascot" src="/images/mascot-badge.webp" alt="" width={56} height={56} />
          </div>
          <ol className="cp-row cp-row--bottom" start={2}>
            {[1, 3, 5].map((i) => card(i))}
          </ol>
        </div>

        {/* Mobile and tablet: vertical timeline */}
        <div className="cp-mobile">
          <div className="cp-rail" ref={railRef} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- small decorative badge moved by script */}
            <img ref={railMascotRef} className="cp-mascot cp-mascot--rail" src="/images/mascot-badge.webp" alt="" width={44} height={44} />
          </div>
          <ol className="cp-list">
            {STEPS.map((_, i) => card(i))}
          </ol>
        </div>
      </div>
    </section>
  );
}
