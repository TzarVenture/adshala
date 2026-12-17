"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import LeadPopupShell from "./LeadPopupShell";
import LeadForm, { type LeadFormData } from "./LeadForm";
import { hasRecentLead, isLeadPopupOpen, markLeadSubmitted } from "./leadState";

// Timing agreed 17 Dec 2026: first after 15s, then 25s after each close,
// at most 4 times per visit, never again once the visitor submits.
const FIRST_DELAY_MS = 15_000;
const REPEAT_DELAY_MS = 25_000;
const MAX_SHOWS_PER_VISIT = 4;
const RETRY_WHEN_BUSY_MS = 5_000;
const SHOWN_KEY = "adsshala_auto_popup_shown";

// Pages with their own forms, logged-in areas and template demo pages.
const EXCLUDED_PREFIXES = [
  "/student-", "/instructor-", "/login", "/registration", "/check-out", "/cart",
  "/lesson", "/digital-marketing-webinar", "/shop", "/wishlist", "/home-",
];

const IMAGE = { src: "/images/popups/enquiry-popup.webp", alt: "Admissions open at Adsshala: learn the skills companies hire for", width: 900, height: 972 };

function shownCount(): number {
  try { return Number(sessionStorage.getItem(SHOWN_KEY)) || 0; } catch { return MAX_SHOWS_PER_VISIT; }
}
function bumpShownCount() {
  try { sessionStorage.setItem(SHOWN_KEY, String(shownCount() + 1)); } catch { /* ignore */ }
}

export default function AutoEnquiryPopup() {
  const pathname = usePathname() || "/";
  const excluded = EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p));

  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };

  const schedule = useCallback((delay: number) => {
    clear();
    if (shownCount() >= MAX_SHOWS_PER_VISIT || hasRecentLead()) return;
    timer.current = setTimeout(function tick() {
      if (hasRecentLead()) return;
      if (isLeadPopupOpen() || document.hidden) {
        timer.current = setTimeout(tick, RETRY_WHEN_BUSY_MS);
        return;
      }
      bumpShownCount();
      setError("");
      setOpen(true);
    }, delay);
  }, []);

  // Start (or resume) the countdown on allowed pages; pause on excluded ones.
  useEffect(() => {
    if (excluded || open || done) { clear(); return; }
    schedule(shownCount() === 0 ? FIRST_DELAY_MS : REPEAT_DELAY_MS);
    return clear;
  }, [excluded, open, done, schedule]);

  const handleClose = () => setOpen(false); // the effect above schedules the next showing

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
          city: "",
          message: "Auto enquiry popup",
        }),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      markLeadSubmitted();
      setDone(true);
    } catch (err) {
      console.error("[AutoEnquiryPopup] submit failed", err);
      setError("Could not send. Try again or call +91 7760775875.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open || excluded) return null;

  return (
    <LeadPopupShell onClose={handleClose} image={IMAGE} titleId="auto-enquiry-title">
      {done ? (
        <div className="lead-popup__done">
          <span className="lead-popup__done-icon"><i className="fas fa-check" aria-hidden="true"></i></span>
          <h3 id="auto-enquiry-title" className="lead-popup__title">Thank you</h3>
          <p className="lead-popup__text">Our admissions team will call you shortly about your course.</p>
          <button type="button" onClick={handleClose} className="btn btn-two">Close</button>
        </div>
      ) : (
        <>
          <p className="lead-popup__eyebrow">Admissions open</p>
          <h3 id="auto-enquiry-title" className="lead-popup__title">Talk to a Counsellor</h3>
          {error
            ? <p className="lead-popup__text lead-popup__text--error" role="alert">{error}</p>
            : <p className="lead-popup__text">Get course, fee and batch details on a call.</p>}
          <LeadForm
            idPrefix="auto-enquiry"
            submitLabel="Request a Call Back"
            submitting={submitting}
            onSubmit={onSubmit}
          />
        </>
      )}
    </LeadPopupShell>
  );
}
