"use client";
import useInView from "@/hooks/useInView";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";
import ProjectArt from "./ProjectArt";

/** "Practical Work": one illustrated card per project, art draws in on scroll. */
const CourseProjects = ({ course }: { course: CourseDataType }) => {
   const { ref, inView } = useInView<HTMLElement>(0.15);
   if (!course.projects || course.projects.length === 0) return null;

   return (
      <section ref={ref} className={`course-section course-projects-section${inView ? " is-visible" : ""}`}>
         <div className="container">
            <div className="section__title text-center mb-40">
               <span className="sub-title">Practical Work</span>
               <h2 className="title">Projects you&apos;ll build</h2>
            </div>
            <ul className="course-projects list-wrap">
               {course.projects.map((project, i) => (
                  <li key={project.title} className="course-projects__item" style={{ ["--i" as string]: i }}>
                     <div className="course-projects__art">
                        <ProjectArt art={project.art} />
                     </div>
                     <h3 className="course-projects__title">{project.title}</h3>
                     <p>{project.text}</p>
                  </li>
               ))}
            </ul>
         </div>
      </section>
   );
};

export default CourseProjects;
