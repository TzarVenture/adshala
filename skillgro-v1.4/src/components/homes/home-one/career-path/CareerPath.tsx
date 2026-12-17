"use client";

import { useEffect, useRef, type ReactNode } from "react";
import useInView from "@/hooks/useInView";
import "./career-path.css";

// Line icons (64 x 64). pathLength=1 on every shape lets CSS draw them in.
const ICONS: ReactNode[] = [
  // 01 classroom: teacher at a board
  <>
    <rect x="18" y="8" width="38" height="26" rx="2" pathLength={1} />
    <path d="M24 16h14M24 22h20M44 28l6-8" pathLength={1} />
    <circle className="cp-i-gold" cx="13" cy="24" r="5" pathLength={1} />
    <path d="M5 46c0-8 4-12 8-12s6 2 8 4l9-6" pathLength={1} />
    <path d="M8 56V46M18 56V44M10 56h40M14 56v-4h28v4" pathLength={1} />
  </>,
  // 02 skills: learners in front of a screen
  <>
    <rect x="10" y="6" width="32" height="20" rx="2" pathLength={1} />
    <path d="M16 14h12M16 19h18" pathLength={1} />
    <rect className="cp-i-gold" x="40" y="32" width="18" height="14" rx="2" pathLength={1} />
    <path className="cp-i-gold" d="M46 50h6M49 46v4" pathLength={1} />
    <circle cx="12" cy="38" r="4" pathLength={1} />
    <circle cx="26" cy="38" r="4" pathLength={1} />
    <path d="M5 54c0-5 3-8 7-8s7 3 7 8M19 54c0-5 3-8 7-8s7 3 7 8" pathLength={1} />
  </>,
  // 03 profile: resume document
  <>
    <path d="M16 6h24l10 10v42H16z" pathLength={1} />
    <path d="M40 6v10h10" pathLength={1} />
    <circle className="cp-i-gold" cx="33" cy="25" r="6" pathLength={1} />
    <path className="cp-i-gold" d="M24 40c2-5 16-5 18 0" pathLength={1} />
    <path d="M23 47h20M23 52h14" pathLength={1} />
    <path d="M8 14l4 4 6-8" pathLength={1} />
  </>,
  // 04 exam: answer sheet and pencil
  <>
    <rect x="10" y="6" width="34" height="52" rx="2" pathLength={1} />
    <path d="M16 14h20" pathLength={1} />
    <path className="cp-i-gold" d="M16 24l3 3 5-6M16 36l3 3 5-6" pathLength={1} />
    <path d="M28 25h10M28 37h10M16 48h22" pathLength={1} />
    <path d="M50 10h6v38l-3 6-3-6z" pathLength={1} />
  </>,
  // 05 certification: certificate with rosette
  <>
    <rect x="6" y="10" width="52" height="36" rx="2" pathLength={1} />
    <rect x="11" y="15" width="42" height="26" rx="1" pathLength={1} />
    <path d="M17 23h18M17 29h14" pathLength={1} />
    <circle className="cp-i-gold" cx="44" cy="38" r="7" pathLength={1} />
    <path className="cp-i-gold" d="M40 44l-2 12 6-4 6 4-2-12" pathLength={1} />
  </>,
  // 06 internship: briefcase to graduation cap
  <>
    <rect x="6" y="12" width="24" height="18" rx="2" pathLength={1} />
    <path d="M13 12V8h10v4M6 20h24" pathLength={1} />
    <path d="M36 21h8v14l-4-4" pathLength={1} />
    <path className="cp-i-gold" d="M30 44l14-6 14 6-14 6z" pathLength={1} />
    <path className="cp-i-gold" d="M36 47v6c4 3 12 3 16 0v-6M58 44v8" pathLength={1} />
    <path d="M18 34v14h8" pathLength={1} />
  </>,
];

const STEPS = [
  { title: "Follow 3A", text: "Our learning model is built on Attendance, Assignments and Assessments. Stay regular, practise every week and track your progress." },
  { title: "Industry-Specific Skills", text: "Get hands-on with the tools and techniques companies hire for in marketing, design, development and data." },
  { title: "Profile Building", text: "Get expert help to build your resume, LinkedIn profile and online portfolio so employers notice you." },
  { title: "Exam", text: "Clear a final exam that tests your practical skills and your readiness for real work." },
  { title: "Global Certification", text: "Earn a certification that proves your skills and adds weight to your profile in any industry." },
  { title: "Integrated Internship", text: "Apply what you learn on live projects in an internship that prepares you for the workplace." },
];

// Desktop drawing box (px). Cards and the line share these coordinates.
const BOX_W = 1440;
const BOX_H = 560;
const CARD_W = 222;
const CARD_GAP = 18;
const CARD_X = (i: number) => 9 + i * (CARD_W + CARD_GAP);
const CARD_TOP = (i: number) => (i % 2 === 0 ? 62 : 152);
const CARD_H = 330;

// The line weaves behind the cards: over the gap after a top card, under the gap after a lower card.
const START = { x: 100, y: 470 };
const END = { x: 1330, y: 520 };
const POINTS = [
  START,
  ...[0, 1, 2, 3, 4, 5].flatMap((i) => {
    const cx = CARD_X(i) + CARD_W / 2;
    const inside = { x: cx, y: CARD_TOP(i) + CARD_H / 2 };
    if (i === 5) return [inside];
    const gapX = CARD_X(i) + CARD_W + CARD_GAP / 2;
    return [inside, { x: gapX, y: i % 2 === 0 ? 14 : 544 }];
  }),
  END,
];

/** Smooth curve through the points (Catmull-Rom to cubic Bezier). */
function smoothPath(pts: { x: number; y: number }[]) {
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}

const LINE = smoothPath(POINTS);
const pct = (v: number, total: number) => `${(v / total) * 100}%`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function StepCard({ i, style }: { i: number; style?: React.CSSProperties }) {
  return (
    <li className="cp-card" style={{ ...style, ["--i" as string]: i }}>
      <div className="cp-card__head">
        <span className="cp-card__icon">
          <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">{ICONS[i]}</svg>
        </span>
        <span className="cp-card__num">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="cp-card__title">{STEPS[i].title}</h3>
      <p className="cp-card__text">{STEPS[i].text}</p>
    </li>
  );
}

export default function CareerPath() {
  const { ref, inView } = useInView<HTMLElement>(0.12);
  const lineRef = useRef<SVGPathElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLImageElement>(null);

  // The mascot travels the line as the section scrolls through the screen.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const path = lineRef.current;
      const board = boardRef.current;
      const mascot = mascotRef.current;
      if (!path || !board || !mascot || board.offsetParent === null) return;
      const r = board.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce ? 1 : clamp((vh * 0.8 - r.top) / (r.height * 0.9));
      const pt = path.getPointAtLength(path.getTotalLength() * p);
      mascot.style.left = pct(pt.x, BOX_W);
      mascot.style.top = pct(pt.y, BOX_H);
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

  return (
    <section ref={ref} className={`cp-section${inView ? " is-visible" : ""}`} aria-labelledby="cp-heading">
      <div className="container">
        <h2 id="cp-heading" className="cp-title">Turn Your Learning Into a Career That You&apos;re Proud Of</h2>

        {/* Desktop: staggered cards on a weaving dashed line */}
        <div className="cp-board" ref={boardRef}>
          <svg className="cp-line" viewBox={`0 0 ${BOX_W} ${BOX_H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <mask id="cp-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={BOX_W} height={BOX_H}>
                <path className="cp-line__reveal" d={LINE} pathLength={1} vectorEffect="non-scaling-stroke" />
              </mask>
            </defs>
            <path ref={lineRef} className="cp-line__dash" d={LINE} mask="url(#cp-reveal)" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="cp-dot" style={{ left: pct(START.x, BOX_W), top: pct(START.y, BOX_H) }} aria-hidden="true" />
          <span className="cp-dot cp-dot--end" style={{ left: pct(END.x, BOX_W), top: pct(END.y, BOX_H) }} aria-hidden="true" />
          <span className="cp-label" style={{ left: pct(START.x - 60, BOX_W), top: pct(START.y + 16, BOX_H) }}>Start Here</span>
          <span className="cp-label" style={{ left: pct(END.x - 90, BOX_W), top: pct(END.y + 12, BOX_H) }}>Happy Ending</span>
          {/* eslint-disable-next-line @next/next/no-img-element -- small decorative badge moved by script */}
          <img ref={mascotRef} className="cp-mascot" src="/images/mascot-badge.webp" alt="" width={52} height={52} />
          <ol className="cp-cards">
            {STEPS.map((_, i) => (
              <StepCard
                key={i}
                i={i}
                style={{ left: pct(CARD_X(i), BOX_W), top: pct(CARD_TOP(i), BOX_H), width: pct(CARD_W, BOX_W), minHeight: pct(CARD_H, BOX_H) }}
              />
            ))}
          </ol>
        </div>

        {/* Below 1200px: vertical timeline */}
        <div className="cp-stack">
          <span className="cp-label cp-label--stack">Start Here</span>
          <ol className="cp-list">
            {STEPS.map((_, i) => <StepCard key={i} i={i} />)}
          </ol>
          <span className="cp-label cp-label--stack">Happy Ending</span>
        </div>
      </div>
    </section>
  );
}
