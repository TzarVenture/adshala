import type { ReactNode } from "react";

// 32 x 32 line icons, drawn in the brand yellow on the green band.
const ICONS: Record<string, ReactNode> = {
   internship: (
      <>
         <rect x="4" y="10" width="24" height="17" rx="2" />
         <path d="M11 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M4 17h24M14 17v3h4v-3" />
      </>
   ),
   placement: (
      <>
         <circle cx="12" cy="10" r="4" />
         <path d="M4 26c0-5 3.5-8 8-8s8 3 8 8" />
         <path d="M20 14l3 3 6-7" />
      </>
   ),
   certificate: (
      <>
         <rect x="3" y="5" width="26" height="18" rx="2" />
         <path d="M8 11h12M8 16h8" />
         <circle cx="23" cy="20" r="4" />
         <path d="M21 23.5 20 29l3-2 3 2-1-5.5" />
      </>
   ),
   projects: (
      <>
         <rect x="3" y="6" width="26" height="17" rx="2" />
         <path d="M12 12l-3 3 3 3M20 12l3 3-3 3M17 11l-2 8M11 27h10M16 23v4" />
      </>
   ),
};

const ITEMS = [
   { icon: "internship", title: "Paid Internship", text: "Work as a paid intern after the course and earn an internship certificate." },
   { icon: "placement", title: "Placement Support", text: "Resume help, interview practice and job openings shared with you." },
   { icon: "certificate", title: "Adsshala Certificate", text: "A course certificate from Adsshala when you finish." },
   { icon: "projects", title: "Practical Projects", text: "Hands-on projects in every module for your portfolio." },
];

/** Green band of key facts that overlaps the bottom of the hero. Only confirmed claims. */
const CourseHighlights = () => (
   <section className="course-highlights" aria-label="Course highlights">
      <div className="container">
         <ul className="course-highlights__band list-wrap">
            {ITEMS.map((item) => (
               <li key={item.title} className="course-highlights__item">
                  <svg className="course-highlights__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                     {ICONS[item.icon]}
                  </svg>
                  <div>
                     <h3 className="course-highlights__title">{item.title}</h3>
                     <p>{item.text}</p>
                  </div>
               </li>
            ))}
         </ul>
      </div>
   </section>
);

export default CourseHighlights;
