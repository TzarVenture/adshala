"use client";

import { useState } from "react";
import LeadPopupShell from "./LeadPopupShell";
import LeadForm, { type LeadFormData } from "./LeadForm";
import { markLeadSubmitted } from "./leadState";

const IMAGE = { src: "/images/popups/enquiry-popup.webp", alt: "Admissions open at Adsshala: learn the skills companies hire for", width: 900, height: 972 };

interface EnquiryLeadPopupProps {
  onClose: () => void;
  /** Called once the enquiry is saved. */
  onSubmitted?: () => void;
  defaultCourse?: string;
  /** Saved with the lead so the team knows which button it came from. */
  source: string;
}

/** Call-back enquiry popup: image + the shared enquiry fields. Saves to /api/enquire. */
export default function EnquiryLeadPopup({ onClose, onSubmitted, defaultCourse, source }: EnquiryLeadPopupProps) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data: LeadFormData) => {
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name.trim(),
          phone: data.phone,
          email: data.email.trim(),
          program: data.course,
          city: (data.city ?? "").trim(),
          message: (data.message ?? "").trim(),
          leadSource: source,
        }),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      markLeadSubmitted();
      setDone(true);
      onSubmitted?.();
    } catch (err) {
      console.error("[EnquiryLeadPopup] submit failed", err);
      setError("Could not send. Try again or call +91 7760775875.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LeadPopupShell onClose={onClose} image={IMAGE} titleId="enquiry-lead-title">
      {done ? (
        <div className="lead-popup__done">
          <span className="lead-popup__done-icon"><i className="fas fa-check" aria-hidden="true"></i></span>
          <h3 id="enquiry-lead-title" className="lead-popup__title">Thank you</h3>
          <p className="lead-popup__text">Our admissions team will call you shortly about your course.</p>
          <button type="button" onClick={onClose} className="btn btn-two">Close</button>
        </div>
      ) : (
        <>
          <p className="lead-popup__eyebrow">Admissions open</p>
          <h3 id="enquiry-lead-title" className="lead-popup__title">Talk to a Counsellor</h3>
          {error
            ? <p className="lead-popup__text lead-popup__text--error" role="alert">{error}</p>
            : <p className="lead-popup__text">Get course, fee and batch details on a call.</p>}
          <LeadForm
            idPrefix="enquiry-lead"
            defaultCourse={defaultCourse}
            submitLabel="Request a Call Back"
            withCityAndMessage
            submitting={submitting}
            onSubmit={onSubmit}
          />
        </>
      )}
    </LeadPopupShell>
  );
}
