"use client";
import React, { useEffect, useRef, useState } from "react";
import { isChristmasSeason } from "@/config/christmas";
import "./christmas.css";

// Turns true after mount when the season is active; re-checks every minute
// so the decor turns itself off at the end date without a reload.
export function useChristmasSeason(): boolean {
   const [on, setOn] = useState(false);
   useEffect(() => {
      const check = () => setOn(isChristmasSeason());
      check();
      const id = window.setInterval(check, 60000);
      return () => window.clearInterval(id);
   }, []);
   return on;
}

// Falling snow over the whole page. Ignores clicks, skipped for reduced motion.
export const ChristmasSnow: React.FC = () => {
   const on = useChristmasSeason();
   const ref = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      if (!on || !ref.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const canvas = ref.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let w = 0;
      let h = 0;
      const resize = () => {
         w = canvas.width = window.innerWidth;
         h = canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      const count = Math.min(140, Math.floor(window.innerWidth / 10));
      const flakes = Array.from({ length: count }, () => ({
         x: Math.random() * w,
         y: Math.random() * h,
         r: 0.6 + Math.random() * 1.3,
         speed: 0.6 + Math.random() * 1.2,
         drift: (Math.random() - 0.5) * 0.5,
         phase: Math.random() * Math.PI * 2,
      }));

      let t = 0;
      let raf = 0;
      const draw = () => {
         ctx.clearRect(0, 0, w, h);
         ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
         ctx.beginPath();
         for (const f of flakes) {
            ctx.moveTo(f.x + f.r, f.y);
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
         }
         ctx.fill();
         for (const f of flakes) {
            f.y += f.speed;
            f.x += f.drift + Math.sin(t + f.phase) * 0.4;
            if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
            if (f.x > w + 4) f.x = -4;
            if (f.x < -4) f.x = w + 4;
         }
         t += 0.01;
         raf = requestAnimationFrame(draw);
      };
      draw();

      return () => {
         cancelAnimationFrame(raf);
         window.removeEventListener("resize", resize);
      };
   }, [on]);

   if (!on) return null;
   return <canvas ref={ref} className="xmas-snow" aria-hidden="true" />;
};

// Santa hat: on the girl's head in the hero picture, or small on the logo.
export const ChristmasHat: React.FC<{ variant?: "hero" | "logo" }> = ({ variant = "hero" }) => {
   const on = useChristmasSeason();
   if (!on) return null;
   return (
      <svg className={`xmas-hat xmas-hat--${variant}`} viewBox="0 0 120 90" aria-hidden="true">
         <path d="M18 70 C40 10, 78 -6, 112 30 C96 40, 88 52, 92 70 Z" fill="#d7262e" />
         <path d="M70 26 C86 30, 92 46, 92 70" fill="none" stroke="#b81d24" strokeWidth="3" />
         <circle cx="110" cy="30" r="10" fill="#ffffff" />
         <rect x="10" y="66" width="92" height="20" rx="10" fill="#ffffff" />
      </svg>
   );
};

// Animated festive greeting above the hero title.
export const ChristmasWish: React.FC = () => {
   const on = useChristmasSeason();
   if (!on) return null;
   return (
      <p className="xmas-wish" aria-label="Merry Christmas and Happy New Year">
         <span>Merry Christmas</span>
         <span className="xmas-wish__sub">&amp; Happy New Year</span>
      </p>
   );
};
