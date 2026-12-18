import { COURSE_CATALOG } from "@/data/course-catalog";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";
import BrandLogo from "@/components/common/BrandLogo/BrandLogo";
import BannerScene from "./BannerScenes";
import "./course-banner.css";

/**
 * Course page banner drawn in code instead of a photo: the course name,
 * "Certification", the tech logos and an illustration of the course.
 * It reflows on small screens (text first, art below), so it never crops.
 */
const CourseBanner = ({ course }: { course: CourseDataType }) => {
   const entry = COURSE_CATALOG.find((c) => c.href === `/course-details/${course.sku}`);
   const name = course.title.replace(/\s*Certification$/i, "");
   const tools = (entry?.tools ?? []).slice(0, 5);

   return (
      <figure className="cb" aria-label={`${course.title} at Adsshala`}>
         <div className="cb__text">
            <BrandLogo height={42} mobileHeight={34} href={null} className="cb__logo" />
            <p className="cb__name">{name}</p>
            <p className="cb__cert">Certification</p>
            {tools.length > 0 && (
               <ul className="cb__tools" aria-label="Tools you will learn">
                  {tools.map((tool) => (
                     <li key={tool.name} title={tool.name}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={tool.logo} alt={tool.name} width={30} height={30} />
                     </li>
                  ))}
               </ul>
            )}
         </div>
         <div className="cb__art">
            <BannerScene art={entry?.art ?? "marketing"} />
         </div>
      </figure>
   );
};

export default CourseBanner;
