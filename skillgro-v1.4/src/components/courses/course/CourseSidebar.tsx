"use client"
import type { CourseCategory } from "@/data/course-catalog";

interface CourseSidebarProps {
   /** Categories in site order, with how many courses each has (after any search). */
   categories: { name: CourseCategory; count: number }[];
   total: number;
   selected: CourseCategory | "";
   onSelect: (category: CourseCategory | "") => void;
}

/** Category filter beside the /courses list. One category at a time; "All Courses" clears it. */
const CourseSidebar = ({ categories, total, selected, onSelect }: CourseSidebarProps) => {
   const options: { name: CourseCategory | ""; label: string; count: number }[] = [
      { name: "", label: "All Courses", count: total },
      ...categories.map((c) => ({ name: c.name, label: c.name, count: c.count })),
   ];

   return (
      <div className="col-xl-3 col-lg-4">
         <aside className="courses__sidebar">
            <div className="courses-widget">
               <h4 className="widget-title">Categories</h4>
               <div className="courses-cat-list">
                  <ul className="list-wrap">
                     {options.map((o, i) => (
                        <li key={o.label}>
                           <div className="form-check">
                              <input
                                 className="form-check-input"
                                 type="checkbox"
                                 id={`cat_${i}`}
                                 checked={selected === o.name}
                                 disabled={o.count === 0}
                                 onChange={() => onSelect(selected === o.name ? "" : o.name)}
                              />
                              <label className="form-check-label" htmlFor={`cat_${i}`}>
                                 {o.label} ({o.count})
                              </label>
                           </div>
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </aside>
      </div>
   );
}

export default CourseSidebar;
