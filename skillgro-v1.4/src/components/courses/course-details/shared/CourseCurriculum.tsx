"use client";
import { useState } from "react";
import type { CourseCurriculum as CurriculumData } from "@/data/inner-data/InnerCourseData";

/** Curriculum tab: one accordion row per module, first module open. */
const CourseCurriculum = ({ curriculum }: { curriculum: CurriculumData }) => {
   const [open, setOpen] = useState<number | null>(0);

   return (
      <div className="courses__curriculum-wrap">
         <h3 className="title">Course Curriculum</h3>
         {curriculum.intro && <p>{curriculum.intro}</p>}
         <div className="accordion">
            {curriculum.modules.map((module, i) => {
               const isOpen = open === i;
               return (
                  <div key={module.title} className="accordion-item">
                     <h2 className="accordion-header">
                        <button
                           type="button"
                           className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                           aria-expanded={isOpen}
                           aria-controls={`curriculum-module-${i}`}
                           onClick={() => setOpen(isOpen ? null : i)}
                        >
                           {module.title}
                        </button>
                     </h2>
                     <div id={`curriculum-module-${i}`} className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                        <div className="accordion-body">
                           <ul className="list-wrap">
                              {module.topics.map((topic, t) => (
                                 <li key={t} className="course-item">
                                    <span className="course-item-link">
                                       <span className="item-name">{topic}</span>
                                    </span>
                                 </li>
                              ))}
                           </ul>
                        </div>
                     </div>
                  </div>
               );
            })}
         </div>
      </div>
   );
};

export default CourseCurriculum;
