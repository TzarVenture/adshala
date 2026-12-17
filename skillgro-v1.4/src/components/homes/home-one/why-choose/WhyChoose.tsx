"use client";

import { useState, type ReactNode } from "react";
import useInView from "@/hooks/useInView";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import "./why-choose.css";

// Line icons: every shape uses pathLength="1" so CSS can draw it in.
const G = "wc-ink";   // green stroke
const Y = "wc-gold";  // gold stroke

const ICONS: Record<string, ReactNode> = {
  agency: (
    <>
      <rect className={G} x="10" y="22" width="44" height="30" rx="4" pathLength={1} />
      <path className={G} d="M24 22v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5" pathLength={1} />
      <path className={G} d="M10 35h44" pathLength={1} />
      <rect className={Y} x="28" y="31" width="8" height="8" rx="1.5" pathLength={1} />
    </>
  ),
  projects: (
    <>
      <rect className={G} x="8" y="12" width="48" height="38" rx="4" pathLength={1} />
      <path className={G} d="M8 21h48" pathLength={1} />
      <path className={Y} d="M16 42l8-8 6 5 10-12 8 6" pathLength={1} />
      <path className={G} d="M26 56h12" pathLength={1} />
    </>
  ),
  internship: (
    <>
      <rect className={G} x="14" y="12" width="36" height="44" rx="4" pathLength={1} />
      <path className={G} d="M27 12V7h10v5" pathLength={1} />
      <circle className={G} cx="32" cy="27" r="6" pathLength={1} />
      <path className={G} d="M22 43c2.5-6 17.5-6 20 0" pathLength={1} />
      <path className={Y} d="M24 49h16" pathLength={1} />
    </>
  ),
  placement: (
    <>
      <circle className={G} cx="30" cy="34" r="20" pathLength={1} />
      <circle className={Y} cx="30" cy="34" r="11" pathLength={1} />
      <circle className={G} cx="30" cy="34" r="3" pathLength={1} />
      <path className={G} d="M30 34L50 14" pathLength={1} />
      <path className={Y} d="M43 13h8v8" pathLength={1} />
    </>
  ),
  ai: (
    <>
      <rect className={G} x="16" y="16" width="32" height="32" rx="5" pathLength={1} />
      <path className={G} d="M24 16V9M32 16V9M40 16V9M24 55v-7M32 55v-7M40 55v-7M16 24H9M16 32H9M16 40H9M55 24h-7M55 32h-7M55 40h-7" pathLength={1} />
      <path className={Y} d="M32 23c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9z" pathLength={1} />
    </>
  ),
  profile: (
    <>
      <path className={G} d="M18 8h20l10 10v38H18z" pathLength={1} />
      <path className={G} d="M38 8v10h10" pathLength={1} />
      <circle className={Y} cx="28" cy="25" r="4" pathLength={1} />
      <path className={G} d="M24 36h16M24 42h16M24 48h10" pathLength={1} />
    </>
  ),
};

const POINTS = [
  { icon: "agency", title: "Agency-Style Practical Learning", text: "Learn the way agencies work: real briefs, deadlines and team reviews, not just theory." },
  { icon: "projects", title: "Real Live Projects", text: "Work on live campaigns and websites for real brands, and add every project to your portfolio." },
  { icon: "internship", title: "1-Month Paid Internship", text: "Gain real work experience and earn while you learn with a one-month paid internship." },
  { icon: "placement", title: "100% Placement Assistance", text: "Get job referrals, interview preparation and support from our placement team." },
  { icon: "ai", title: "AI Tools in Every Course", text: "Use ChatGPT, Gemini and other AI tools to plan, create and work faster in your field." },
  { icon: "profile", title: "Resume, LinkedIn & Portfolio", text: "Build a resume, LinkedIn profile and portfolio that recruiters notice." },
];

export default function WhyChoose() {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  const [enquire, setEnquire] = useState(false);

  return (
    <section ref={ref} className={`wc-section${inView ? " is-visible" : ""}`} aria-labelledby="wc-heading">
      <div className="container">
        <div className="wc-layout">
          <div className="wc-intro">
            <span className="wc-eyebrow">Why Adsshala</span>
            <h2 id="wc-heading" className="wc-title">Why Learners Choose Adsshala</h2>
            <p className="wc-text">
              Job-oriented training in Mumbai that focuses on doing, not just watching. Every program is built around
              practical work, real projects and career support.
            </p>
            <button type="button" className="wc-cta" onClick={() => setEnquire(true)}>
              Talk to a Counsellor <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
            <svg className="wc-art" viewBox="0 0 220 120" aria-hidden="true" focusable="false">
              <path className="wc-art__path" d="M4 100 C60 100 70 30 120 30 S190 80 216 20" pathLength={1} />
              <circle className="wc-art__dot" cx="216" cy="20" r="5" />
            </svg>
          </div>

          <ul className="wc-grid">
            {POINTS.map((p, i) => (
              <li key={p.title} className="wc-item" style={{ ["--i" as string]: i }}>
                <svg className="wc-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
                  {ICONS[p.icon]}
                </svg>
                <span className="wc-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="wc-item__title">{p.title}</h3>
                <p className="wc-item__text">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {enquire && <EnquiryLeadPopup onClose={() => setEnquire(false)} source="Homepage why-choose section" />}
    </section>
  );
}
