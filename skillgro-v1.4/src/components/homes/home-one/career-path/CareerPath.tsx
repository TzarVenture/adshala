"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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

// Desktop drawing box: 1440 units wide. Card x and top are fixed; card height is natural,
// so the line is built from the measured cards (see measureLine).
const BOX_W = 1440;
const CARD_W = 222;
const CARD_GAP = 18;
const CARD_X = (i: number) => 9 + i * (CARD_W + CARD_GAP);
const CARD_TOP = (i: number) => (i % 2 === 0 ? 70 : 186);
const cq = (v: number) => `${(v / BOX_W) * 100}cqw`; // drawing units -> CSS length
/** Mascot position as a transform (centred on the point), so moving it never triggers layout. */
const mascotAt = (pt: Pt) => `translate(${cq(pt.x)}, ${cq(pt.y)}) translate(-50%, -50%)`;

type Pt = { x: number; y: number };
type Geo = { d: string; h: number; start: Pt; end: Pt };

/** Cubic control y that puts the curve's turning point at `turnY` (endpoints at a and b). */
const ctrlFor = (turnY: number, a: number, b: number) => (turnY - 0.125 * (a + b)) / 0.75;

/** Itvedant-style line: round arcs over the top from a high card to the next low card, and
 *  round arcs underneath from a low card to the next high card. Built from card boxes. */
function measureLine(bottoms: number[]): Geo {
  const top = CARD_TOP;
  const start = { x: CARD_X(0) + 100, y: bottoms[0] + 90 };
  const end = { x: CARD_X(5) + 120, y: bottoms[5] + 70 };
  let d = `M${start.x} ${start.y} L${start.x} ${top(0) + 160}`;
  let lowest = end.y;
  for (let i = 0; i < 5; i++) {
    const x1 = CARD_X(i);
    const x2 = CARD_X(i + 1);
    if (i % 2 === 0) {
      const a = top(i) + 90;
      const b = top(i + 1) + 110;
      const c = ctrlFor(top(i) - 48, a, b);
      d += ` L${x1 + 165} ${a} C${x1 + 165} ${c} ${x2 + 85} ${c} ${x2 + 85} ${b}`;
    } else {
      const a = bottoms[i] - 80;
      const b = bottoms[i + 1] - 80;
      const valley = Math.max(bottoms[i], bottoms[i + 1]) + 56;
      lowest = Math.max(lowest, valley);
      const c = ctrlFor(valley, a, b);
      d += ` L${x1 + 120} ${a} C${x1 + 120} ${c} ${x2 + 70} ${c} ${x2 + 70} ${b}`;
    }
  }
  d += ` L${end.x} ${bottoms[5] - 60} L${end.x} ${end.y}`;
  return { d, h: Math.ceil(Math.max(lowest, end.y, start.y) + 60), start, end };
}

const DEFAULT_GEO = measureLine([430, 560, 430, 560, 430, 560]);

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
  const { ref, inView } = useInView<HTMLElement>(0.35);
  const lineRef = useRef<SVGPathElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLImageElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [geo, setGeo] = useState<Geo>(DEFAULT_GEO);

  // Rebuild the line from the real card heights (fonts, width and text change them).
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const measure = () => {
      if (!board.clientWidth) return;
      const unit = BOX_W / board.clientWidth;
      const cards = Array.from(board.querySelectorAll<HTMLElement>(".cp-card"));
      const bottoms = cards.map((c, i) => CARD_TOP(i) + c.offsetHeight * unit);
      setGeo(measureLine(bottoms));
    };
    const ro = new ResizeObserver(measure); // fires once on observe, then on every size change
    board.querySelectorAll(".cp-card").forEach((c) => ro.observe(c));
    ro.observe(board);
    return () => ro.disconnect();
  }, []);

  // Once the section is in view: the mascot walks the line from start to end at an even pace,
  // passing behind the cards (as the line does); each card lights up while the mascot is inside it.
  // Plays once; hover gives the same lit state.
  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const path = lineRef.current;
    const board = boardRef.current;
    const mascot = mascotRef.current;
    const timers: number[] = [];
    let frame = 0;

    if (path && board && mascot && board.offsetParent !== null) {
      const cards = Array.from(board.querySelectorAll<HTMLElement>(".cp-card"));
      // Card boxes in drawing units, re-read only when the board width changes.
      let width = 0;
      let rects: { x: number; y: number; w: number; h: number }[] = [];
      let active = -1;
      const place = (p: number) => {
        if (board.clientWidth !== width) {
          width = board.clientWidth;
          const unit = BOX_W / width;
          rects = cards.map((c) => ({ x: c.offsetLeft * unit, y: c.offsetTop * unit, w: c.offsetWidth * unit, h: c.offsetHeight * unit }));
        }
        const pt = path.getPointAtLength(path.getTotalLength() * p);
        mascot.style.transform = mascotAt(pt);
        const hit = rects.findIndex((r) => pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h);
        if (hit !== active) {
          cards.forEach((card, i) => card.classList.toggle("is-active", i === hit));
          active = hit;
        }
      };
      if (reduce) {
        place(1);
      } else {
        // Even walking pace; only the first and last 8% ease in and out.
        const DURATION = 18000;
        const E = 0.08;
        const ease = (t: number) => {
          const v = 1 / (1 - E); // cruise speed that still ends at 1
          if (t < E) return (v * t * t) / (2 * E);
          if (t > 1 - E) return 1 - (v * (1 - t) * (1 - t)) / (2 * E);
          return v * (t - E / 2);
        };
        let start = 0;
        const step = (now: number) => {
          if (!start) start = now;
          const t = Math.min(1, (now - start) / DURATION);
          place(ease(t));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        timers.push(window.setTimeout(() => { frame = requestAnimationFrame(step); }, 1200));
      }
    }

    // Swipe row (below 1200px): light the cards one by one and bring each into view.
    const list = listRef.current;
    if (list && list.offsetParent !== null && !reduce) {
      const cards = Array.from(list.querySelectorAll<HTMLElement>(".cp-card"));
      cards.forEach((card, i) => {
        timers.push(window.setTimeout(() => {
          cards.forEach((c) => c.classList.toggle("is-active", c === card));
          list.scrollTo({ left: card.offsetLeft - list.offsetLeft - 12, behavior: "smooth" });
        }, 700 + i * 1600));
      });
      timers.push(window.setTimeout(() => cards.forEach((c) => c.classList.remove("is-active")), 700 + cards.length * 1600));
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      if (frame) cancelAnimationFrame(frame);
    };
  }, [inView]);

  return (
    <section ref={ref} className={`cp-section${inView ? " is-visible" : ""}`} aria-labelledby="cp-heading">
      <div className="container">
        <h2 id="cp-heading" className="cp-title">Turn Your Learning Into a Career That You&apos;re Proud Of</h2>

        {/* Desktop: staggered cards on a weaving dashed line */}
        <div className="cp-board" ref={boardRef} style={{ aspectRatio: `${BOX_W} / ${geo.h}` }}>
          <svg className="cp-line" viewBox={`0 0 ${BOX_W} ${geo.h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <mask id="cp-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={BOX_W} height={geo.h}>
                <path className="cp-line__reveal" d={geo.d} pathLength={1} vectorEffect="non-scaling-stroke" />
              </mask>
            </defs>
            <path ref={lineRef} className="cp-line__dash" d={geo.d} mask="url(#cp-reveal)" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="cp-dot" style={{ left: cq(geo.start.x), top: cq(geo.start.y) }} aria-hidden="true" />
          <span className="cp-dot cp-dot--end" style={{ left: cq(geo.end.x), top: cq(geo.end.y) }} aria-hidden="true" />
          <span className="cp-label" style={{ left: cq(geo.start.x - 60), top: cq(geo.start.y + 18) }}>Start Here</span>
          <span className="cp-label" style={{ left: cq(geo.end.x - 60), top: cq(geo.end.y + 18) }}>Happy Ending</span>
          {/* eslint-disable-next-line @next/next/no-img-element -- small decorative badge moved by script */}
          <img ref={mascotRef} className="cp-mascot" style={{ transform: mascotAt(geo.start) }} src="/images/mascot-badge.webp" alt="" width={52} height={52} />
          <ol className="cp-cards">
            {STEPS.map((_, i) => (
              <StepCard
                key={i}
                i={i}
                style={{ left: cq(CARD_X(i)), top: cq(CARD_TOP(i)), width: cq(CARD_W) }}
              />
            ))}
          </ol>
        </div>

        {/* Below 1200px: vertical timeline */}
        <div className="cp-stack">
          <span className="cp-label cp-label--stack">Start Here</span>
          <ol className="cp-list" ref={listRef}>
            {STEPS.map((_, i) => <StepCard key={i} i={i} />)}
          </ol>
          <span className="cp-label cp-label--stack">Happy Ending</span>
        </div>
      </div>
    </section>
  );
}
