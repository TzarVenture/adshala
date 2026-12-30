"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import EnquiryLeadPopup from "./EnquiryLeadPopup";
import { hasRecentLead, isLeadPopupOpen } from "./leadState";
import { isNewYearOpen } from "@/components/common/NewYear/newYearClock";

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
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };

  const schedule = useCallback((delay: number) => {
    clear();
    if (shownCount() >= MAX_SHOWS_PER_VISIT || hasRecentLead()) return;
    timer.current = setTimeout(function tick() {
      if (hasRecentLead()) return;
      if (isLeadPopupOpen() || isNewYearOpen() || document.hidden) {
        timer.current = setTimeout(tick, RETRY_WHEN_BUSY_MS);
        return;
      }
      bumpShownCount();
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

  if (!open || excluded) return null;

  return (
    <EnquiryLeadPopup
      onClose={handleClose}
      onSubmitted={() => setDone(true)}
      source="Auto enquiry popup"
    />
  );
}
