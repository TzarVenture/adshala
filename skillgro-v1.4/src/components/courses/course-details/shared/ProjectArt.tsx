import type { ReactNode } from "react";
import type { ProjectArtKey } from "@/data/inner-data/InnerCourseData";

// Line illustrations for "Practical Work" cards, drawn in a 120 x 90 box.
// Green strokes draw in (pathLength=1); `a` marks yellow accents.

const P = { pathLength: 1 } as const;

const ART: Record<ProjectArtKey, ReactNode> = {
   ads: (
      <>
         <rect x="10" y="10" width="100" height="70" rx="6" {...P} />
         <path d="M10 22h100" {...P} />
         <circle cx="18" cy="16" r="1.5" /><circle cx="24" cy="16" r="1.5" /><circle cx="30" cy="16" r="1.5" />
         <rect x="22" y="30" width="76" height="12" rx="6" {...P} />
         <circle cx="30" cy="36" r="3" {...P} />
         <rect className="a" x="22" y="50" width="16" height="9" rx="2" />
         <path d="M44 54h40M22 66h56M22 72h36" {...P} />
         <path className="a-s" d="M86 58l12 6-5 2 4 7-3 1-4-7-4 3z" {...P} />
      </>
   ),
   social: (
      <>
         <rect x="38" y="6" width="44" height="78" rx="7" {...P} />
         <path d="M54 12h12" {...P} />
         <rect x="44" y="20" width="32" height="26" rx="3" {...P} />
         <path d="M48 42l8-9 6 6 4-4 6 7" {...P} />
         <path className="a" d="M60 62c-4-4-9-1-7 3 1 3 7 7 7 7s6-4 7-7c2-4-3-7-7-3z" />
         <path d="M46 78h28" {...P} />
         <circle className="a" cx="98" cy="24" r="8" />
         <path d="M94 24h8M98 20v8" {...P} />
         <path d="M14 52h18M14 58h12M14 64h16" {...P} />
      </>
   ),
   seo: (
      <>
         <path d="M14 78h92" {...P} />
         <rect x="20" y="56" width="12" height="22" rx="2" {...P} />
         <rect x="40" y="44" width="12" height="34" rx="2" {...P} />
         <rect x="60" y="32" width="12" height="46" rx="2" {...P} />
         <rect className="a" x="80" y="18" width="12" height="60" rx="2" />
         <circle cx="46" cy="26" r="13" {...P} />
         <path d="M55 35l11 11" strokeWidth="4" {...P} />
         <path className="a-s" d="M40 26l4 4 8-8" {...P} />
      </>
   ),
   email: (
      <>
         <rect x="10" y="22" width="64" height="44" rx="5" {...P} />
         <path d="M10 26l32 22 32-22" {...P} />
         <path d="M70 40h24a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-6l-8 8v-8h-10" {...P} />
         <circle className="a" cx="80" cy="55" r="2.5" /><circle className="a" cx="88" cy="55" r="2.5" /><circle className="a" cx="96" cy="55" r="2.5" />
         <circle className="a" cx="74" cy="22" r="7" />
         <path d="M71 22l2 2 4-4" {...P} />
      </>
   ),
   landing: (
      <>
         <rect x="16" y="8" width="88" height="74" rx="6" {...P} />
         <path d="M16 20h88" {...P} />
         <path d="M28 32h40M28 39h28" {...P} />
         <rect x="74" y="28" width="20" height="18" rx="3" {...P} />
         <rect className="a" x="28" y="48" width="26" height="10" rx="5" />
         <rect x="28" y="64" width="18" height="10" rx="2" {...P} />
         <rect x="51" y="64" width="18" height="10" rx="2" {...P} />
         <rect x="74" y="64" width="20" height="10" rx="2" {...P} />
      </>
   ),
   analytics: (
      <>
         <path d="M16 12v66h92" {...P} />
         <path d="M16 58h92M16 38h92" strokeDasharray="2 4" />
         <path d="M22 66l20-14 16 6 20-22 24-14" {...P} />
         <circle className="a" cx="42" cy="52" r="4" />
         <circle className="a" cx="58" cy="58" r="4" />
         <circle className="a" cx="78" cy="36" r="4" />
         <circle className="a" cx="102" cy="22" r="4" />
         <path d="M92 16l10 6-4 10" {...P} />
      </>
   ),
   code: (
      <>
         <rect x="10" y="10" width="100" height="70" rx="6" {...P} />
         <path d="M10 22h100" {...P} />
         <path d="M38 38l-12 10 12 10M82 38l12 10-12 10" {...P} />
         <path className="a-s" d="M66 32l-12 32" strokeWidth="4" {...P} />
         <path d="M24 70h20M50 70h30" {...P} />
      </>
   ),
   app: (
      <>
         <rect x="40" y="4" width="40" height="82" rx="7" {...P} />
         <path d="M55 10h10" {...P} />
         <rect x="46" y="18" width="12" height="12" rx="3" {...P} />
         <rect className="a" x="62" y="18" width="12" height="12" rx="3" />
         <rect x="46" y="34" width="12" height="12" rx="3" {...P} />
         <rect x="62" y="34" width="12" height="12" rx="3" {...P} />
         <rect x="46" y="52" width="28" height="22" rx="3" {...P} />
         <path d="M50 66l6-6 5 4 9-8" {...P} />
         <path d="M14 30c8-10 18-10 22 0M100 60c8 0 10 8 6 14" {...P} />
      </>
   ),
   data: (
      <>
         <circle cx="40" cy="44" r="26" {...P} />
         <path className="a" d="M40 44V18a26 26 0 0 1 24 16z" />
         <path d="M40 44l18 18" {...P} />
         <path d="M76 76l8-14 8 6 8-18 8-6" {...P} />
         <path d="M76 80h36" {...P} />
         <circle className="a" cx="92" cy="68" r="3" /><circle className="a" cx="108" cy="44" r="3" />
         <path d="M78 22h26M78 30h18" {...P} />
      </>
   ),
   store: (
      <>
         <path d="M14 34l8-18h76l8 18" {...P} />
         <path className="a" d="M14 34h92v6a10 10 0 0 1-18 0 10 10 0 0 1-19 0 10 10 0 0 1-19 0 10 10 0 0 1-18 0 10 10 0 0 1-18 0z" />
         <path d="M20 46v34h80V46" {...P} />
         <rect x="30" y="54" width="20" height="26" rx="2" {...P} />
         <rect x="60" y="54" width="30" height="16" rx="2" {...P} />
         <path d="M66 60h18" {...P} />
      </>
   ),
   design: (
      <>
         <path d="M18 70c20-50 64-50 84 0" {...P} />
         <rect x="12" y="66" width="10" height="10" rx="1" {...P} />
         <rect x="98" y="66" width="10" height="10" rx="1" {...P} />
         <path d="M60 22l-12 30h24z" {...P} />
         <circle className="a" cx="60" cy="40" r="4" />
         <path d="M60 52v8" {...P} />
         <circle className="a" cx="22" cy="20" r="6" />
         <circle cx="36" cy="20" r="6" {...P} />
         <circle cx="98" cy="20" r="6" {...P} />
      </>
   ),
   api: (
      <>
         <rect x="10" y="30" width="30" height="30" rx="5" {...P} />
         <rect x="80" y="12" width="30" height="24" rx="5" {...P} />
         <rect x="80" y="54" width="30" height="24" rx="5" {...P} />
         <path d="M40 40c20 0 20-16 40-16M40 50c20 0 20 16 40 16" {...P} />
         <circle className="a" cx="60" cy="32" r="4" /><circle className="a" cx="60" cy="58" r="4" />
         <path d="M18 42h14M18 48h10" {...P} />
      </>
   ),
};

const ProjectArt = ({ art }: { art: ProjectArtKey }) => (
   <svg className="project-art" viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      {ART[art]}
   </svg>
);

export default ProjectArt;
