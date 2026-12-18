'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import CourseSidebar from './CourseSidebar';
import CourseTop, { type CourseSort } from './CourseTop';
import CourseCardItem from '@/components/homes/home-one/course-slider/CourseCardItem';
import BrochurePopup from '@/components/common/BrochurePopup';
import EnquiryLeadPopup from '@/components/common/popups/EnquiryLeadPopup';
import { COURSE_CATALOG, type CatalogCourse, type CourseCategory } from '@/data/course-catalog';
import './courses-grid.css';

const feeOf = (c: CatalogCourse) => c.fees.offline ?? c.fees.fee ?? 0;
/** "6 Months (Weekends)" -> 6 */
const monthsOf = (c: CatalogCourse) => parseFloat(c.duration) || 0;

const matches = (c: CatalogCourse, query: string) =>
   [c.title, c.category, c.summary, c.short, ...c.tools.map((t) => t.name)].join(' ').toLowerCase().includes(query);

/** /courses: all 9 courses, same cards and order as the homepage slider, with a category filter,
    sorting and grid/list view. Supports ?q= search from the header. */
const CourseArea = () => {
   const searchParams = useSearchParams();
   const rawQuery = (searchParams.get('q') || '').trim();
   const query = rawQuery.toLowerCase();

   const [category, setCategory] = useState<CourseCategory | ''>('');
   const [sort, setSort] = useState<CourseSort>('');
   const [view, setView] = useState(0); // 0 = grid, 1 = list
   const [brochureFor, setBrochureFor] = useState<string | null>(null);
   const [enquireFor, setEnquireFor] = useState<string | null>(null);

   const searched = query ? COURSE_CATALOG.filter((c) => matches(c, query)) : COURSE_CATALOG;

   // Categories in the order they first appear in the course list
   const categoryNames = [...new Set(COURSE_CATALOG.map((c) => c.category))];
   const categories = categoryNames.map((name) => ({ name, count: searched.filter((c) => c.category === name).length }));

   const courses = searched.filter((c) => !category || c.category === category);
   if (sort === 'fee-asc') courses.sort((a, b) => feeOf(a) - feeOf(b));
   if (sort === 'fee-desc') courses.sort((a, b) => feeOf(b) - feeOf(a));
   if (sort === 'duration') courses.sort((a, b) => monthsOf(a) - monthsOf(b));

   return (
      <section className="all-courses-area section-py-120 cg-section">
         <div className="container">
            <div className="row">
               <CourseSidebar categories={categories} total={searched.length} selected={category} onSelect={setCategory} />
               <div className="col-xl-9 col-lg-8">
                  {rawQuery && (
                     <div className="cg-search">
                        <span>Showing results for: <strong>&quot;{rawQuery}&quot;</strong></span>
                        <Link href="/courses" className="cg-search__clear">Clear search <i className="fas fa-times" aria-hidden="true"></i></Link>
                     </div>
                  )}

                  <CourseTop shown={courses.length} total={COURSE_CATALOG.length} sort={sort} onSort={setSort} view={view} onView={setView} />

                  {courses.length > 0 ? (
                     <div className={`cg-grid${view === 1 ? ' is-list' : ''}`}>
                        {courses.map((course) => (
                           <CourseCardItem key={course.title} course={course} onBrochure={setBrochureFor} onEnquire={setEnquireFor} />
                        ))}
                     </div>
                  ) : (
                     <p className="cg-empty">No courses found{rawQuery ? ' for this search' : ''}.</p>
                  )}
               </div>
            </div>
         </div>

         <BrochurePopup isOpen={brochureFor !== null} onClose={() => setBrochureFor(null)} defaultCourse={brochureFor ?? undefined} />
         {enquireFor !== null && (
            <EnquiryLeadPopup onClose={() => setEnquireFor(null)} defaultCourse={enquireFor} source="Courses page card" />
         )}
      </section>
   );
};

export default CourseArea;
