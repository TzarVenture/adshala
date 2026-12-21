// /src/app/[category]/page.tsx
// Course enquiry pages: /<course-sku>-enquiry-now, one per course in InnerCourseData.
// The old category landing pages that also lived here now 301 to their course pages
// (see CATEGORY_REDIRECTS in next.config.ts); any other slug is a 404.
// In Next.js 15+, `params` is a Promise and must be awaited.

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";
import Wrapper from "@/layouts/Wrapper";
import ScrollToTopOnMount from "./ScrollToTopOnMount";

import courses_data from "@/data/inner-data/InnerCourseData";
import EnquiryHero from "@/components/courses/course-enquiry/EnquiryHero";

const ENQUIRY_SUFFIX = "-enquiry-now";

type Props = {
  params: Promise<{ category: string }>;
};

/** The course for an enquiry slug, or undefined for anything else. */
const courseFor = (slug: string) =>
  slug.endsWith(ENQUIRY_SUFFIX)
    ? courses_data.find((c) => c.sku === slug.slice(0, -ENQUIRY_SUFFIX.length))
    : undefined;

// Pre-render every enquiry page at build time
export function generateStaticParams() {
  return courses_data.map((course) => ({ category: `${course.sku}${ENQUIRY_SUFFIX}` }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const course = courseFor(category);

  if (!course) {
    return { title: "Page Not Found | Adsshala" };
  }

  return {
    title: `${course.title} Enquiry Now | Adsshala`,
    description: `Enquire now for ${course.title} at Adsshala. Get detailed information regarding batches, syllabus, pricing, mode, and placement support.`,
    openGraph: {
      title: `${course.title} Enquiry Now | Adsshala`,
      description: `Enquire now for ${course.title} at Adsshala.`,
      url: `https://adshalaa.com/${category}`,
      siteName: "Adsshala",
      type: "website",
    },
  };
}

export default async function EnquiryPage({ params }: Props) {
  const { category } = await params;
  const course = courseFor(category);

  if (!course) {
    notFound();
  }

  return (
    <Wrapper>
      <ScrollToTopOnMount />
      <HeaderOne />
      <main className="main-area fix" style={{ backgroundColor: "#ffffff" }}>
        <EnquiryHero course={course} />
      </main>
      <FooterOne />
    </Wrapper>
  );
}
