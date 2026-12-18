// Shared browser state for the lead popups (brochure + auto enquiry).

const SUBMITTED_KEY = "adsshala_lead_submitted_at";
const SUBMITTED_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

/** Call after any successful brochure/enquiry popup submission. */
export function markLeadSubmitted() {
  try {
    localStorage.setItem(SUBMITTED_KEY, String(Date.now()));
  } catch {
    /* storage blocked: ignore */
  }
}

/** True if this browser submitted a lead form in the last 30 days. */
export function hasRecentLead(): boolean {
  try {
    const at = Number(localStorage.getItem(SUBMITTED_KEY));
    return Boolean(at) && Date.now() - at < SUBMITTED_TTL_MS;
  } catch {
    return false;
  }
}

/** Marks that a lead popup is on screen, so the auto popup never stacks on top of it. */
export function setLeadPopupOpen(open: boolean) {
  if (typeof document === "undefined") return;
  if (open) document.body.dataset.leadPopup = "open";
  else delete document.body.dataset.leadPopup;
}

export function isLeadPopupOpen(): boolean {
  return typeof document !== "undefined" && document.body.dataset.leadPopup === "open";
}
