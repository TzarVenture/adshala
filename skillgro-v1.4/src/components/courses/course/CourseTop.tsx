"use client"
import type { JSX } from "react";
import type { CourseCategory } from "@/data/course-catalog";

export type CourseSort = "" | "fee-asc" | "fee-desc" | "duration";

interface CourseTopProps {
   /** Categories in site order, with how many courses each has (after any search). */
   categories: { name: CourseCategory; count: number }[];
   /** Courses matching the search, before the category filter. */
   searchedTotal: number;
   category: CourseCategory | "";
   onCategory: (category: CourseCategory | "") => void;
   shown: number;
   total: number;
   sort: CourseSort;
   onSort: (sort: CourseSort) => void;
   view: number;
   onView: (view: number) => void;
}

interface TitleType {
   id: number;
   label: string;
   icon: JSX.Element;
}

const tab_title: TitleType[] = [
   {
      id: 1,
      label: "Grid view",
      icon: (<><svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M4.5 6C4.5 6.55 4.95 7 5.5 7H8.5C9.05 7 9.5 6.55 9.5 6V3C9.5 2.45 9.05 2 8.5 2H5.5C4.95 2 4.5 2.45 4.5 3V6Z" fill="currentColor" />
         <path d="M10.5 6C10.5 6.55 10.95 7 11.5 7H14.5C15.05 7 15.5 6.55 15.5 6V3C15.5 2.45 15.05 2 14.5 2H11.5C10.95 2 10.5 2.45 10.5 3V6Z" fill="currentColor" />
         <path d="M4.5 14C4.5 14.55 4.95 15 5.5 15H8.5C9.05 15 9.5 14.55 9.5 14V11C9.5 10.45 9.05 10 8.5 10H5.5C4.95 10 4.5 10.45 4.5 11V14Z" fill="currentColor" />
         <path d="M10.5 14C10.5 14.55 10.95 15 11.5 15H14.5C15.05 15 15.5 14.55 15.5 14V11C15.5 10.45 15.05 10 14.5 10H11.5C10.95 10 10.5 10.45 10.5 11V14Z" fill="currentColor" />
         <path d="M4.5 3V6C4.5 6.55 4.95 7 5.5 7H8.5C9.05 7 9.5 6.55 9.5 6V3C9.5 2.45 9.05 2 8.5 2H5.5C4.95 2 4.5 2.45 4.5 3Z" fill="currentColor" />
      </svg></>),
   },
   {
      id: 2,
      label: "List view",
      icon: (<> <svg width="19" height="15" viewBox="0 0 19 15" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M1.5 6C0.67 6 0 6.67 0 7.5C0 8.33 0.67 9 1.5 9C2.33 9 3 8.33 3 7.5C3 6.67 2.33 6 1.5 6ZM1.5 0C0.67 0 0 0.67 0 1.5C0 2.33 0.67 3 1.5 3C2.33 3 3 2.33 3 1.5C3 0.67 2.33 0 1.5 0ZM1.5 12C0.67 12 0 12.68 0 13.5C0 14.32 0.68 15 1.5 15C2.32 15 3 14.32 3 13.5C3 12.68 2.33 12 1.5 12ZM5.5 14.5H17.5C18.05 14.5 18.5 14.05 18.5 13.5C18.5 12.95 18.05 12.5 17.5 12.5H5.5C4.95 12.5 4.5 12.95 4.5 13.5C4.5 14.05 4.95 14.5 5.5 14.5ZM5.5 8.5H17.5C18.05 8.5 18.5 8.05 18.5 7.5C18.5 6.95 18.05 6.5 17.5 6.5H5.5C4.95 6.5 4.5 6.95 4.5 7.5C4.5 8.05 4.95 8.5 5.5 8.5ZM4.5 1.5C4.5 2.05 4.95 2.5 5.5 2.5H17.5C18.05 2.5 18.5 2.05 18.5 1.5C18.5 0.95 18.05 0.5 17.5 0.5H5.5C4.95 0.5 4.5 0.95 4.5 1.5Z" fill="currentColor" />
      </svg></>),
   },
];

/** Toolbar above the /courses list: category filter, then result count, sort and grid/list view. */
const CourseTop = ({ categories, searchedTotal, category, onCategory, shown, total, sort, onSort, view, onView }: CourseTopProps) => {
   const options: { name: CourseCategory | ""; label: string; count: number }[] = [
      { name: "", label: "All Courses", count: searchedTotal },
      ...categories.map((c) => ({ name: c.name, label: c.name, count: c.count })),
   ];

   return (
      <div className="courses-top-wrap cg-toolbar">
         <div className="cg-cats" role="group" aria-label="Filter by category">
            {options.map((o) => (
               <button
                  key={o.label}
                  type="button"
                  className={`cg-cat${category === o.name ? " is-active" : ""}`}
                  aria-pressed={category === o.name}
                  disabled={o.count === 0}
                  onClick={() => onCategory(o.name)}
               >
                  {o.label} <span className="cg-cat__count">{o.count}</span>
               </button>
            ))}
         </div>

         <div className="cg-toolbar__row">
            <div className="courses-top-left">
               <p>Showing {shown} of {total} {total === 1 ? "course" : "courses"}</p>
            </div>
            <div className="cg-toolbar__controls">
               <div className="courses-top-right m-0">
                  <label className="sort-by" htmlFor="courses-sort">Sort By:</label>
                  <div className="courses-top-right-select cg-sort">
                     <select id="courses-sort" onChange={(e) => onSort(e.target.value as CourseSort)} value={sort} name="orderby" className="orderby">
                        <option value="">Default order</option>
                        <option value="fee-asc">Fee: low to high</option>
                        <option value="fee-desc">Fee: high to low</option>
                        <option value="duration">Duration: shortest first</option>
                     </select>
                  </div>
               </div>
               <ul className="nav nav-tabs courses__nav-tabs" role="tablist">
                  {tab_title.map((tab, index) => (
                     <li key={tab.id} className="nav-item" role="presentation">
                        <button type="button" aria-label={tab.label} aria-pressed={view === index} className={`nav-link ${view === index ? "active" : ""}`} onClick={() => onView(index)}>{tab.icon}</button>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </div>
   )
}

export default CourseTop;
