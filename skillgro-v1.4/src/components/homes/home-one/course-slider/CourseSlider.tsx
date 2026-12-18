"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import CourseCardItem from "./CourseCardItem";
import BrochurePopup from "@/components/common/BrochurePopup";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import { COURSE_CATALOG, type CourseCategory } from "@/data/course-catalog";
import "@/styles/ads-slider-arrows.css";
import "./course-slider.css";

export const TABS: { label: string; categories: CourseCategory[] | null }[] = [
  { label: "All Courses", categories: null },
  { label: "Development", categories: ["Web Development", "App Development"] },
  { label: "Data Science", categories: ["Data Science & AI"] },
  { label: "Marketing", categories: ["Digital Marketing"] },
  { label: "Design", categories: ["Design"] },
];

/** Homepage: all courses in a slider with category tabs. */
export default function CourseSlider() {
  const [tab, setTab] = useState(0);
  const [brochureFor, setBrochureFor] = useState<string | null>(null);
  const [enquireFor, setEnquireFor] = useState<string | null>(null);

  return (
    <section className="cs-section" aria-labelledby="cs-heading">
      <div className="container">
        <div className="section__title text-center cs-head">
          <h2 id="cs-heading" className="title">Explore Our Best Certification Courses</h2>
        </div>

        <div className="cs-tabs" role="tablist" aria-label="Course categories">
          {TABS.map((t, i) => (
            <button key={t.label} type="button" role="tab" aria-selected={tab === i} className={tab === i ? "is-active" : undefined} onClick={() => setTab(i)}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="cs-slider">
          <button type="button" className="ads-arrow ads-arrow--yellow ads-arrow--prev cs-nav--prev" aria-label="Previous courses"><i className="flaticon-arrow-right" aria-hidden="true"></i></button>
          <Swiper
            key={tab}
            modules={[Navigation, Pagination, A11y]}
            navigation={{ prevEl: ".cs-nav--prev", nextEl: ".cs-nav--next" }}
            pagination={{ el: ".cs-pagination", clickable: true }}
            spaceBetween={24}
            slidesPerView={1.08}
            breakpoints={{
              576: { slidesPerView: 1.4 },
              768: { slidesPerView: 2 },

              992: { slidesPerView: 3 },
            }}
          >
            {COURSE_CATALOG.filter((c) => !TABS[tab].categories || TABS[tab].categories!.includes(c.category)).map((course) => (
              <SwiperSlide key={course.title} className="cs-slide">
                <CourseCardItem course={course} onBrochure={setBrochureFor} onEnquire={setEnquireFor} />
              </SwiperSlide>
            ))}
          </Swiper>
          <button type="button" className="ads-arrow ads-arrow--yellow ads-arrow--next cs-nav--next" aria-label="Next courses"><i className="flaticon-arrow-right" aria-hidden="true"></i></button>
        </div>
        <div className="cs-pagination"></div>
      </div>

      <BrochurePopup isOpen={brochureFor !== null} onClose={() => setBrochureFor(null)} defaultCourse={brochureFor ?? undefined} />
      {enquireFor !== null && (
        <EnquiryLeadPopup onClose={() => setEnquireFor(null)} defaultCourse={enquireFor} source="Homepage course card" />
      )}
    </section>
  );
}
