// Line illustrations for course cards (80 x 64). Green strokes with one gold accent.
import type { ReactNode } from "react";

export type CourseArtKey =
  | "marketing" | "seo" | "social" | "marketplace" | "design"
  | "web" | "fullstack" | "mern" | "shopify" | "wordpress" | "data" | "app";

const ART: Record<CourseArtKey, ReactNode> = {
  marketing: (
    <>
      <path d="M14 30v10h8l16 10V20L22 30z" />
      <path d="M22 40l3 12h6l-3-11" />
      <path className="ca-gold" d="M46 28c3 3 3 11 0 14M52 23c6 6 6 18 0 24" />
      <path d="M58 14h12v10M58 24l12-10" />
    </>
  ),
  seo: (
    <>
      <rect x="8" y="10" width="44" height="34" rx="3" />
      <path d="M8 18h44M14 26h20M14 32h14" />
      <circle className="ca-gold" cx="54" cy="40" r="11" />
      <path d="M62 48l10 10" />
    </>
  ),
  social: (
    <>
      <path d="M10 14h36a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H24l-10 8v-8h-4a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" />
      <path className="ca-gold" d="M28 24c-2-3-7-2-7 2 0 3 7 7 7 7s7-4 7-7c0-4-5-5-7-2z" />
      <path d="M56 26h12a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-2v6l-7-6h-3a4 4 0 0 1-4-4" />
    </>
  ),
  marketplace: (
    <>
      <path d="M6 12h8l7 30h38l7-22H18" />
      <circle cx="26" cy="52" r="4" />
      <circle cx="54" cy="52" r="4" />
      <path className="ca-gold" d="M32 30l6 6 12-12" />
    </>
  ),
  design: (
    <>
      <path d="M40 8L22 44l18 10 18-10z" />
      <path d="M40 8v26" />
      <circle className="ca-gold" cx="40" cy="36" r="4" />
      <path d="M8 58c10-8 20-8 32-2s22 6 32-2" />
    </>
  ),
  web: (
    <>
      <rect x="6" y="8" width="68" height="46" rx="4" />
      <path d="M6 18h68M12 13h2M18 13h2M24 13h2" />
      <path className="ca-gold" d="M30 28l-8 8 8 8M50 28l8 8-8 8M44 26l-8 20" />
    </>
  ),
  fullstack: (
    <>
      <path d="M40 8l30 12-30 12-30-12z" />
      <path d="M10 30l30 12 30-12" />
      <path d="M10 40l30 12 30-12" />
      <path className="ca-gold" d="M36 16c2 2 6 2 8 0" />
    </>
  ),
  mern: (
    <>
      <path d="M22 18L8 32l14 14M58 18l14 14-14 14" />
      <ellipse className="ca-gold" cx="40" cy="20" rx="12" ry="5" />
      <path d="M28 20v24c0 3 5 5 12 5s12-2 12-5V20M28 32c0 3 5 5 12 5s12-2 12-5" />
    </>
  ),
  shopify: (
    <>
      <path d="M16 22h48l-4 34H20z" />
      <path d="M30 22v-4a10 10 0 0 1 20 0v4" />
      <path className="ca-gold" d="M46 32c-2-2-10-2-10 3s10 3 10 8-8 5-10 3M40 28v4M40 46v4" />
    </>
  ),
  wordpress: (
    <>
      <rect x="6" y="8" width="68" height="48" rx="4" />
      <path d="M6 18h68" />
      <rect className="ca-gold" x="12" y="24" width="24" height="16" rx="2" />
      <path d="M42 26h26M42 32h26M42 38h18M12 46h56" />
    </>
  ),
  data: (
    <>
      <path d="M8 56h40M14 56V40M24 56V30M34 56V36M44 56V24" />
      <path d="M12 34l12-10 10 6 12-14" />
      <circle className="ca-gold" cx="58" cy="22" r="12" />
      <path d="M66 31l8 8M53 26l4-10 4 10M55 22h4" />
    </>
  ),
  app: (
    <>
      <rect x="24" y="4" width="32" height="56" rx="5" />
      <path d="M36 54h8" />
      <rect className="ca-gold" x="30" y="14" width="8" height="8" rx="2" />
      <rect x="42" y="14" width="8" height="8" rx="2" />
      <rect x="30" y="28" width="8" height="8" rx="2" />
      <rect x="42" y="28" width="8" height="8" rx="2" />
    </>
  ),
};

export default function CourseArt({ name }: { name: CourseArtKey }) {
  return (
    <svg className="cs-art-icon" viewBox="0 0 80 64" aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  );
}
