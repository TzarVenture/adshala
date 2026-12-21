import type { ReactNode } from "react";
import type { CourseArtKey } from "./CourseArt";

/*
 * Card art for the homepage course slider (the section is already green and
 * the card white, so the art sits on brand yellow with a faint dot grid).
 * Each card: one detailed product window for the course on the left, three
 * real tool logos on the right wired to it. Scene drawn on 300 x 204, shown
 * in a wider 400 x 204 frame so the card stays short. No motion.
 */

const G = "#1A3F32";
const G3 = "#3C7A5F";
const GL = "#8FC7AE";
const GP = "#E3EFE8"; // pale green
const Y = "#FFC224";
const YP = "#FFF3CC"; // pale yellow
const N = "#161439";
const N2 = "#24215A";
const W = "#FFFFFF";
const BG = Y; // art sits on brand yellow so the white card has colour
const LN = "#E1E5E3"; // hairlines
const L = "#E9ECEF"; // text placeholders
const MU = "#8A8A9E"; // muted text
const STR = "#F5B8A0";
const BLUE = "#2B5BD7";
const MONO = "JetBrains Mono, Consolas, monospace";
const SANS = "Inter, Arial, sans-serif";
const HEAD = "Poppins, Arial, sans-serif";

type Seg = [string, string];

const T = ({ x, y, s = 7, c = N, w = 500, f = SANS, a, children }: {
   x: number; y: number; s?: number; c?: string; w?: number; f?: string; a?: "start" | "middle" | "end"; children: ReactNode;
}) => <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} fontFamily={f} textAnchor={a}>{children}</text>;

const Bar = ({ x, y, w, c = L, h = 4 }: { x: number; y: number; w: number; c?: string; h?: number }) => (
   <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);

/** Syntax-coloured code with line numbers. */
const Code = ({ x, y, lines, step = 11.5, s = 7, nums = true }: { x: number; y: number; lines: Seg[][]; step?: number; s?: number; nums?: boolean }) => (
   <>
      {lines.map((row, i) => (
         <g key={i}>
            {nums && <T x={x - 10} y={y + i * step} s={s - 1} c="#55528F" f={MONO} a="end">{i + 1}</T>}
            <text x={x} y={y + i * step} fontSize={s} fontFamily={MONO} xmlSpace="preserve">
               {row.map(([t, c], j) => <tspan key={j} fill={c}>{t}</tspan>)}
            </text>
         </g>
      ))}
   </>
);

/** App window: flat green offset shadow, title bar with dots and a title. */
const Win = ({ x = 16, y = 16, w = 192, h = 170, dark = false, title, children }: {
   x?: number; y?: number; w?: number; h?: number; dark?: boolean; title: string; children?: ReactNode;
}) => (
   <g>
      <rect x={x + 5} y={y + 5} width={w} height={h} rx="10" fill={G} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={dark ? N : W} stroke={dark ? N : LN} />
      <path d={`M${x} ${y + 10} a10 10 0 0 1 10 -10 h${w - 20} a10 10 0 0 1 10 10 v8 h-${w} Z`} fill={dark ? N2 : "#F7F8F7"} />
      <path d={`M${x} ${y + 18} h${w}`} stroke={dark ? "#2E2B66" : LN} />
      <circle cx={x + 9} cy={y + 9} r="2.4" fill="#FF6159" />
      <circle cx={x + 17} cy={y + 9} r="2.4" fill={Y} />
      <circle cx={x + 25} cy={y + 9} r="2.4" fill="#2BC840" />
      <T x={x + w / 2} y={y + 11.5} s={6.5} c={dark ? "#A9A6D8" : MU} a="middle">{title}</T>
      {children}
   </g>
);

/** Small status pill inside a window. */
const Pill = ({ x, y, w, label, tone = "g" }: { x: number; y: number; w: number; label: string; tone?: "g" | "y" | "n" }) => {
   const bg = tone === "g" ? GP : tone === "y" ? YP : L;
   const fg = tone === "g" ? G : tone === "y" ? "#8A6300" : MU;
   return (
      <g>
         <rect x={x} y={y} width={w} height="10" rx="5" fill={bg} />
         <T x={x + w / 2} y={y + 7.2} s={5.8} c={fg} w={600} a="middle">{label}</T>
      </g>
   );
};

/** The three logo tiles on the right, each wired to the window edge. */
const Stack = ({ logos }: { logos: [string, string, string] }) => (
   <>
      {logos.map((file, i) => {
         const y = 42 + i * 51;
         return (
            <g key={file}>
               <path d={`M210 ${y + 21} H238`} stroke={G3} strokeWidth="1.2" strokeDasharray="2.5 2.5" />
               <circle cx={210} cy={y + 21} r="2.6" fill={Y} stroke={G} strokeWidth="1.2" />
               <rect x={243} y={y + 4} width="42" height="42" rx="11" fill={G} />
               <rect x={238} y={y} width="42" height="42" rx="11" fill={W} stroke={LN} />
               <image href={`/images/tools/${file}`} x={247} y={y + 9} width="24" height="24" preserveAspectRatio="xMidYMid meet" />
            </g>
         );
      })}
   </>
);

/* ── Scenes ───────────────────────────────────────────────────────────────── */

const FullStack = () => (
   <>
      <Win dark title="CourseController.java">
         <Code x={36} y={48} lines={[
            [["@RestController", Y]],
            [["@RequestMapping", Y], ["(", W], ['"/api"', STR], [")", W]],
            [["public class ", GL], ["CourseController", W], [" {", W]],
            [["  @GetMapping", Y], ["(", W], ['"/courses"', STR], [")", W]],
            [["  List", GL], ["<Course> ", W], ["all", "#FFE08A"], ["() {", W]],
            [["    return ", GL], ["repo.", W], ["findAll", "#FFE08A"], ["();", W]],
            [["  }", W]],
            [["}", W]],
         ]} />
         <rect x={24} y={146} width="176" height="32" rx="6" fill="#0D0C26" />
         <T x={31} y={158} s={6.3} c={MU} f={MONO}>$ mvn spring-boot:run</T>
         <circle cx={33} cy={169} r="2.4" fill="#2BC840" />
         <T x={39} y={171} s={6.3} c={GL} f={MONO}>Tomcat started on port 8080</T>
      </Win>
      <Stack logos={["java.svg", "springboot.svg", "react.svg"]} />
   </>
);

const Mern = () => (
   <>
      <Win dark title="server.js">
         <Code x={36} y={48} lines={[
            [["const ", GL], ["app = ", W], ["express", "#FFE08A"], ["();", W]],
            [["app.", W], ["get", "#FFE08A"], ["(", W], ['"/api/courses"', STR], [",", W]],
            [["  async ", GL], ["(req, res) => {", W]],
            [["  const ", GL], ["list = ", W], ["await", GL]],
            [["    Course.", W], ["find", "#FFE08A"], ["();", W]],
            [["  res.", W], ["json", "#FFE08A"], ["(list);", W]],
            [["});", W]],
            [["app.", W], ["listen", "#FFE08A"], ["(", W], ["5000", Y], [");", W]],
         ]} />
         <rect x={24} y={146} width="176" height="32" rx="6" fill="#0D0C26" />
         <T x={31} y={158} s={6.3} c={MU} f={MONO}>$ npm run dev</T>
         <circle cx={33} cy={169} r="2.4" fill="#2BC840" />
         <T x={39} y={171} s={6.3} c={GL} f={MONO}>MongoDB connected, port 5000</T>
      </Win>
      <Stack logos={["mongodb.svg", "nodejs.svg", "react.svg"]} />
   </>
);

const AppDev = () => (
   <>
      {/* phone */}
      <rect x={31} y={17} width="92" height="174" rx="16" fill={G} />
      <rect x={26} y={12} width="92" height="174" rx="16" fill={N} />
      <rect x={31} y={17} width="82" height="164" rx="12" fill={W} />
      <rect x={59} y={20} width="26" height="6" rx="3" fill={N} />
      <T x={38} y={40} s={8.5} w={700} f={HEAD}>My Courses</T>
      <rect x={38} y={46} width="68" height="12" rx="6" fill="#F2F3F5" />
      <circle cx={45} cy={52} r="2.4" fill="none" stroke={MU} strokeWidth="1" />
      <Bar x={51} y={50.5} w={30} c="#D9DCE1" h={3} />
      {[0, 1].map((i) => (
         <g key={i}>
            <rect x={38} y={64 + i * 44} width="68" height="38" rx="7" fill={i === 0 ? G : "#F6F7F6"} stroke={i === 0 ? G : LN} />
            <rect x={44} y={70 + i * 44} width="18" height="18" rx="5" fill={i === 0 ? Y : GP} />
            <Bar x={67} y={73 + i * 44} w={32} c={i === 0 ? W : N} h={3.5} />
            <Bar x={67} y={80 + i * 44} w={22} c={i === 0 ? GL : "#D9DCE1"} h={3} />
            <rect x={44} y={93 + i * 44} width="56" height="3" rx="1.5" fill={i === 0 ? "#2E5A48" : L} />
            <rect x={44} y={93 + i * 44} width={i === 0 ? 40 : 18} height="3" rx="1.5" fill={Y} />
         </g>
      ))}
      <rect x={31} y={160} width="82" height="21" fill="#FAFAFA" />
      <path d="M31 160 H113" stroke={LN} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={44 + i * 19} cy={170} r={i === 0 ? 3.4 : 2.6} fill={i === 0 ? G : "#C9CDD3"} />)}
      {/* AI chat card */}
      <rect x={131} y={27} width="76" height="52" rx="9" fill={G} />
      <rect x={126} y={22} width="76" height="52" rx="9" fill={W} stroke={LN} />
      <path d="M135 32 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6 -3.6 -3.6 -1.6 3.6 -1.6 Z" fill="#7B61FF" />
      <T x={143} y={39} s={6.5} w={700}>Gemini</T>
      <rect x={133} y={47} width="56" height="10" rx="5" fill="#F2F3F5" />
      <T x={137} y={54} s={5.6} c={N}>Suggest a quiz</T>
      <rect x={147} y={60} width="48" height="10" rx="5" fill={G} />
      <T x={151} y={67} s={5.6} c={W}>Here are 5 Qs</T>
      {/* code card */}
      <rect x={131} y={95} width="76" height="86" rx="9" fill={G} />
      <rect x={126} y={90} width="76" height="86" rx="9" fill={N} />
      <T x={133} y={101} s={5.6} c="#A9A6D8" f={MONO}>main.dart</T>
      <Code x={133} y={114} s={6} step={10} nums={false} lines={[
         [["Widget ", GL], ["build", "#FFE08A"], ["(c) {", W]],
         [[" return ", GL], ["Scaffold", W], ["(", W]],
         [["  appBar: ", W], ["AppBar", Y], ["(),", W]],
         [["  body: ", W], ["ListView", Y], ["(", W]],
         [["   children: ", W], ["cards", STR]],
         [["  ));", W]],
      ]} />
      <Stack logos={["flutter.svg", "dart.svg", "firebase.svg"]} />
   </>
);

const DS_PTS = [[60, 142], [68, 134], [76, 138], [84, 126], [92, 128], [100, 118], [108, 122], [116, 110], [124, 112], [132, 102], [140, 104], [148, 94], [156, 98], [164, 88], [172, 90], [180, 80], [188, 84]];

const DataScience = () => (
   <>
      <Win title="sales_model.ipynb">
         <T x={24} y={46} s={6} c={BLUE} f={MONO}>In [4]:</T>
         <rect x={52} y={38} width="148" height="26" rx="4" fill="#F5F6F8" stroke={LN} />
         <Code x={57} y={48} s={6.2} step={10} nums={false} lines={[
            [["model ", N], ["= ", MU], ["LinearRegression", G3], ["()", N]],
            [["model.", N], ["fit", BLUE], ["(X_train, y_train)", N]],
         ]} />
         <T x={24} y={78} s={6} c="#C0392B" f={MONO}>Out[4]:</T>
         <path d="M56 72 V150 H200" fill="none" stroke="#C9CDD3" />
         {[90, 110, 130].map((y) => <path key={y} d={`M56 ${y} H200`} stroke={LN} strokeDasharray="2 2" />)}
         {DS_PTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill={i % 4 === 0 ? N : G3} opacity={i % 4 === 0 ? 1 : 0.85} />)}
         <path d="M58 144 L196 78" stroke={Y} strokeWidth="2.4" strokeLinecap="round" />
         <rect x={24} y={160} width="52" height="18" rx="5" fill={GP} />
         <T x={30} y={172} s={6.5} c={G} w={700}>R² 0.92</T>
         <rect x={82} y={160} width="56" height="18" rx="5" fill={YP} />
         <T x={88} y={172} s={6.5} c="#8A6300" w={700}>MAE 1.84</T>
         <rect x={144} y={160} width="56" height="18" rx="5" fill="#F2F3F5" />
         <T x={150} y={172} s={6.5} c={N} w={600}>n = 12,400</T>
      </Win>
      <Stack logos={["python.svg", "pandas.svg", "tensorflow.svg"]} />
   </>
);

const Marketing = () => (
   <>
      <Win title="Campaign dashboard">
         {[["CTR", "4.8%"], ["CPC", "₹12"], ["ROAS", "3.6x"]].map(([k, v], i) => (
            <g key={k}>
               <rect x={24 + i * 60} y={42} width="54" height="30" rx="6" fill={i === 2 ? G : "#F6F7F6"} stroke={i === 2 ? G : LN} />
               <T x={30 + i * 60} y={53} s={5.8} c={i === 2 ? GL : MU}>{k}</T>
               <T x={30 + i * 60} y={66} s={9} w={700} f={HEAD} c={i === 2 ? Y : N}>{v}</T>
            </g>
         ))}
         {[86, 102, 118].map((y) => <path key={y} d={`M24 ${y} H200`} stroke={LN} strokeDasharray="2 2" />)}
         <path d="M24 128 L46 122 68 124 90 112 112 116 134 100 156 102 178 88 200 84" fill="none" stroke={G} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
         <path d="M24 130 L46 128 68 126 90 124 112 122 134 116 156 116 178 110 200 106" fill="none" stroke={Y} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
         <circle cx={178} cy={88} r="3" fill={W} stroke={G} strokeWidth="1.6" />
         {[["Diwali Sale · Search", "Active", "g"], ["Reels · Leads", "Learning", "y"]].map(([n, s, t], i) => (
            <g key={n}>
               <path d={`M24 ${140 + i * 20} H200`} stroke={LN} />
               <circle cx={30} cy={151 + i * 20} r="2.6" fill={i === 0 ? G3 : Y} />
               <T x={37} y={153.5 + i * 20} s={6.2} w={600}>{n}</T>
               <Pill x={160} y={146 + i * 20} w={38} label={s} tone={t as "g" | "y"} />
            </g>
         ))}
      </Win>
      <Stack logos={["googleads.svg", "meta.svg", "googleanalytics.svg"]} />
   </>
);

const WebStore = () => (
   <>
      <Win title="mystore.com">
         <T x={24} y={45} s={8} w={700} f={HEAD} c={G}>STORE</T>
         {["Shop", "New", "Sale"].map((t, i) => <T key={t} x={104 + i * 22} y={44} s={6} c={MU}>{t}</T>)}
         <path d="M184 38 h3 l2.5 8 h8 l2 -6 h-11" fill="none" stroke={N} strokeWidth="1.2" strokeLinejoin="round" />
         <circle cx={198} cy={36} r="3.2" fill={Y} />
         <rect x={24} y={52} width="176" height="54" rx="7" fill={G} />
         <T x={33} y={70} s={10} w={700} f={HEAD} c={W}>New Arrivals</T>
         <T x={33} y={81} s={6} c={GL}>Free delivery across India</T>
         <rect x={33} y={87} width="38" height="12" rx="6" fill={Y} />
         <T x={52} y={95.3} s={5.8} w={700} c={G} a="middle">Shop now</T>
         <circle cx={168} cy={79} r="21" fill="#2E5A48" />
         <path d="M156 92 l7 -22 h10 l7 22 Z" fill={Y} />
         <path d="M163 70 a5 5 0 0 1 10 0" fill="none" stroke={W} strokeWidth="1.5" />
         {[["Tote Bag", "₹499", G3], ["Sneakers", "₹1,299", Y], ["Watch", "₹899", N]].map(([n, p, c], i) => (
            <g key={n}>
               <rect x={24 + i * 60} y={112} width="54" height="66" rx="6" fill="#F6F7F6" stroke={LN} />
               <rect x={30 + i * 60} y={118} width="42" height="28" rx="4" fill={W} />
               <rect x={42 + i * 60} y={123} width="18" height="18" rx={i === 2 ? 9 : 4} fill={c} />
               <T x={30 + i * 60} y={157} s={6.2} w={600}>{n}</T>
               <T x={30 + i * 60} y={169} s={6.8} w={700} c={G}>{p}</T>
               <circle cx={66 + i * 60} cy={166} r="5" fill={G} />
               <path d={`M${63.5 + i * 60} 166 h5 M${66 + i * 60} 163.5 v5`} stroke={W} strokeWidth="1.2" />
            </g>
         ))}
      </Win>
      <Stack logos={["wordpress.svg", "shopify.svg", "elementor.svg"]} />
   </>
);

const Seo = () => (
   <>
      <Win title="google.com/search">
         <rect x={24} y={40} width="176" height="16" rx="8" fill={W} stroke={LN} />
         <circle cx={33} cy={48} r="3.2" fill="none" stroke={MU} strokeWidth="1.2" />
         <path d="M35.4 50.4 l2.4 2.4" stroke={MU} strokeWidth="1.2" strokeLinecap="round" />
         <T x={41} y={50.5} s={6.5}>best cafe in bandra</T>
         <T x={24} y={67} s={5.5} c={MU}>About 2,41,000 results</T>
         {[["mycafe.in", "My Cafe Bandra | Coffee & Brunch"], ["cityguide.com", "15 Best Cafes in Bandra West"], ["foodblog.in", "Bandra Cafe Hopping Guide"]].map(([u, t], i) => (
            <g key={u}>
               {i === 0 && <rect x={20} y={72} width="184" height="32" rx="5" fill={YP} />}
               {i === 0 && <rect x={20} y={72} width="3" height="32" rx="1.5" fill={Y} />}
               <T x={28} y={81 + i * 32} s={5.5} c={G3}>{u}</T>
               <T x={28} y={91 + i * 32} s={7.2} w={600} c={i === 0 ? G : BLUE}>{t}</T>
               <Bar x={28} y={95 + i * 32} w={i === 0 ? 132 : 118} h={3} />
            </g>
         ))}
         {i1()}
         <path d="M20 140 H204" stroke={LN} />
         {[["Clicks", "1.2k"], ["Impr.", "38k"], ["Avg pos", "1.4"]].map(([k, v], i) => (
            <g key={k}>
               <T x={28 + i * 60} y={154} s={5.6} c={MU}>{k}</T>
               <T x={28 + i * 60} y={166} s={9} w={700} f={HEAD} c={i === 2 ? G : N}>{v}</T>
            </g>
         ))}
         <path d="M150 176 L162 172 172 174 182 166 192 162 200 156" fill="none" stroke={G3} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </Win>
      <Stack logos={["googlesearchconsole.svg", "semrush.svg", "ahrefs.svg"]} />
   </>
);

/** "#1" badge on the top result. */
function i1() {
   return (
      <g>
         <circle cx={190} cy={88} r="8" fill={G} />
         <T x={190} y={90.6} s={7} w={700} f={HEAD} c={Y} a="middle">#1</T>
      </g>
   );
}

const Marketplace = () => (
   <>
      <Win title="Seller Hub">
         {[["Orders today", "128"], ["Revenue", "₹1.4L"]].map(([k, v], i) => (
            <g key={k}>
               <T x={24 + i * 70} y={45} s={5.8} c={MU}>{k}</T>
               <T x={24 + i * 70} y={58} s={10} w={700} f={HEAD} c={i ? G : N}>{v}</T>
            </g>
         ))}
         {[18, 26, 22, 34, 30, 42, 38].map((h, i) => (
            <rect key={i} x={140 + i * 9} y={62 - h * 0.7} width="6" height={h * 0.7} rx="1.5" fill={i === 5 ? Y : G3} />
         ))}
         <path d="M24 70 H200" stroke={LN} />
         {["Order", "Product", "Status"].map((t, i) => <T key={t} x={[24, 64, 160][i]} y={81} s={5.6} c={MU} w={600}>{t}</T>)}
         {[["#4021", "Cotton Kurta", "Shipped", "g"], ["#4022", "Steel Bottle", "Packed", "y"], ["#4023", "Wall Clock", "New", "n"], ["#4024", "Yoga Mat", "Shipped", "g"]].map(([id, p, s, t], i) => (
            <g key={id}>
               <path d={`M24 ${86 + i * 23} H200`} stroke={LN} />
               <T x={24} y={101 + i * 23} s={6.2} f={MONO} c={N}>{id}</T>
               <rect x={64} y={92 + i * 23} width="13" height="13" rx="3" fill={["#E3B57E", GP, YP, "#EDE7FF"][i]} />
               <T x={82} y={101 + i * 23} s={6.4} w={600}>{p}</T>
               <Pill x={160} y={93 + i * 23} w={36} label={s} tone={t as "g" | "y" | "n"} />
            </g>
         ))}
      </Win>
      <Stack logos={["amazon-smile.webp", "flipkart.webp", "meesho.webp"]} />
   </>
);

const Design = () => (
   <>
      <Win title="festive-poster.fig">
         <rect x={16} y={34} width="18" height="152" fill="#F7F8F7" />
         <path d="M34 34 V186" stroke={LN} />
         {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20} y={42 + i * 18} width="10" height="10" rx="3" fill={i === 1 ? G : "#D9DCE1"} />)}
         <rect x={42} y={42} width="104" height="136" rx="2" fill={N} />
         <circle cx={94} cy={92} r="30" fill={Y} />
         <path d="M42 178 V140 L70 118 98 138 122 120 146 136 V178 Z" fill={G3} />
         <T x={50} y={162} s={13} w={800} f={HEAD} c={W}>SALE</T>
         <T x={51} y={172} s={5.6} c={GL}>Up to 50% off · this week</T>
         <rect x={64} y={62} width="60" height="60" fill="none" stroke={BLUE} strokeWidth="1" />
         {[[64, 62], [124, 62], [64, 122], [124, 122]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" fill={W} stroke={BLUE} />)}
         <rect x={104} y={124} width="26" height="9" rx="2" fill={BLUE} />
         <T x={117} y={130.4} s={5.2} c={W} a="middle">60×60</T>
         <path d="M152 34 V186" stroke={LN} />
         <T x={157} y={46} s={5.8} w={700}>Fill</T>
         {[N, Y, G3, W].map((c, i) => <rect key={i} x={157 + i * 11} y={51} width="9" height="9" rx="2" fill={c} stroke={LN} />)}
         <T x={157} y={74} s={5.8} w={700}>Text</T>
         <T x={157} y={84} s={6} c={MU}>Poppins</T>
         <T x={157} y={93} s={6} c={MU}>ExtraBold</T>
         <T x={157} y={110} s={5.8} w={700}>Opacity</T>
         <rect x={157} y={115} width="42" height="3" rx="1.5" fill={L} />
         <rect x={157} y={115} width="30" height="3" rx="1.5" fill={G} />
         <circle cx={187} cy={116.5} r="3.2" fill={W} stroke={G} />
         <T x={157} y={134} s={5.8} w={700}>Layers</T>
         {["Title", "Sun", "Hills"].map((t, i) => (
            <g key={t}>
               {i === 1 && <rect x={155} y={138 + i * 11} width="46" height="10" rx="2" fill="#E8EEFF" />}
               <T x={159} y={145 + i * 11} s={5.8} c={i === 1 ? BLUE : N}>{t}</T>
            </g>
         ))}
      </Win>
      <Stack logos={["adobe-photoshop.svg", "adobe-illustrator.svg", "figma.svg"]} />
   </>
);

const Social = () => (
   <>
      <Win title="Content planner">
         <circle cx={30} cy={44} r="6" fill={Y} stroke={G} strokeWidth="1.5" />
         <T x={40} y={43} s={6.4} w={700}>yourbrand</T>
         <T x={40} y={50} s={5} c={MU}>Mumbai</T>
         <rect x={24} y={56} width="88" height="88" rx="4" fill={G} />
         <circle cx={88} cy={78} r="11" fill={Y} />
         <path d="M24 144 L50 112 68 128 84 116 112 144 Z" fill={G3} />
         <path d="M31 154 c-2 -3.5 -7.5 -2.4 -7 2 c.4 3 7 7.4 7 7.4 s6.6 -4.4 7 -7.4 c.5 -4.4 -5 -5.5 -7 -2 Z" fill="#E5484D" />
         <path d="M44 151 h8 a2.5 2.5 0 0 1 2.5 2.5 v5 a2.5 2.5 0 0 1 -2.5 2.5 h-5 l-3 2.5 v-2.5 a2.5 2.5 0 0 1 -2.5 -2.5 v-5 a2.5 2.5 0 0 1 2.5 -2.5 Z" fill="none" stroke={N} strokeWidth="1.2" />
         <path d="M60 153 l10 -3.5 -2.5 11 -2.5 -4 Z" fill="none" stroke={N} strokeWidth="1.2" strokeLinejoin="round" />
         <T x={24} y={174} s={6.4} w={700}>1,204 likes</T>
         <path d="M120 34 V186" stroke={LN} />
         <T x={128} y={46} s={6.4} w={700}>December</T>
         {["M", "T", "W", "T", "F"].map((d, c) => <T key={c} x={133 + c * 15} y={58} s={5.4} c={MU} a="middle">{d}</T>)}
         {Array.from({ length: 20 }).map((_, k) => {
            const r = Math.floor(k / 5), c = k % 5;
            const fill = [2, 8, 16].includes(k) ? Y : [4, 11, 13, 19].includes(k) ? G3 : [6].includes(k) ? "#E5484D" : "#F2F3F5";
            return <rect key={k} x={127 + c * 15} y={63 + r * 15} width="12" height="12" rx="3" fill={fill} />;
         })}
         <rect x={126} y={128} width="76" height="22" rx="6" fill={GP} />
         <T x={132} y={137} s={5.4} c={G3}>Reach this week</T>
         <T x={132} y={146} s={7} w={700} c={G}>+38%</T>
         <rect x={126} y={156} width="76" height="22" rx="6" fill={N} />
         <T x={132} y={165} s={5.4} c="#A9A6D8">Next post</T>
         <T x={132} y={174} s={6.4} w={700} c={Y}>Fri, 7:30 PM</T>
      </Win>
      <Stack logos={["instagram.svg", "facebook.svg", "youtube.svg"]} />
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

export default function CardScene({ art }: { art: CourseArtKey }) {
   const Scene = SCENES[art] ?? Marketing;
   return (
      <svg viewBox="-50 0 400 204" role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
         <defs>
            <pattern id="cs-art-grid" width="12" height="12" patternUnits="userSpaceOnUse">
               <circle cx="1" cy="1" r="0.9" fill={G} opacity="0.18" />
            </pattern>
         </defs>
         <rect x="-50" width="400" height="204" fill={BG} />
         <rect x="-50" width="400" height="204" fill="url(#cs-art-grid)" />
         <Scene />
      </svg>
   );
}
