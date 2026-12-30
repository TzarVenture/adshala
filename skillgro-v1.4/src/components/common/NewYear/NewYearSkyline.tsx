import React from "react";

/*
 * The Mumbai waterfront, drawn for the New Year overlay: Gateway of India, the
 * Bandra-Worli Sea Link, the Rajabai Clock Tower and CSMT.
 * Each landmark is drawn around x = 0 with the waterline at y = 0.
 * `.ny-on` marks lights that come on at midnight.
 */
const GOLD = "#FFC224";
const MINT = "#BFE8D6";
const PAPER = "#F7F5EC";
const BODY = "#0B2119";
const EDGE = "#285A48";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const noise = (i: number, k: number) => {
  const v = Math.sin(i * 91.17 + k * 47.31) * 24634.6345;
  return v - Math.floor(v);
};

function Gateway() {
  const arch = (cx: number, w: number, spring: number, top: number) =>
    `M${cx - w},-8 V${-spring} C${cx - w},${-spring - (top - spring) * 0.6} ${cx - w * 0.35},${-top + 3} ${cx},${-top} C${cx + w * 0.35},${-top + 3} ${cx + w},${-spring - (top - spring) * 0.6} ${cx + w},${-spring} V-8 Z`;
  const turret = (x: number, h: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <path d={`M-6,-8 V${-h} H6 V-8`} fill={BODY} />
      <path d={`M-8,${-h} H8 M-6,${-h * 0.72} H6 M-6,${-h * 0.42} H6`} />
      <path d={`M-7,${-h} C-9,${-h - 9} -3,${-h - 13} 0,${-h - 17} C3,${-h - 13} 9,${-h - 9} 7,${-h} Z M0,${-h - 17} V${-h - 24}`} fill={BODY} />
    </g>
  );
  return (
    <g stroke={GOLD} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M-86,-8 V-88 H-40 V-104 H40 V-88 H86 V-8 Z" fill={BODY} />
      <path d="M-86,-80 H-40 M40,-80 H86 M-40,-96 H40 M-86,-74 H-40 M40,-74 H86" strokeWidth="1" />
      {/* carved screens above the side arches */}
      <path d={range(6).map((i) => `M${-82 + i * 7},-88 v-6 M${47 + i * 7},-88 v-6`).join(" ")} strokeWidth="1" />
      <path className="ny-on" d={`${arch(0, 21, 46, 82)} ${arch(-63, 12, 34, 58)} ${arch(63, 12, 34, 58)}`} fill={GOLD} stroke="none" />
      <path d={`${arch(0, 21, 46, 82)} ${arch(-63, 12, 34, 58)} ${arch(63, 12, 34, 58)}`} />
      <path d={`${arch(0, 27, 48, 90)}`} strokeWidth="1" />
      {[-86, -40, 40, 86].map((x) => turret(x, Math.abs(x) === 40 ? 116 : 96))}
      <path d="M-98,-8 H98 V-4 H-98 Z M-106,-4 H106 V0 H-106 Z" fill={BODY} />
    </g>
  );
}

function Pylon({ x, reach }: { x: number; reach: number }) {
  return (
    <g transform={`translate(${x} 0)`} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path
        d={range(11).map((i) => `M0,${-192 + i * 7} L${-reach + i * reach * 0.085},-34 M0,${-192 + i * 7} L${reach - i * reach * 0.085},-34`).join(" ")}
        stroke={PAPER} strokeOpacity="0.6" strokeWidth="0.9"
      />
      <path d="M-15,0 L-19,-36 L-3,-122 V-204 H3 V-122 L19,-36 L15,0 H8 L11,-36 L0,-104 L-11,-36 L-8,0 Z" fill={BODY} stroke={GOLD} strokeWidth="1.6" />
      <circle className="ny-on" cx="0" cy="-209" r="2.6" fill={GOLD} />
    </g>
  );
}

function Deck({ from, to }: { from: number; to: number }) {
  const n = Math.floor((to - from) / 34);
  return (
    <g>
      <path d={range(n).map((i) => `M${from + 17 + i * 34},-28 V0`).join(" ")} stroke={GOLD} strokeOpacity="0.55" strokeWidth="2" />
      <path d={`M${from},-34 H${to} V-28 H${from} Z`} fill={BODY} stroke={GOLD} strokeWidth="1.4" />
      <g className="ny-on" fill={PAPER}>
        {range(Math.floor((to - from) / 17)).map((i) => <circle key={i} cx={from + 9 + i * 17} cy="-37" r="1.4" />)}
      </g>
    </g>
  );
}

/** Pointed arch from `base` up to `top`, centred on cx. */
const pointed = (cx: number, w: number, base: number, top: number) => {
  const spring = base + (top - base) * 0.55;
  return `M${cx - w},${-base} V${-spring} Q${cx - w},${-(top - 3)} ${cx},${-top} Q${cx + w},${-(top - 3)} ${cx + w},${-spring} V${-base} Z`;
};

/** Mumbai University's clock tower. The hands light up at twelve. */
function RajabaiTower() {
  const lancets = [-13, 0, 13].flatMap((x) => [pointed(x, 4, 80, 112), pointed(x, 4, 128, 160), pointed(x, 4, 174, 200)]).join(" ");
  const wings = [-52, 52].map((x) => pointed(x, 7, 8, 30)).join(" ");
  const pinnacle = (x: number, y: number, h: number) => `M${x - 4},${-y} V${-(y + h * 0.5)} L${x},${-(y + h)} L${x + 4},${-(y + h * 0.5)} V${-y} Z`;
  return (
    <g stroke={GOLD} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M-66,-4 V-42 H66 V-4 Z" fill={BODY} />
      <path d={wings} />
      <path className="ny-on" d={wings} fill={GOLD} stroke="none" />
      <path d="M-34,-4 V-72 H34 V-4 Z" fill={BODY} />
      <path d={pointed(0, 13, 4, 52)} />
      <path className="ny-on" d={pointed(0, 13, 4, 52)} fill={GOLD} stroke="none" />
      {/* shaft */}
      <path d="M-25,-72 V-208 H25 V-72 Z" fill={BODY} />
      <path d="M-28,-120 H28 M-28,-167 H28" strokeWidth="1.2" />
      <path d={lancets} strokeWidth="1" />
      <path className="ny-on" d={lancets} fill={GOLD} fillOpacity="0.85" stroke="none" />
      {/* clock stage */}
      <path d="M-29,-208 V-262 H29 V-208 Z" fill={BODY} />
      <path d={`${pinnacle(-25, 262, 28)} ${pinnacle(25, 262, 28)}`} fill={BODY} />
      <circle cx="0" cy="-235" r="19" />
      <circle className="ny-on" cx="0" cy="-235" r="16.5" fill={PAPER} stroke="none" />
      <path className="ny-on" d="M0,-235 V-249 M0,-235 V-245" stroke={BODY} strokeWidth="2.4" />
      {/* lantern and spire */}
      <path d="M-17,-262 V-304 H17 V-262 Z" fill={BODY} />
      <path d={[-8, 8].map((x) => pointed(x, 4, 268, 297)).join(" ")} strokeWidth="1" />
      <path className="ny-on" d={[-8, 8].map((x) => pointed(x, 4, 268, 297)).join(" ")} fill={GOLD} stroke="none" />
      <path d={`${pinnacle(-15, 304, 18)} ${pinnacle(15, 304, 18)}`} fill={BODY} />
      <path d="M-12,-304 L0,-364 L12,-304 Z M0,-364 V-376" fill={BODY} />
      <circle className="ny-on" cx="0" cy="-378" r="2.6" fill={PAPER} stroke="none" />
      <path d="M-74,-4 H74 V0 H-74 Z" fill={BODY} />
    </g>
  );
}

/** Chhatrapati Shivaji Maharaj Terminus: domed centre, long arcaded wings, gabled ends. */
function Terminus() {
  const both = (f: (s: number) => string) => `${f(-1)} ${f(1)}`;
  const arcade = both((s) => range(4).flatMap((i) => [pointed(s * (43 + i * 12), 4, 8, 32), pointed(s * (43 + i * 12), 3.4, 42, 60)]).join(" "));
  const ends = both((s) => [pointed(s * 104, 9, 8, 40), pointed(s * 104, 5, 54, 78)].join(" "));
  const turret = (x: number, y: number) => (
    <g key={x} transform={`translate(${x} ${-y})`}>
      <path d="M-5,0 V-20 H5 V0" fill={BODY} />
      <path d="M-6,-20 C-7,-28 -2,-31 0,-36 C2,-31 7,-28 6,-20 Z M0,-36 V-43" fill={BODY} />
    </g>
  );
  return (
    <g stroke={GOLD} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M-90,-4 V-70 H90 V-4 Z" fill={BODY} />
      <path d="M-90,-38 H90 M-90,-65 H90" strokeWidth="1" />
      <path d={both((s) => `M${s * 88},-4 V-86 L${s * 104},-108 L${s * 120},-86 V-4 Z`)} fill={BODY} />
      <path d={`${arcade} ${ends}`} strokeWidth="1" />
      <path className="ny-on" d={`${arcade} ${ends}`} fill={GOLD} fillOpacity="0.85" stroke="none" />
      {[-120, -88, 88, 120].map((x) => turret(x, 80))}
      {/* centre block and clock gable */}
      <path d="M-33,-4 V-104 H33 V-4 Z" fill={BODY} />
      <path d="M-22,-104 L0,-124 L22,-104" fill={BODY} />
      <path d={pointed(0, 15, 4, 58)} />
      <path className="ny-on" d={pointed(0, 15, 4, 58)} fill={GOLD} stroke="none" />
      <circle cx="0" cy="-82" r="11" />
      <circle className="ny-on" cx="0" cy="-82" r="9" fill={PAPER} stroke="none" />
      {[-33, 33].map((x) => turret(x, 98))}
      {/* drum, ribbed dome and the figure of Progress */}
      <path d="M-24,-118 V-138 H24 V-118 Z" fill={BODY} />
      <path className="ny-on" d={range(5).map((i) => `M${-16 + i * 8},-123 V-133`).join(" ")} strokeWidth="2.6" />
      <path d="M-24,-138 C-25,-164 -12,-178 0,-186 C12,-178 25,-164 24,-138 Z" fill={BODY} stroke={PAPER} strokeWidth="1.7" />
      <path d="M-9,-138 C-10,-160 -5,-176 0,-186 C5,-176 10,-160 9,-138" stroke={PAPER} strokeOpacity="0.5" strokeWidth="1" />
      <path d="M-4,-186 H4 V-194 H-4 Z M0,-194 V-210 M0,-205 L6,-212" fill={BODY} />
      <circle className="ny-on" cx="6" cy="-213" r="2.4" fill={PAPER} stroke="none" />
      <path d="M-128,-4 H128 V0 H-128 Z" fill={BODY} />
    </g>
  );
}

/** Quiet buildings behind the landmarks. They run past both ends so wide screens have no gap. */
function Blocks({ from, to, max, seed }: { from: number; to: number; max: number; seed: number }) {
  const blocks: { x: number; w: number; h: number; i: number }[] = [];
  for (let x = from, i = seed; x < to; i++) {
    const w = 20 + noise(i, 1) * 24;
    blocks.push({ x, w, h: max * (0.3 + noise(i, 2) * 0.7), i });
    x += w + (noise(i, 3) > 0.75 ? 10 : 0);
  }
  return (
    <g>
      <path d={blocks.map((b) => `M${b.x.toFixed(1)},0 V${-b.h.toFixed(1)} h${b.w.toFixed(1)} V0`).join(" ")} fill="#081A13" stroke={EDGE} strokeWidth="1.4" />
      <path
        className="ny-on"
        d={blocks.flatMap((b) => range(5).filter((k) => noise(b.i, k + 5) > 0.35).map((k) => `M${(b.x + 5 + noise(b.i, k + 11) * (b.w - 12)).toFixed(1)},${-(8 + noise(b.i, k + 17) * (b.h - 16)).toFixed(1)} v-4`)).join(" ")}
        stroke={GOLD} strokeOpacity="0.8" strokeWidth="2.4"
      />
    </g>
  );
}

const VIEWS = {
  wide: { id: "ny-skyline-wide", width: 1600, height: 440 },
  tall: { id: "ny-skyline-tall", width: 760, height: 440 },
} as const;

/** The skyline and its reflection. `tall` packs the four landmarks together for narrow screens. */
export function Skyline({ view }: { view: keyof typeof VIEWS }) {
  const { id, width, height } = VIEWS[view];
  return (
    <div className={`ny-city ny-city--${view}`} aria-hidden="true">
      <svg className="ny-city__up" viewBox={`0 ${-height} ${width} ${height}`}>
        <g id={id}>
          {view === "wide" ? (
            <>
              <Blocks from={-900} to={2500} max={88} seed={1} />
              <Deck from={400} to={1030} />
              <Pylon x={560} reach={138} />
              <Pylon x={846} reach={138} />
              <g transform="translate(236 0) scale(1.2)"><Gateway /></g>
              <g transform="translate(1122 0)"><RajabaiTower /></g>
              <g transform="translate(1370 0) scale(1.1)"><Terminus /></g>
            </>
          ) : (
            <>
              <Blocks from={-120} to={880} max={92} seed={60} />
              <Deck from={196} to={450} />
              <Pylon x={330} reach={122} />
              <g transform="translate(116 0)"><Gateway /></g>
              <g transform="translate(496 0)"><RajabaiTower /></g>
              <g transform="translate(656 0) scale(0.76)"><Terminus /></g>
            </>
          )}
        </g>
      </svg>
      <svg className="ny-city__down" viewBox={`0 0 ${width} ${height}`}>
        <use href={`#${id}`} transform="scale(1 -1)" />
      </svg>
    </div>
  );
}

/** Drawn bursts for visitors who prefer reduced motion. */
export function StillFireworks() {
  const burst = (cx: number, cy: number, r: number, color: string) => (
    <path
      key={`${cx}-${cy}`}
      d={range(28).map((i) => {
        const a = (i / 28) * Math.PI * 2;
        const [x, y, out] = [Math.cos(a), Math.sin(a), r * (i % 2 ? 1 : 0.72)];
        return `M${(cx + x * r * 0.3).toFixed(1)},${(cy + y * r * 0.3).toFixed(1)} L${(cx + x * out).toFixed(1)},${(cy + y * out).toFixed(1)}`;
      }).join(" ")}
      stroke={color}
    />
  );
  return (
    <svg className="ny-still" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" strokeWidth="1.8" strokeLinecap="round" fill="none" aria-hidden="true">
      {burst(140, 130, 90, GOLD)}
      {burst(870, 120, 104, MINT)}
      {burst(330, 330, 54, PAPER)}
      {burst(690, 320, 60, GOLD)}
    </svg>
  );
}
