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

// Falling snow over the whole page: thin six-armed flakes (like the ❄ symbol) mixed with tiny
// round specks, drawn once to small sprites and then just moved and rotated each frame. Bigger
// flakes fall faster (nearer), smaller ones are fainter (further). Ignores clicks; skipped for
// reduced motion; pauses while the tab is hidden.

/** A ❄-style flake centred on (0,0): six straight arms, each with two pairs of V twigs. */
function drawCrystal(ctx: CanvasRenderingContext2D, r: number) {
   ctx.beginPath();
   for (let arm = 0; arm < 6; arm++) {
      const a = (arm * Math.PI) / 3;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const pt = (x: number, y: number) => [x * cos - y * sin, x * sin + y * cos] as const;
      const seg = (x1: number, y1: number, x2: number, y2: number) => {
         const [ax, ay] = pt(x1, y1);
         const [bx, by] = pt(x2, y2);
         ctx.moveTo(ax, ay);
         ctx.lineTo(bx, by);
      };
      seg(0, 0, 0, -r);
      // twigs angle out toward the tip, like a real dendrite
      seg(0, -r * 0.5, -r * 0.26, -r * 0.76);
      seg(0, -r * 0.5, r * 0.26, -r * 0.76);
      seg(0, -r * 0.24, -r * 0.16, -r * 0.4);
      seg(0, -r * 0.24, r * 0.16, -r * 0.4);
   }
   ctx.stroke();
}

/** Pre-render one flake: thin white lines with a faint shadow so it still shows on white. */
function makeSprite(size: number, dpr: number): HTMLCanvasElement {
   const c = document.createElement("canvas");
   const px = Math.ceil(size * dpr);
   c.width = c.height = px;
   const g = c.getContext("2d")!;
   g.scale(dpr, dpr);
   g.translate(size / 2, size / 2);
   g.lineCap = "round";
   g.strokeStyle = "#ffffff";
   g.lineWidth = Math.max(1, size / 16);
   g.shadowColor = "rgba(20, 45, 70, 0.35)";
   g.shadowBlur = 2;
   drawCrystal(g, size / 2 - 2);
   return c;
}

export const ChristmasSnow: React.FC = () => {
   const on = useChristmasSeason();
   const ref = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      if (!on || !ref.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const canvas = ref.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let w = 0;
      let h = 0;
      const resize = () => {
         w = window.innerWidth;
         h = window.innerHeight;
         canvas.width = Math.round(w * dpr);
         canvas.height = Math.round(h * dpr);
         ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      // Depth layers: far (small, faint, slow), mid, near (large). About a third are tiny specks.
      const SIZES = [10, 16, 24];
      const sprites = SIZES.map((sz) => makeSprite(sz, dpr));
      const count = Math.round(Math.min(80, Math.max(28, w / 20)));
      const make = (spreadY: boolean) => {
         const layer = Math.random() < 0.5 ? 0 : Math.random() < 0.75 ? 1 : 2;
         return {
            layer,
            speck: Math.random() < 0.35,
            x: Math.random() * w,
            y: spreadY ? Math.random() * h : -SIZES[layer],
            speed: [0.35, 0.6, 0.9][layer] * (0.8 + Math.random() * 0.4),
            sway: 0.3 + Math.random() * 0.5,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.01,
            alpha: [0.55, 0.8, 0.95][layer],
         };
      };
      const flakes = Array.from({ length: count }, () => make(true));

      let raf = 0;
      let last = performance.now();
      const draw = (now: number) => {
         const dt = Math.min(3, (now - last) / 16.67); // frame-rate independent
         last = now;
         ctx.clearRect(0, 0, w, h);
         for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            f.phase += 0.012 * dt;
            f.y += f.speed * dt;
            f.x += Math.sin(f.phase) * f.sway * dt * 0.6;
            f.rot += f.spin * dt;
            const size = SIZES[f.layer];
            if (f.y > h + size) flakes[i] = make(false);
            ctx.globalAlpha = f.alpha;
            ctx.save();
            ctx.translate(f.x, f.y);
            ctx.rotate(f.rot);
            if (f.speck) {
               ctx.fillStyle = "#ffffff";
               ctx.beginPath();
               ctx.arc(0, 0, 1 + f.layer * 0.6, 0, Math.PI * 2);
               ctx.fill();
            } else {
               ctx.drawImage(sprites[f.layer], -size / 2, -size / 2, size, size);
            }
            ctx.restore();
         }
         ctx.globalAlpha = 1;
         raf = requestAnimationFrame(draw);
      };
      const onVisibility = () => {
         cancelAnimationFrame(raf);
         if (!document.hidden) {
            last = performance.now();
            raf = requestAnimationFrame(draw);
         }
      };
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(draw);

      return () => {
         cancelAnimationFrame(raf);
         window.removeEventListener("resize", resize);
         document.removeEventListener("visibilitychange", onVisibility);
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
