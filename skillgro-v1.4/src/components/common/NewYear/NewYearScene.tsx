"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { startFireworks } from "./fireworks";
import { MIDNIGHT, OPEN_ATTR, timeToGo } from "./newYearClock";
import { Skyline, StillFireworks } from "./NewYearSkyline";
import { LAND_AT, display } from "./newYearStyles";
import { HappyText } from "./NewYearText";

/** countdown: before midnight, on load. strike: 3, 2, 1. happy: 1 January. */
export type Phase = "countdown" | "strike" | "happy";

export interface NewYearSceneProps {
  phase: Phase;
  leaving: boolean;
  now: () => number;
  onClose: () => void;
}

const PALETTES = [
  ["#FFC224", "#FFD36B", "#F7F5EC"],
  ["#FFC224", "#FFD569", "#FFE9B8"],
  ["#BFE8D6", "#8AD3B4", "#F7F5EC"],
  ["#F7F5EC", "#FFFFFF", "#FFD36B"],
];

// A big opening, then a shell now and then: the overlay stays up all day.
const showRate = (s: number) => (s < 10 ? 4 : s < 20 ? 1.5 : 0.4);

const LABELS: Record<Phase, string> = {
  countdown: "Welcoming the New Year",
  strike: "Counting down to 2027",
  happy: "Happy New Year 2027",
};

export default function NewYearScene({ phase, leaving, now, onClose }: NewYearSceneProps) {
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // On a page load the cover is already up; at midnight the scene fades in over the page.
  const [fadeIn] = useState(() => !document.documentElement.hasAttribute("data-ny"));
  const [time, setTime] = useState(now);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const digitRef = useRef<HTMLSpanElement>(null);
  const skyRef = useRef<HTMLCanvasElement>(null);
  const waterRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<((x: number, y: number) => void) | null>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.removeAttribute("data-ny");
    root.setAttribute(OPEN_ATTR, "");
    return () => root.removeAttribute(OPEN_ATTR);
  }, []);

  // Hold the page still and keep the keyboard inside, then hand both back.
  useEffect(() => {
    if (leaving) return;
    const root = document.documentElement;
    const before = document.activeElement as HTMLElement | null;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    rootRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = overflow;
      if (before && before !== document.body && before.isConnected) before.focus({ preventScroll: true });
      else rootRef.current?.blur();
    };
  }, [leaving]);

  useEffect(() => {
    if (leaving) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && phase === "countdown") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "Tab") {
        e.preventDefault();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [leaving, phase, onClose]);

  useEffect(() => {
    if (phase === "happy") return;
    const tick = window.setInterval(() => setTime(now()), 200);
    return () => window.clearInterval(tick);
  }, [phase, now]);

  // Fireworks behind the city, mirrored small and soft in the water.
  useEffect(() => {
    const sky = skyRef.current;
    if (reduced || !sky || phase === "strike") return;
    const water = waterRef.current;
    const mirror = water?.getContext("2d");
    if (water) {
      water.width = 240;
      water.height = 80;
    }
    return startFireworks(sky, 1.1, {
      palettes: PALETTES,
      maxDpr: window.innerWidth < 768 ? 1.5 : 2,
      intensityAt: phase === "happy" ? showRate : undefined,
      onReady: (burst) => {
        burstRef.current = burst;
        if (phase !== "happy") return;
        const { innerWidth: w, innerHeight: h } = window;
        // Clear of the words: beside them on wide screens, above and below on narrow ones
        const spots = w < 768 ? [[0.5, 0.07], [0.2, 0.52], [0.8, 0.48]] : [[0.5, 0.2], [0.2, 0.3], [0.8, 0.26]];
        spots.forEach(([x, y]) => burst(w * x, h * y));
      },
      onFrame: (canvas) => {
        if (!mirror || !water) return;
        mirror.setTransform(1, 0, 0, -1, 0, water.height);
        mirror.clearRect(0, 0, water.width, water.height);
        mirror.drawImage(canvas, 0, 0, canvas.width, canvas.height * 0.8, 0, 0, water.width, water.height);
      },
    });
  }, [phase, reduced]);

  // A shell goes off behind the 7 as it lands.
  useEffect(() => {
    if (phase !== "countdown" || reduced) return;
    const timer = window.setTimeout(() => {
      const box = digitRef.current?.getBoundingClientRect();
      if (box) burstRef.current?.(box.left + box.width / 2, box.top + box.height / 2);
    }, LAND_AT);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  const left = MIDNIGHT - time;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={LABELS[phase]}
      tabIndex={-1}
      className={`ny ${display.variable} ny--${phase}${fadeIn ? " ny--fade-in" : ""}${leaving ? " ny--leaving" : ""}${reduced ? " ny--reduced" : ""}`}
    >
      {reduced ? <StillFireworks /> : <canvas ref={skyRef} className="ny-sky" aria-hidden="true" />}

      <div className="ny-water" aria-hidden="true">
        <canvas ref={waterRef} />
      </div>
      <Skyline view="wide" />
      <Skyline view="tall" />

      <div className="ny-text">
        {phase === "countdown" && (
          <>
            <p className="ny-title">Welcoming the New Year</p>
            <p className="ny-year" aria-hidden="true">
              202
              <span ref={digitRef} className="ny-roll">
                <span className="ny-roll__strip">
                  <span>6</span>
                  <span>7</span>
                </span>
              </span>
            </p>
            <p className="ny-soon">2027 is almost here</p>
            <p className="ny-left" role="timer">{timeToGo(left)}</p>
          </>
        )}
        {phase === "strike" && (
          <p className="ny-year ny-strike" role="timer" key={Math.ceil(left / 1000)}>
            {Math.min(3, Math.max(1, Math.ceil(left / 1000)))}
          </p>
        )}
        {phase === "happy" && <HappyText />}
      </div>

      {phase === "countdown" && (
        <button ref={buttonRef} type="button" className="ny-skip" onClick={onClose}>
          Skip
        </button>
      )}
    </div>
  );
}
