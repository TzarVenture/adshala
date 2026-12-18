"use client";
import useInView from "@/hooks/useInView";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";

const STEPS = ["Learn", "Build", "Intern", "Get hired"];
// Stair nodes, bottom-left to top-right, in the 480 x 360 art box.
const NODES = [
   { x: 70, y: 290 },
   { x: 180, y: 220 },
   { x: 290, y: 150 },
   { x: 400, y: 80 },
];
const STAIRS = "M30 290 H125 V220 H235 V150 H345 V80 H450";

/** "Your Path" section: course-specific text for search plus a line art that draws in on scroll. */
const CourseYourPath = ({ course }: { course: CourseDataType }) => {
   const { ref, inView } = useInView<HTMLElement>(0.25);
   const path = course.path;
   if (!path) return null;
   const roles = course.salaryStats?.roles.map((r) => r.role) ?? [];

   return (
      <section ref={ref} className={`course-section course-yourpath${inView ? " is-visible" : ""}`}>
         <div className="container">
            <div className="row align-items-center">
               <div className="col-lg-6">
                  <div className="section__title mb-25">
                     <span className="sub-title">Your Path</span>
                     <h2 className="title">{path.heading}</h2>
                  </div>
                  {path.text.map((para) => (
                     <p key={para.slice(0, 32)} className="course-yourpath__text">{para}</p>
                  ))}
                  {roles.length > 0 && (
                     <>
                        <h3 className="course-yourpath__roles-title">Jobs you can apply for</h3>
                        <ul className="course-yourpath__roles list-wrap">
                           {roles.map((role) => <li key={role}>{role}</li>)}
                        </ul>
                     </>
                  )}
               </div>
               <div className="col-lg-6">
                  <svg className="course-yourpath__art" viewBox="0 0 480 360" role="img" aria-label="Your path: learn, build, intern, get hired">
                     <path className="yp-flow" d="M20 330 C140 330 150 250 240 230 S380 120 460 40" pathLength={1} />
                     <path className="yp-ground" d="M20 320 H460" />
                     <path className="yp-stairs" d={STAIRS} pathLength={1} />
                     {NODES.map((n, i) => (
                        <g key={STEPS[i]} className="yp-node" style={{ ["--i" as string]: i }}>
                           <circle cx={n.x} cy={n.y} r="14" />
                           <text x={n.x} y={n.y + 5} textAnchor="middle" className="yp-num">{i + 1}</text>
                           <text x={n.x} y={n.y - 24} textAnchor="middle" className="yp-label">{STEPS[i]}</text>
                        </g>
                     ))}
                     <g className="yp-flag">
                        <path d="M446 80 V24" />
                        <path className="yp-flag__cloth" d="M446 26 H476 L467 37 L476 48 H446 Z" />
                     </g>
                  </svg>
               </div>
            </div>
         </div>
      </section>
   );
};

export default CourseYourPath;
