"use client";

import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import CardScene from "./CardScenes";
import BrochurePopup from "@/components/common/BrochurePopup";
import EmiBadge from "@/components/common/EmiBadge";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import { COURSE_CATALOG, formatINR, type CatalogCourse, type CourseCategory } from "@/data/course-catalog";
import BtnArrow from "@/svg/BtnArrow";
import "@/styles/ads-slider-arrows.css";
import "./course-slider.css";

const TABS: { label: string; categories: CourseCategory[] | null }[] = [
  { label: "All Courses", categories: null },
  { label: "Development", categories: ["Web Development", "App Development"] },
  { label: "Data Science", categories: ["Data Science & AI"] },
  { label: "Marketing", categories: ["Digital Marketing"] },
  { label: "Design", categories: ["Design"] },
];

function feeText(fees: CatalogCourse["fees"]): string | null {
  if (fees.offline !== undefined && fees.online !== undefined) {
    return `${formatINR(fees.offline)} classroom / ${formatINR(fees.online)} online`;
  }
  return fees.fee !== undefined ? formatINR(fees.fee) : null;
}

function CourseCardItem({ course, onBrochure, onEnquire }: {
  course: CatalogCourse;
  onBrochure: (title: string) => void;
  onEnquire: (title: string) => void;
}) {
  const fee = feeText(course.fees);
  return (
    <article className="cs-card">
      <div className="cs-card__panel">
        <div className="cs-card__thumb">
          <CardScene art={course.art} />
          <span className="cs-card__batch">Batches starting soon</span>
        </div>
        <ul className="cs-card__tools" aria-label="Tools covered">
          {course.tools.map((t) => (
            <li key={t.name}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
              <img src={t.logo} alt="" width={26} height={26} loading="lazy" />
              <span>{t.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="cs-card__body">
        {course.badges.length > 0 && (
          <ul className="cs-card__badges">
            {course.badges.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
        <h3 className="cs-card__title">
          {course.href ? <Link href={course.href}>{course.title}</Link> : course.title}
        </h3>
        <p className="cs-card__summary">{course.short}</p>

        <ul className="cs-card__meta">
          <li><i className="far fa-clock" aria-hidden="true"></i>{course.duration}, {course.mode}</li>
          {fee && (
            <li className="cs-card__fee">
              <i className="fas fa-rupee-sign" aria-hidden="true"></i>
              <span>{fee}</span>
              {course.fees.original !== undefined && <s>{formatINR(course.fees.original)}</s>}
              <small className="cs-card__gst">*GST Tax Included</small>
              <EmiBadge className="cs-card__emi" />
            </li>
          )}
        </ul>

        <div className="cs-card__actions">
          <button type="button" className="btn btn-border cs-btn" onClick={() => onBrochure(course.title)}>
            <span><span className="cs-btn__long">Download </span>Brochure</span>
          </button>
          {course.href ? (
            <Link href={course.href} className="btn arrow-btn cs-btn">Know More <BtnArrow /></Link>
          ) : (
            <button type="button" className="btn arrow-btn cs-btn" onClick={() => onEnquire(course.title)}>Enquire Now <BtnArrow /></button>
          )}
        </div>
      </div>
    </article>
  );
}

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
