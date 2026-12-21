import type { ReactNode } from "react";
import type { CourseArtKey } from "@/components/homes/home-one/course-slider/CourseArt";

/*
 * Course banner illustrations. Each scene is drawn on a 560 x 400 canvas from
 * shared parts (backdrop, windows, logo tiles, certificate) in the brand
 * palette, so the nine banners read as one set. Motion is a single entrance
 * (course-banner.css); nothing loops.
 */

const G = "#1A3F32"; // brand green
const G2 = "#24533F";
const G3 = "#3C7A5F";
const GL = "#8FC7AE"; // light green (code, accents)
const GD = "#0F2A21"; // offset shadow
const Y = "#FFC224"; // brand yellow
const Y2 = "#FFE08A";
const N = "#161439"; // navy
const N2 = "#24215A";
const C = "#F5F3EE"; // cream
const W = "#FFFFFF";
const L = "#E4E6EC"; // light grey lines
const M = "#C9D3CE"; // muted

/* ── Shared parts ─────────────────────────────────────────────────────────── */

/** Green stage with one yellow disc in the top-right corner. */
const Backdrop = () => (
   <g>
      <defs>
         <clipPath id="cb-stage-clip">
            <rect x="40" y="24" width="500" height="352" rx="32" />
         </clipPath>
      </defs>
      <rect x="40" y="24" width="500" height="352" rx="32" fill={G} />
      <g clipPath="url(#cb-stage-clip)">
         <circle cx="500" cy="64" r="120" fill={G2} />
         <circle cx="500" cy="64" r="74" fill={Y} />
      </g>
   </g>
);

/** A real tool logo on a white tile with the flat brand shadow. */
const Sticker = ({ x, y, size, href }: { x: number; y: number; size: number; href: string }) => (
   <g>
      <rect x={x + 6} y={y + 6} width={size} height={size} rx={size * 0.24} fill={GD} />
      <rect x={x} y={y} width={size} height={size} rx={size * 0.24} fill={W} />
      <image href={href} x={x + size * 0.18} y={y + size * 0.18} width={size * 0.64} height={size * 0.64} preserveAspectRatio="xMidYMid meet" />
   </g>
);

/** A window with a flat offset shadow, title bar dots and an address bar. */
const Win = ({
   x, y, w, h, dark = false, children, className,
}: { x: number; y: number; w: number; h: number; dark?: boolean; children?: ReactNode; className?: string }) => (
   <g className={className}>
      <rect x={x + 8} y={y + 8} width={w} height={h} rx="12" fill={GD} />
      <rect x={x} y={y} width={w} height={h} rx="12" fill={dark ? N : W} />
      <path d={`M${x} ${y + 12} a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v12 h-${w} Z`} fill={dark ? N2 : C} />
      <circle cx={x + 14} cy={y + 12} r="3.5" fill={Y} />
      <circle cx={x + 26} cy={y + 12} r="3.5" fill={dark ? "#4A4785" : M} />
      <circle cx={x + 38} cy={y + 12} r="3.5" fill={dark ? "#4A4785" : M} />
      <rect x={x + 54} y={y + 7} width={Math.min(w - 70, 140)} height="10" rx="5" fill={dark ? "#33306B" : W} />
      {children}
   </g>
);

/** A small white card with the same flat shadow. */
const Card = ({ x, y, w, h, children, className }: { x: number; y: number; w: number; h: number; children?: ReactNode; className?: string }) => (
   <g className={className}>
      <rect x={x + 6} y={y + 6} width={w} height={h} rx="10" fill={GD} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={W} />
      {children}
   </g>
);

/** Text placeholder line. */
const Line = ({ x, y, w, c = L, h = 6 }: { x: number; y: number; w: number; c?: string; h?: number }) => (
   <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);

const Star = ({ x, y, s = 1, c = Y }: { x: number; y: number; s?: number; c?: string }) => (
   <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -7 L2.1 -2.2 7 -2.2 3 1 4.4 6 0 3.1 -4.4 6 -3 1 -7 -2.2 -2.1 -2.2 Z" fill={c} />
);

/** The Adsshala certificate, over the bottom-left of every scene. */
const Certificate = () => (
   <g transform="translate(34 258) scale(1.08)">
      <rect x="7" y="7" width="180" height="122" rx="6" fill={GD} />
      <rect width="180" height="122" rx="6" fill={W} />
      <rect x="7" y="7" width="166" height="108" rx="3" fill="none" stroke={G} strokeWidth="2" />
      <path d="M7 7 h26 L7 33 Z M173 115 h-26 L173 89 Z" fill={Y} />
      <text x="90" y="34" textAnchor="middle" fontFamily="Poppins, Arial, sans-serif" fontSize="12" fontWeight="700" letterSpacing="2.4" fill={G}>CERTIFICATE</text>
      <text x="90" y="47" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="7" letterSpacing="1.4" fill={G3}>OF COMPLETION</text>
      <Line x={44} y={60} w={92} c={N} h={5} />
      <Line x={34} y={74} w={112} h={4} />
      <Line x={50} y={84} w={80} h={4} />
      <Line x={26} y={102} w={40} c={M} h={3} />
      <g transform="translate(142 94)">
         <path d="M-9 6 L-13 24 -6 19 -2 26 2 9 Z M9 6 L13 24 6 19 2 26 -2 9 Z" fill={G} />
         <circle r="15" fill={Y} />
         <circle r="11" fill="none" stroke={W} strokeWidth="1.5" strokeDasharray="2 2" />
         <Star x={0} y={0.5} s={0.9} c={G} />
      </g>
   </g>
);

/* ── Scenes ───────────────────────────────────────────────────────────────── */
/*
 * Every scene uses the same slots so the set reads as one family:
 * a main window (70,52 336x236), a secondary card (bottom right),
 * three real logo tiles, and the certificate (bottom left).
 */

const MONO = "JetBrains Mono, Consolas, monospace";
const SANS = "Inter, Arial, sans-serif";
const HEAD = "Poppins, Arial, sans-serif";
const STR = "#F5B8A0"; // string colour in code

type Code = [string, string][][];

/** Dark editor with real, coloured code. */
const CodeWindow = ({ file, code }: { file: string; code: Code }) => (
   <Win x={70} y={52} w={336} h={236} dark>
      <text x={128} y={68} fontFamily={SANS} fontSize="11" fill="#B9B7E0">{file}</text>
      {code.map((row, i) => (
         <g key={i}>
            <text x={86} y={108 + i * 24} fontFamily={MONO} fontSize="12" fill="#5F5C99">{i + 1}</text>
            <text x={108} y={108 + i * 24} fontFamily={MONO} fontSize="13" xmlSpace="preserve">
               {row.map(([t, c], j) => <tspan key={j} fill={c}>{t}</tspan>)}
            </text>
         </g>
      ))}
      <rect x={108 + (code[code.length - 1].reduce((n, [t]) => n + t.length, 0)) * 7.9} y={240} width="8" height="16" rx="1" fill={Y} />
   </Win>
);

/** Logo tiles in the three fixed slots. */
const Stickers = ({ big, mid, left }: { big: string; mid: string; left: string }) => (
   <>
      <Sticker x={424} y={40} size={78} href={`/images/tools/${big}`} />
      <Sticker x={470} y={130} size={56} href={`/images/tools/${mid}`} />
      <Sticker x={30} y={136} size={60} href={`/images/tools/${left}`} />
   </>
);

/** Secondary panel in the bottom-right slot. */
const Side = ({ children }: { children?: ReactNode }) => <Win x={334} y={212} w={192} h={142}>{children}</Win>;

const Label = ({ x, y, children, size = 11, color = N, weight = 600, font = SANS, anchor }: {
   x: number; y: number; children: ReactNode; size?: number; color?: string; weight?: number; font?: string; anchor?: "start" | "middle" | "end";
}) => (
   <text x={x} y={y} fontFamily={font} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor}>{children}</text>
);

/* 1. Java Full Stack */
const JAVA_CODE: Code = [
   [["@RestController", Y]],
   [["public class ", GL], ["CourseApi", W], [" {", W]],
   [["  @GetMapping", Y], ["(", W], ['"/courses"', STR], [")", W]],
   [["  List", GL], ["<Course> ", W], ["all", Y2], ["() {", W]],
   [["    return ", GL], ["repo.", W], ["findAll", Y2], ["();", W]],
   [["  }", W]],
   [["}", W]],
];

const FullStack = () => (
   <>
      <CodeWindow file="CourseApi.java" code={JAVA_CODE} />
      <Side>
         <rect x={346} y={246} width="168" height="54" rx="10" fill={Y} />
         <circle cx={484} cy={264} r="10" fill={W} />
         <path d="M346 300 l38 -28 26 18 24 -14 40 24 Z" fill="#E8A800" />
         <rect x={346} y={310} width="100" height="10" rx="5" fill={N} />
         <rect x={346} y={326} width="70" height="8" rx="4" fill={M} />
         <rect x={460} y={312} width="54" height="24" rx="12" fill={G} />
      </Side>
      <Stickers big="java.svg" mid="springboot.svg" left="react.svg" />
   </>
);

/* MERN Stack */
const MERN_CODE: Code = [
   [["const ", GL], ["app = ", W], ["express", Y2], ["();", W]],
   [["app.", W], ["get", Y2], ["(", W], ['"/api/courses"', STR], [",", W]],
   [["  async ", GL], ["(req, res) => {", W]],
   [["    const ", GL], ["list = ", W], ["await ", GL], ["Course.", W], ["find", Y2], ["();", W]],
   [["    res.", W], ["json", Y2], ["(list);", W]],
   [["});", W]],
   [["app.", W], ["listen", Y2], ["(", W], ["5000", Y], [");", W]],
];

const Mern = () => (
   <>
      <CodeWindow file="server.js" code={MERN_CODE} />
      <Side>
         <rect x={346} y={246} width="168" height="54" rx="10" fill={Y} />
         <circle cx={484} cy={264} r="10" fill={W} />
         <path d="M346 300 l38 -28 26 18 24 -14 40 24 Z" fill="#E8A800" />
         <rect x={346} y={310} width="100" height="10" rx="5" fill={N} />
         <rect x={346} y={326} width="70" height="8" rx="4" fill={M} />
         <rect x={460} y={312} width="54" height="24" rx="12" fill={G} />
      </Side>
      <Stickers big="mongodb.svg" mid="nodejs.svg" left="react.svg" />
   </>
);

/* 2. Flutter App Development with AI */
const FLUTTER_CODE: Code = [
   [["class ", GL], ["ChatPage ", W], ["extends", GL]],
   [["    StatelessWidget", Y2], [" {", W]],
   [["  @override", Y]],
   [["  Widget ", GL], ["build", Y2], ["(ctx) {", W]],
   [["    return ", GL], ["AiChat", W], ["(", W]],
   [["      model: ", W], ['"gemini"', STR], [");", W]],
   [["  }", W]],
];

const AppDev = () => (
   <>
      <CodeWindow file="chat_page.dart" code={FLUTTER_CODE} />
      <Side>
         <rect x={346} y={244} width="110" height="28" rx="12" fill={C} />
         <Label x={356} y={262} size={10} weight={500}>Plan my week</Label>
         <rect x={384} y={280} width="130" height="28" rx="12" fill={G} />
         <Label x={394} y={298} size={10} weight={500} color={W}>Here is your plan</Label>
         <rect x={346} y={318} width="140" height="24" rx="12" fill={W} stroke={L} />
         <circle cx={502} cy={330} r="12" fill={Y} />
         <path d="M497 330 h9 m-4 -4 l4 4 -4 4" fill="none" stroke={G} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Side>
      <Stickers big="flutter.svg" mid="firebase.svg" left="googlegemini.svg" />
   </>
);

/* 3. Data Science & AI/ML */
const DS_CODE: Code = [
   [["import ", GL], ["pandas ", W], ["as ", GL], ["pd", W]],
   [["df = pd.", W], ["read_csv", Y2], ["(", W], ['"sales.csv"', STR], [")", W]],
   [["", W]],
   [["model = ", W], ["RandomForest", Y], ["()", W]],
   [["model.", W], ["fit", Y2], ["(X_train, y_train)", W]],
   [["acc = model.", W], ["score", Y2], ["(X_test, y)", W]],
   [["print", Y2], ["(acc)  ", W], ["# 0.94", "#7C7AB8"]],
];

const DS_BARS = [34, 52, 44, 70, 62, 86];

const DataScience = () => (
   <>
      <CodeWindow file="model.ipynb" code={DS_CODE} />
      <Side>
         <Label x={346} y={258} size={11}>Sales forecast</Label>
         {DS_BARS.map((h, i) => (
            <rect key={i} className="cb-grow" style={{ animationDelay: `${0.2 + i * 0.07}s` }}
               x={348 + i * 27} y={340 - h} width="18" height={h} rx="4" fill={i === 5 ? Y : i % 2 ? G3 : G} />
         ))}
         <polyline className="cb-draw" pathLength={1} fill="none" stroke={Y} strokeWidth="2.5" strokeLinejoin="round"
            points={DS_BARS.map((h, i) => `${357 + i * 27},${330 - h}`).join(" ")} />
      </Side>
      <Stickers big="python.svg" mid="tensorflow.svg" left="pandas.svg" />
   </>
);

/* 4. Advanced Digital Marketing & AI */
const Marketing = () => (
   <>
      <Win x={70} y={52} w={336} h={236}>
         <Label x={128} y={68} size={11} weight={500} color="#6D6C80">Ads Manager</Label>
         <rect x={84} y={88} width="200" height="118" rx="10" fill={G2} />
         <circle cx={244} cy={118} r="18" fill={Y} />
         <path d="M84 206 L150 146 196 180 232 152 284 206 Z" fill={G3} />
         <rect x={96} y={100} width="76" height="20" rx="10" fill={W} />
         <Label x={134} y={114} size={10} weight={700} color={G} anchor="middle">SALE 30%</Label>
         <Label x={84} y={228} size={15} weight={700} font={HEAD}>Learn Digital Skills</Label>
         <Label x={84} y={246} size={10} weight={400} color="#6D6C80">Sponsored · Mumbai</Label>
         <rect x={84} y={256} width="92" height="24" rx="12" fill={Y} />
         <Label x={130} y={272} size={10} weight={700} color={G} anchor="middle">Enquire Now</Label>
         {[["Clicks", 72], ["Leads", 54], ["Sales", 38]].map(([t, w], i) => (
            <g key={t as string}>
               <Label x={298} y={104 + i * 34} size={10} weight={500} color="#6D6C80">{t}</Label>
               <rect x={298} y={110 + i * 34} width="94" height="8" rx="4" fill={L} />
               <rect className="cb-grow-x" style={{ animationDelay: `${0.2 + i * 0.1}s` }} x={298} y={110 + i * 34} width={w as number} height="8" rx="4" fill={i === 0 ? G : i === 1 ? G3 : Y} />
            </g>
         ))}
      </Win>
      <Side>
         <Label x={346} y={258} size={11}>Leads this month</Label>
         <path d="M346 330 H514" stroke={L} />
         <path className="cb-draw" pathLength={1} d="M348 326 L378 316 404 320 432 298 458 302 486 276 512 264" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
         <circle cx={512} cy={264} r="5" fill={Y} />
      </Side>
      <Stickers big="googleads.svg" mid="meta.svg" left="googleanalytics.svg" />
   </>
);

/* 5. WordPress & Shopify Web Development */
const WebStore = () => (
   <>
      <Win x={70} y={52} w={336} h={236}>
         <Label x={128} y={68} size={11} weight={500} color="#6D6C80">yourstore.com</Label>
         <Label x={84} y={98} size={13} weight={700} font={HEAD} color={G}>STORE</Label>
         {["Shop", "About", "Contact"].map((t, i) => <Label key={t} x={250 + i * 48} y={97} size={10} weight={500} color="#6D6C80">{t}</Label>)}
         <rect x={84} y={108} width="308" height="80" rx="10" fill={G} />
         <Label x={100} y={138} size={17} weight={700} font={HEAD} color={W}>New Arrivals</Label>
         <Label x={100} y={156} size={10} weight={400} color={GL}>Free delivery across India</Label>
         <rect x={100} y={164} width="64" height="18" rx="9" fill={Y} />
         <Label x={132} y={177} size={9} weight={700} color={G} anchor="middle">Shop now</Label>
         <circle cx={346} cy={148} r="30" fill={G3} />
         <path d="M330 164 l9 -28 h14 l9 28 Z" fill={Y} />
         {[0, 1].map((i) => (
            <g key={i}>
               <rect x={196 + i * 70} y={198} width="62" height="80" rx="8" fill={C} />
               <rect x={210 + i * 70} y={206} width="34" height="30" rx="6" fill={i === 1 ? Y : G3} />
               <Label x={204 + i * 70} y={254} size={9} weight={600}>{["Tote Bag", "Sneakers"][i]}</Label>
               <Label x={204 + i * 70} y={268} size={10} weight={700} color={G}>{["₹499", "₹1,299"][i]}</Label>
            </g>
         ))}
      </Win>
      <Side>
         <Label x={346} y={256} size={11}>Page builder</Label>
         {["Heading", "Image", "Button"].map((t, i) => (
            <g key={t}>
               <rect x={346} y={266 + i * 28} width="168" height="22" rx="6" fill={i === 1 ? Y2 : C} stroke={i === 1 ? Y : "none"} strokeWidth="1.5" />
               <g fill={M}>
                  <circle cx={355} cy={274 + i * 28} r="1.5" /><circle cx={355} cy={281 + i * 28} r="1.5" />
                  <circle cx={360} cy={274 + i * 28} r="1.5" /><circle cx={360} cy={281 + i * 28} r="1.5" />
               </g>
               <Label x={370} y={281 + i * 28} size={10} weight={500}>{t}</Label>
            </g>
         ))}
      </Side>
      <Stickers big="wordpress.svg" mid="shopify.svg" left="elementor.svg" />
   </>
);

/* 6. Advanced SEO */
const SEO_RESULTS = [
   ["yourbrand.com", "Best Bakery in Andheri | Your Brand"],
   ["citybites.in", "Top 10 Bakeries in Mumbai"],
   ["foodguide.com", "Where to Buy Cakes Near You"],
];

const Seo = () => (
   <>
      <Win x={70} y={52} w={336} h={236}>
         <rect x={84} y={84} width="308" height="30" rx="15" fill={W} stroke={L} strokeWidth="1.5" />
         <circle cx={102} cy={99} r="6" fill="none" stroke={G} strokeWidth="2" />
         <path d="M106 103 l5 5" stroke={G} strokeWidth="2" strokeLinecap="round" />
         <Label x={118} y={103} size={11} weight={500}>best bakery in andheri</Label>
         {SEO_RESULTS.map(([url, title], i) => (
            <g key={url}>
               {i === 0 && <rect x={80} y={124} width="316" height="52" rx="8" fill={C} />}
               {i === 0 && <rect x={80} y={124} width="4" height="52" rx="2" fill={Y} />}
               <Label x={94} y={142 + i * 50} size={9} weight={400} color={G3}>{url}</Label>
               <Label x={94} y={158 + i * 50} size={12} weight={600} color={i === 0 ? G : "#2B5BD7"}>{title}</Label>
               <rect x={94} y={165 + i * 50} width={i === 0 ? 220 : 190} height="4" rx="2" fill={L} />
            </g>
         ))}
         <circle cx={374} cy={150} r="13" fill={Y} />
         <Label x={374} y={155} size={13} weight={700} font={HEAD} color={G} anchor="middle">1</Label>
      </Win>
      <Side>
         <Label x={346} y={258} size={11}>Google ranking</Label>
         {[1, 5, 10].map((r, i) => (
            <g key={r}>
               <Label x={346} y={276 + i * 26} size={9} weight={500} color="#6D6C80">#{r}</Label>
               <path d={`M366 ${273 + i * 26} H514`} stroke={L} strokeDasharray="3 3" />
            </g>
         ))}
         <path className="cb-draw" pathLength={1} d="M370 326 L398 316 424 318 450 296 478 284 510 272" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
         <circle cx={510} cy={272} r="5" fill={Y} />
      </Side>
      <Stickers big="googlesearchconsole.svg" mid="semrush.svg" left="ahrefs.svg" />
   </>
);

/* 7. Marketplace Management */
const Parcel = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
   <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 14 L28 0 56 14 28 28 Z" fill="#E3B57E" />
      <path d="M0 14 L28 28 V60 L0 46 Z" fill="#C8955A" />
      <path d="M56 14 L28 28 V60 L56 46 Z" fill="#B07D46" />
      <path d="M14 7 L42 21 V30 L14 16 Z" fill={Y} />
   </g>
);

const Marketplace = () => (
   <>
      <Win x={70} y={52} w={336} h={236}>
         <rect x={84} y={86} width="140" height="188" rx="10" fill={C} />
         <Parcel x={116} y={140} s={1.35} />
         <Label x={238} y={104} size={14} weight={700} font={HEAD}>Cotton Kurta</Label>
         <Label x={238} y={121} size={10} weight={400} color="#6D6C80">Handloom · Size M</Label>
         {[0, 1, 2, 3, 4].map((i) => <Star key={i} x={244 + i * 15} y={138} s={0.85} />)}
         <Label x={318} y={142} size={10} weight={500} color="#6D6C80">4.6</Label>
         <Label x={238} y={172} size={20} weight={700} font={HEAD} color={G}>₹799</Label>
         <Label x={292} y={172} size={11} weight={400} color="#9A9AAB">₹1,299</Label>
         <path d="M290 168 h40" stroke="#9A9AAB" />
         <rect x={238} y={186} width="76" height="18" rx="9" fill={Y2} />
         <Label x={276} y={199} size={9} weight={700} color={G} anchor="middle">38% off</Label>
         <rect x={238} y={212} width="92" height="26" rx="13" fill={Y} />
         <Label x={284} y={229} size={11} weight={700} color={G} anchor="middle">Add to Cart</Label>
      </Win>
      <Side>
         <Label x={346} y={256} size={11}>Today&apos;s orders</Label>
         {["#1042  Shipped", "#1043  Packed", "#1044  New"].map((t, i) => (
            <g key={t}>
               <circle cx={354} cy={276 + i * 26} r="8" fill={i < 2 ? G : L} />
               {i < 2 && <path d={`M350 ${276 + i * 26} l3 3 5 -6`} fill="none" stroke={Y} strokeWidth="2" strokeLinecap="round" />}
               <Label x={370} y={280 + i * 26} size={10} weight={500}>{t}</Label>
            </g>
         ))}
      </Side>
      <Stickers big="amazon-smile.webp" mid="flipkart.webp" left="meesho.webp" />
   </>
);

/* 8. Advanced Graphic Design & AI */
const Design = () => (
   <>
      <Win x={70} y={52} w={336} h={236}>
         <Label x={128} y={68} size={11} weight={500} color="#6D6C80">brand-logo.fig</Label>
         <rect x={70} y={76} width="34" height="212" fill={C} />
         {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={79} y={88 + i * 30} width="16" height="16" rx="4" fill={i === 1 ? Y : M} />)}
         <rect x={116} y={88} width="278" height="188" rx="6" fill={W} stroke={L} />
         <circle cx={196} cy={170} r="46" fill={Y} />
         <rect x={222} y={160} width="84" height="84" rx="18" fill={G3} />
         <path d="M318 246 l38 -66 38 66 Z" fill={G} />
         <path className="cb-draw" pathLength={1} d="M140 250 C 180 200, 240 270, 290 206 S 350 120, 372 108" fill="none" stroke={N} strokeWidth="2.5" />
         <g fill={W} stroke={N} strokeWidth="2">
            <rect x={136} y={246} width="8" height="8" />
            <rect x={286} y={202} width="8" height="8" />
            <rect x={368} y={104} width="8" height="8" />
         </g>
         <path d="M290 206 L258 230 M290 206 L322 182" stroke={N} strokeWidth="1.5" />
         <circle cx={258} cy={230} r="4" fill={N} />
         <circle cx={322} cy={182} r="4" fill={N} />
         <rect x={218} y={156} width="92" height="92" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
      </Win>
      <Side>
         <Label x={346} y={256} size={11}>Brand colours</Label>
         {[[G, "#1A3F32"], [Y, "#FFC224"], [N, "#161439"]].map(([c, hex], i) => (
            <g key={hex}>
               <rect x={346} y={266 + i * 28} width="22" height="22" rx="6" fill={c} />
               <Label x={378} y={281 + i * 28} size={10} weight={500} font={MONO}>{hex}</Label>
            </g>
         ))}
      </Side>
      <Stickers big="adobe-photoshop.svg" mid="adobe-illustrator.svg" left="figma.svg" />
   </>
);

/* 9. Social Media Management */
const Social = () => (
   <>
      <Win x={70} y={52} w={336} h={236}>
         <circle cx={98} cy={98} r="14" fill={Y} stroke={G} strokeWidth="3" />
         <Label x={120} y={96} size={12} weight={700}>yourbrand</Label>
         <Label x={120} y={110} size={9} weight={400} color="#6D6C80">Mumbai, India</Label>
         <rect x={84} y={122} width="200" height="122" rx="8" fill={G2} />
         <circle cx={244} cy={152} r="18" fill={Y} />
         <path d="M84 244 L140 180 178 214 214 186 284 244 Z" fill={G3} />
         <path d="M98 262 c-4 -6 -14 -4 -12 4 c1 5 12 12 12 12 s11 -7 12 -12 c2 -8 -8 -10 -12 -4 Z" fill="#E5484D" />
         <path d="M122 258 h16 a4 4 0 0 1 4 4 v9 a4 4 0 0 1 -4 4 h-10 l-6 5 v-5 a4 4 0 0 1 -4 -4 v-9 a4 4 0 0 1 4 -4 Z" fill="none" stroke={N} strokeWidth="2" />
         <path d="M154 262 l16 -6 -4 18 -4 -7 Z" fill="none" stroke={N} strokeWidth="2" strokeLinejoin="round" />
         <Label x={184} y={272} size={10} weight={700}>1,204 likes</Label>
         {[["Reach", "+38%"], ["Followers", "+1.2k"], ["Saves", "+210"]].map(([t, v], i) => (
            <g key={t}>
               <rect x={296} y={122 + i * 42} width="96" height="34" rx="8" fill={i === 0 ? G : C} />
               <Label x={306} y={136 + i * 42} size={9} weight={500} color={i === 0 ? GL : "#6D6C80"}>{t}</Label>
               <Label x={306} y={150 + i * 42} size={12} weight={700} color={i === 0 ? Y : G}>{v}</Label>
            </g>
         ))}
      </Win>
      <Side>
         <Label x={346} y={256} size={11}>Content calendar</Label>
         {["M", "T", "W", "T", "F", "S"].map((d, c) => (
            <Label key={c} x={355 + c * 27} y={274} size={9} weight={600} color="#6D6C80" anchor="middle">{d}</Label>
         ))}
         {Array.from({ length: 2 }).map((_, r) =>
            Array.from({ length: 6 }).map((__, c) => {
               const k = r * 6 + c;
               return <rect key={k} x={345 + c * 27} y={282 + r * 28} width="20" height="20" rx="5" fill={k === 2 || k === 9 ? Y : k % 3 === 0 ? G3 : C} />;
            }),
         )}
      </Side>
      <Stickers big="instagram.svg" mid="facebook.svg" left="youtube.svg" />
   </>
);

const SCENES: Record<string, () => ReactNode> = {
   fullstack: FullStack,
   mern: Mern,
   app: AppDev,
   data: DataScience,
   marketing: Marketing,
   web: WebStore,
   wordpress: WebStore,
   shopify: WebStore,
   seo: Seo,
   marketplace: Marketplace,
   design: Design,
   social: Social,
};

/** Full illustration for one course: backdrop, the course scene, then the certificate. */
export default function BannerScene({ art }: { art: CourseArtKey }) {
   const Scene = SCENES[art] ?? Marketing;
   return (
      <svg
         className="cb-art"
         viewBox="0 0 560 400"
         role="presentation"
         aria-hidden="true"
         preserveAspectRatio="xMidYMid meet"
      >
         <Backdrop />
         <Scene />
         <Certificate />
      </svg>
   );
}
