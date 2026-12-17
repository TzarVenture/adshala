"use client";

import { type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";
import useInView from "@/hooks/useInView";
import "@/styles/ads-slider-arrows.css";
import "./why-choose.css";

// Line art: each icon draws itself in, then one part keeps a small loop of motion (class wc-loop-*).
const ICONS: Record<string, ReactNode> = {
  agency: (
    <>
      <rect x="10" y="24" width="44" height="28" rx="4" pathLength={1} />
      <path d="M24 24v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5M10 36h44" pathLength={1} />
      <g className="wc-loop-bob"><rect className="wc-gold" x="28" y="32" width="8" height="8" rx="1.5" pathLength={1} /></g>
    </>
  ),
  projects: (
    <>
      <rect x="8" y="12" width="48" height="36" rx="4" pathLength={1} />
      <path d="M8 20h48M26 56h12M32 48v8" pathLength={1} />
      <path className="wc-gold wc-loop-trace" d="M15 40l8-8 6 5 10-11 9 6" pathLength={1} />
    </>
  ),
  internship: (
    <>
      <rect x="14" y="12" width="36" height="44" rx="4" pathLength={1} />
      <path d="M27 12V7h10v5M22 44c2.5-6 17.5-6 20 0" pathLength={1} />
      <circle cx="32" cy="28" r="6" pathLength={1} />
      <g className="wc-loop-coin"><circle className="wc-gold" cx="48" cy="48" r="7" pathLength={1} /><path className="wc-gold" d="M46 45h4M46 48h4M48 45c3 0 3 6 0 6l3 3" pathLength={1} /></g>
    </>
  ),
  placement: (
    <>
      <circle cx="30" cy="34" r="20" pathLength={1} />
      <circle className="wc-gold" cx="30" cy="34" r="11" pathLength={1} />
      <circle cx="30" cy="34" r="3" pathLength={1} />
      <g className="wc-loop-dart"><path d="M30 34L52 12M45 11h8v8" pathLength={1} /></g>
    </>
  ),
  ai: (
    <>
      <rect x="16" y="16" width="32" height="32" rx="5" pathLength={1} />
      <path d="M24 16V9M32 16V9M40 16V9M24 55v-7M32 55v-7M40 55v-7M16 24H9M16 32H9M16 40H9M55 24h-7M55 32h-7M55 40h-7" pathLength={1} />
      <g className="wc-loop-spark"><path className="wc-gold" d="M32 23c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9z" pathLength={1} /></g>
    </>
  ),
  profile: (
    <>
      <path d="M18 8h20l10 10v38H18z" pathLength={1} />
      <path d="M38 8v10h10" pathLength={1} />
      <circle className="wc-gold" cx="28" cy="25" r="4" pathLength={1} />
      <path className="wc-loop-type" d="M24 36h16" pathLength={1} />
      <path className="wc-loop-type wc-loop-type--2" d="M24 42h16" pathLength={1} />
      <path className="wc-loop-type wc-loop-type--3" d="M24 48h10" pathLength={1} />
    </>
  ),
};

const POINTS = [
  { icon: "agency", title: "Agency-Style Learning", text: "Learn the way agencies work: real briefs, deadlines and team reviews." },
  { icon: "projects", title: "Real Live Projects", text: "Work on live campaigns and websites for real brands and build your portfolio." },
  { icon: "internship", title: "1-Month Paid Internship", text: "Gain real work experience and earn while you learn." },
  { icon: "placement", title: "100% Placement Assistance", text: "Job referrals, interview preparation and support from our placement team." },
  { icon: "ai", title: "AI Tools in Every Course", text: "Use ChatGPT, Gemini and other AI tools to plan, create and work faster." },
  { icon: "profile", title: "Resume, LinkedIn & Portfolio", text: "Build a resume, LinkedIn profile and portfolio that recruiters notice." },
];

export default function WhyChoose() {
  const { ref, inView } = useInView<HTMLElement>(0.25);

  return (
    <section ref={ref} className={`wc-section${inView ? " is-visible" : ""}`} aria-labelledby="wc-heading">
      <div className="container">
        <div className="wc-layout">
          <div className="wc-intro">
            <h2 id="wc-heading" className="wc-title">Why Learners Choose Adsshala Courses</h2>
            <div className="wc-arrows">
              <button type="button" className="ads-arrow ads-arrow--prev wc-arrow--prev" aria-label="Previous reasons"><i className="flaticon-arrow-right" aria-hidden="true"></i></button>
              <button type="button" className="ads-arrow ads-arrow--next wc-arrow--next" aria-label="Next reasons"><i className="flaticon-arrow-right" aria-hidden="true"></i></button>
            </div>
          </div>

          <Swiper
            className="wc-slider"
            modules={[Navigation, A11y]}
            navigation={{ prevEl: ".wc-arrow--prev", nextEl: ".wc-arrow--next" }}
            slidesPerView={1.35}
            breakpoints={{ 480: { slidesPerView: 2.2 }, 768: { slidesPerView: 3 }, 1200: { slidesPerView: 3.4 } }}
          >
            {POINTS.map((p, i) => (
              <SwiperSlide key={p.title} className="wc-item" style={{ ["--i" as string]: i }}>
                <span className="wc-icon-wrap">
                  <svg className="wc-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">{ICONS[p.icon]}</svg>
                </span>
                <h3 className="wc-item__title">{p.title}</h3>
                <p className="wc-item__text">{p.text}</p>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
