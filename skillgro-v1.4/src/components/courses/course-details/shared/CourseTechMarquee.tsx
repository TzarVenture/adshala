import { COURSE_CATALOG } from "@/data/course-catalog";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";

/** Scrolling strip of the course's tools. The list is drawn twice so the loop has no gap. */
const CourseTechMarquee = ({ course }: { course: CourseDataType }) => {
   const entry = COURSE_CATALOG.find((c) => c.href === `/course-details/${course.sku}`);
   const tools = entry?.stack ?? entry?.tools ?? [];
   if (tools.length === 0) return null;

   const row = (hidden: boolean) => (
      <ul className="course-marquee__row list-wrap" aria-hidden={hidden || undefined}>
         {tools.map((tool) => (
            <li key={tool.name} className="course-marquee__item">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img src={tool.logo} alt="" width={36} height={36} loading="lazy" />
               <span>{tool.name}</span>
            </li>
         ))}
      </ul>
   );

   return (
      <section className="course-section course-marquee">
         <div className="container">
            <div className="section__title text-center mb-40">
               <span className="sub-title">Tech Stack</span>
               <h2 className="title">Tools &amp; Technologies You&apos;ll Master</h2>
            </div>
         </div>
         <div className="course-marquee__viewport">
            <div className="course-marquee__track">
               {row(false)}
               {row(true)}
            </div>
         </div>
      </section>
   );
};

export default CourseTechMarquee;
