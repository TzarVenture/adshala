import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CourseDetailsArea from "@/components/courses/course-details/CourseDetailsArea";
import CourseHero from "@/components/courses/course-details/shared/CourseHero";
import CourseHighlights from "@/components/courses/course-details/shared/CourseHighlights";
import CourseYourPath from "@/components/courses/course-details/shared/CourseYourPath";
import CourseTechMarquee from "@/components/courses/course-details/shared/CourseTechMarquee";
import CareerPath from "@/components/homes/home-one/career-path/CareerPath";
import CourseProjects from "@/components/courses/course-details/shared/CourseProjects";
import CourseFaq from "@/components/courses/course-details/shared/CourseFaq";
import courses_data from "@/data/inner-data/InnerCourseData";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderOne from "@/layouts/headers/HeaderOne";
import Wrapper from "@/layouts/Wrapper";

type Props = {
   params: Promise<{ id: string[] }>;
};

const findCourse = (sku: string) => courses_data.find((item) => item.sku === sku);

export function generateStaticParams() {
   return courses_data.filter((c) => c.sku).map((c) => ({ id: [c.sku as string] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
   const { id } = await params;
   const course = findCourse(id[0]);
   if (!course) return { title: "Course not found | Adsshala" };
   const heading = course.seoHeading ?? course.title;
   return {
      title: `${heading} | Adsshala`,
      description: course.desc,
      alternates: { canonical: `https://www.adshalaa.com/course-details/${course.sku}` },
      openGraph: { title: `${heading} | Adsshala`, description: course.desc },
   };
}

export default async function Page({ params }: Props) {
   const { id } = await params;
   const single_course = findCourse(id[0]);

   if (!single_course) {
      notFound();
   }

   return (
      <Wrapper>
         <HeaderOne />
         <main className="main-area fix">
            <CourseHero course={single_course} />
            <CourseHighlights />
            <CourseDetailsArea single_course={single_course} />
            <CourseYourPath course={single_course} />
            <CourseProjects course={single_course} />
            <CourseTechMarquee course={single_course} />
            <CareerPath />
            <CourseFaq course={single_course} />
         </main>
         <FooterOne />
      </Wrapper>
   )
}
