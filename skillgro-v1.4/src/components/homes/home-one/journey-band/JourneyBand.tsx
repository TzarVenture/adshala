"use client";

import { useState } from "react";
import useInView from "@/hooks/useInView";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import BrochurePopup from "@/components/common/BrochurePopup";
import "./journey-band.css";

const POINTS = [
  {
    title: "Learn with Experts",
    text: "Mentorship from people who work in the field.",
    icon: <><circle cx="16" cy="11" r="5" pathLength={1} /><path d="M6 28c1-6 5-9 10-9s9 3 10 9" pathLength={1} /></>,
  },
  {
    title: "Range of Programs",
    text: "Courses for beginners and for upskilling.",
    icon: <><rect x="5" y="6" width="22" height="20" rx="2" pathLength={1} /><path d="M5 13h22M11 19h10" pathLength={1} /></>,
  },
  {
    title: "Paid Internship",
    text: "Real work experience while you learn.",
    icon: <><rect x="4" y="11" width="24" height="16" rx="2" pathLength={1} /><path d="M12 11V7h8v4M4 18h24" pathLength={1} /></>,
  },
  {
    title: "100% Placement Assistance",
    text: "We train you and help you get hired.",
    icon: <><circle cx="16" cy="16" r="11" pathLength={1} /><path d="M11 16l4 4 7-8" pathLength={1} /></>,
  },
];

/** Homepage: compact "Start your learning journey" band. Replaces the large Features block. */
export default function JourneyBand() {
  const { ref, inView } = useInView<HTMLElement>(0.2);
  const [enquire, setEnquire] = useState(false);
  const [brochure, setBrochure] = useState(false);

  return (
    <section ref={ref} className={`jb-section${inView ? " is-visible" : ""}`} aria-labelledby="jb-heading">
      <div className="container">
        <div className="jb-band">
          <div className="jb-copy">
            <h2 id="jb-heading" className="jb-title">Start Your Learning Journey Today</h2>
            <p className="jb-text">Hands-on certification programs, real-world training and placement support, in Mumbai and online.</p>
            <div className="jb-actions">
              <button type="button" className="jb-btn jb-btn--solid" onClick={() => setEnquire(true)}>
                Enquire Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
              <button type="button" className="jb-btn jb-btn--ghost" onClick={() => setBrochure(true)}>
                <i className="fas fa-download" aria-hidden="true"></i> Brochure
              </button>
            </div>
          </div>
          <ul className="jb-points">
            {POINTS.map((p, i) => (
              <li key={p.title} className="jb-point" style={{ ["--i" as string]: i }}>
                <svg className="jb-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">{p.icon}</svg>
                <div>
                  <h3 className="jb-point__title">{p.title}</h3>
                  <p className="jb-point__text">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {enquire && <EnquiryLeadPopup onClose={() => setEnquire(false)} source="Homepage journey band" />}
      <BrochurePopup isOpen={brochure} onClose={() => setBrochure(false)} />
    </section>
  );
}
