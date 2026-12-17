"use client";

import { useState } from "react";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import "./mentor-band.css";

/** Homepage band: 1:1 guidance call to action. Replaces the old newsletter strip. */
export default function MentorBand() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mb-section" aria-labelledby="mb-heading">
      <div className="container">
        <div className="mb-band">
          <svg className="mb-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <circle className="mb-icon__ink" cx="22" cy="22" r="8" />
            <path className="mb-icon__ink" d="M8 50c1.5-9 7-14 14-14s12.5 5 14 14" />
            <path className="mb-icon__gold mb-icon__bubble" d="M38 10h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-8l-6 5v-5h-4a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" />
            <path className="mb-icon__gold mb-icon__dots" d="M43 19h0M47 19h0M51 19h0" />
          </svg>
          <div className="mb-copy">
            <h2 id="mb-heading" className="mb-title">Get Personalised 1:1 Guidance from Industry Mentors</h2>
            <p className="mb-text">Not sure which course fits you? Talk to a mentor about your goals, the right course and career options.</p>
          </div>
          <button type="button" className="mb-btn" onClick={() => setOpen(true)}>
            Enquire Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      {open && <EnquiryLeadPopup onClose={() => setOpen(false)} source="Homepage mentor band" />}
    </section>
  );
}
