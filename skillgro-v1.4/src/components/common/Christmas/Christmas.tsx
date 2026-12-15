"use client";
import React, { useEffect, useId, useRef, useState } from "react";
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
// Drawn with soft shading and a fur texture so it reads as a real hat.
export const ChristmasHat: React.FC<{ variant?: "hero" | "logo" }> = ({ variant = "hero" }) => {
   const on = useChristmasSeason();
   const id = useId().replace(/:/g, "");
   if (!on) return null;
   const red = `xr-${id}`;
   const fur = `xf-${id}`;
   const fuzz = `xz-${id}`;
   return (
      <svg className={`xmas-hat xmas-hat--${variant}`} viewBox="0 0 200 150" aria-hidden="true">
         <defs>
            <radialGradient id={red} cx="38%" cy="30%" r="80%">
               <stop offset="0" stopColor="#e8413b" />
               <stop offset="0.55" stopColor="#c4211f" />
               <stop offset="1" stopColor="#7d0f10" />
            </radialGradient>
            <radialGradient id={fur} cx="40%" cy="30%" r="85%">
               <stop offset="0" stopColor="#ffffff" />
               <stop offset="0.65" stopColor="#f2f0ee" />
               <stop offset="1" stopColor="#c9c5c1" />
            </radialGradient>
            <filter id={fuzz} x="-10%" y="-20%" width="120%" height="140%">
               <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="noise" />
               <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
            </filter>
         </defs>
         {/* body with the tip flopping to the right */}
         <path
            d="M22 108 C28 68 60 26 108 16 C140 10 168 26 180 60 L171 68 C160 57 151 63 149 78 C148 90 152 100 158 108 Z"
            fill={`url(#${red})`}
         />
         {/* fold shadow and soft highlight */}
         <path d="M108 16 C134 22 152 42 150 74 C145 56 134 38 108 16 Z" fill="#5e0a0b" opacity="0.45" />
         <path d="M40 102 C46 72 70 42 100 26 C78 46 60 72 54 102 Z" fill="#ffffff" opacity="0.14" />
         {/* fur brim */}
         <path
            d="M8 104 C60 90 122 90 176 104 C180 112 178 124 172 131 C120 118 62 118 12 131 C5 123 4 112 8 104 Z"
            fill={`url(#${fur})`}
            filter={`url(#${fuzz})`}
         />
         {/* pompom swings a little on its own */}
         <g className="xmas-hat__pom">
            <circle cx="178" cy="76" r="15" fill={`url(#${fur})`} filter={`url(#${fuzz})`} />
         </g>
      </svg>
   );
};
