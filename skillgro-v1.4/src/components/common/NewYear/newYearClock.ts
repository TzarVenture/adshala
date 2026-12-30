/*
 * New Year 2027: when each overlay shows. Everything is measured against fixed
 * instants and decided in the browser, because the pages are statically cached.
 * Shared by the boot script (runs before first paint) and the NewYear component.
 *
 * Preview at any time with ?newyear=
 *   countdown   the countdown shown on load before midnight
 *   midnight    the page as normal, then 3, 2, 1 and the finale about 8 seconds in
 *   happy       the 1 January overlay
 *   <ISO time>  behave exactly as at that time, e.g. 2026-12-31T19:00+05:30
 */

/** 1 January 2027, 00:00 IST */
export const MIDNIGHT = Date.UTC(2026, 11, 31, 18, 30);
/** 2 January 2027, 00:00 IST */
export const END = MIDNIGHT + 24 * 60 * 60 * 1000;
/** "3, 2, 1" before midnight */
export const STRIKE = MIDNIGHT - 3000;

/** Fade out into the site */
export const FADE_MS = 600;

export const SEEN_COUNTDOWN = "adsshala-ny27-countdown-seen";

// Registration and payment, sign-in, and the student and instructor areas
const SKIP_ROUTES = "^/(student-|instructor-|login|registration|lesson)";
export const isSkippedRoute = (pathname: string) => new RegExp(SKIP_ROUTES).test(pathname);

/** Set on <html> while an overlay is on screen, so the enquiry popup waits its turn. */
export const OPEN_ATTR = "data-ny-open";
export const isNewYearOpen = () =>
  document.documentElement.hasAttribute("data-ny") || document.documentElement.hasAttribute(OPEN_ATTR);

/** Set on window by the boot script. If it is missing the overlays never show. */
export interface NewYearBoot {
  /** Added to the real time; 0 unless previewing. */
  offset: number;
  /** Previewing by name: ignore and don't record what this session has seen. */
  forced: boolean;
  /** Previewing the midnight switch: don't open the countdown on load. */
  skipCountdown: boolean;
  /** The cover timed out or was skipped before the overlay was ready. */
  expired: boolean;
}

/** If the scripts never arrive, uncover the page after this long. */
const COVER_MS = 10000;

export const NEW_YEAR_BOOT = `(function(){try{
var M=${MIDNIGHT},E=${END},n=Date.now(),p=new URLSearchParams(location.search).get("newyear"),t=n,f=false,k=false;
if(p==="countdown"){f=true;if(n>=${STRIKE})t=M-5*36e5-6e4;}
else if(p==="midnight"){f=k=true;t=M-11000;}
else if(p==="happy"){f=true;t=M+36e5;}
else if(p){var d=Date.parse(p.replace(" ","+"));if(!isNaN(d))t=d;}
var b=window.__adsshalaNewYear={offset:t-n,forced:f,skipCountdown:k,expired:false};
if(new RegExp(${JSON.stringify(SKIP_ROUTES)}).test(location.pathname))return;
var s=function(key){try{return!f&&sessionStorage.getItem(key)==="1"}catch(e){return false}};
if((t<M&&!k&&!s("${SEEN_COUNTDOWN}"))||(t>=M&&t<E)){
var h=document.documentElement;h.setAttribute("data-ny",t<M?"countdown":"happy");
if(t<M){var u=function(v,w){return v+" "+w+(v===1?"":"s")},l=Math.max(1,Math.ceil((M-t)/1000)),m=Math.floor(l/60);
document.getElementById("ny-cover-left").textContent=(l>=86400?u(Math.floor(l/86400),"day"):l>=3600?u(Math.floor(l/3600),"hour"):m?u(m,"minute"):u(l,"second"))+" to go";
document.getElementById("ny-cover-skip").onclick=function(){b.expired=true;h.removeAttribute("data-ny");if(!f)try{sessionStorage.setItem("${SEEN_COUNTDOWN}","1")}catch(e){}};}
setTimeout(function(){if(h.hasAttribute("data-ny")){b.expired=true;h.removeAttribute("data-ny")}},${COVER_MS});}
}catch(e){}})();`;

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

/** "1 day to go", then "5 hours to go", then "12 minutes 5 seconds to go" in the last hour. */
export function timeToGo(ms: number) {
  const s = Math.max(1, Math.ceil(ms / 1000));
  if (s >= 86400) return `${plural(Math.floor(s / 86400), "day")} to go`;
  if (s >= 3600) return `${plural(Math.floor(s / 3600), "hour")} to go`;
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${[m ? plural(m, "minute") : "", rest || !m ? plural(rest, "second") : ""].filter(Boolean).join(" ")} to go`;
}
