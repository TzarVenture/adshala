import type { NextConfig } from "next";

const COURSE_REDIRECTS: [string, string][] = [
  ["certification-in-advanced-digital-marketing-and-ai-mumbai", "digital-marketing-course-in-mumbai"],
  ["certification-in-web-development-in-mumbai", "wordpress-shopify-web-development-course-in-mumbai"],
  ["advanced-seo-certification-in-mumbai", "seo-course-in-mumbai"],
  ["marketplace-specialist-program-in-mumbai", "marketplace-management-course-in-mumbai"],
  ["certification-in-advanced-graphic-design-and-ai-mumbai", "graphic-design-course-in-mumbai"],
  ["mastery-in-social-media-management-in-mumbai", "social-media-marketing-course-in-mumbai"]
];

// Old category landing pages (served by app/[category]) now point to the matching course page.
const CATEGORY_REDIRECTS: [string, string][] = [
  ["certification-in-advanced-digital-marketing-and-ai-in-mumbai", "digital-marketing-course-in-mumbai"],
  ["certification-in-web-development-in-mumbai", "wordpress-shopify-web-development-course-in-mumbai"],
  ["advanced-seo-certification-in-mumbai", "seo-course-in-mumbai"],
  ["marketplace-specialist-program-in-mumbai", "marketplace-management-course-in-mumbai"],
  ["certification-in-advanced-graphic-design-and-ai-in-mumbai", "graphic-design-course-in-mumbai"],
  ["mastery-in-social-media-management-in-mumbai", "social-media-marketing-course-in-mumbai"]
];

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Serve images as-is: Vercel's image optimization quota is exhausted and
  // /_next/image returns 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED.
  images: {
    unoptimized: true,
  },
  // Course pages moved to search-friendly URLs (December 2026); keep old links and rankings working.
  async redirects() {
    return [
      ...COURSE_REDIRECTS.flatMap(([from, to]) => [
        { source: `/course-details/${from}`, destination: `/course-details/${to}`, permanent: true },
        { source: `/${from}-enquiry-now`, destination: `/${to}-enquiry-now`, permanent: true },
      ]),
      ...CATEGORY_REDIRECTS.map(([from, to]) => (
        { source: `/${from}`, destination: `/course-details/${to}`, permanent: true }
      )),
    ];
  },
};

export default nextConfig;
