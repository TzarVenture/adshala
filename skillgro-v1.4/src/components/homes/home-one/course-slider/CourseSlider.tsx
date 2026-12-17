"use client";

import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import BrochurePopup from "@/components/common/BrochurePopup";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import { COURSE_CATALOG, formatINR, type CatalogCourse } from "@/data/course-catalog";
import "./course-slider.css";

function Fees({ fees }: { fees: CatalogCourse["fees"] }) {
  if (fees.offline !== undefined && fees.online !== undefined) {
    return (
      <div className="cs-card__fees cs-card__fees--split">
        <span><small>Offline</small> {formatINR(fees.offline)}</span>
        <span><small>Online</small> {formatINR(fees.online)}</span>
        {fees.original !== undefined && <s>{formatINR(fees.original)}</s>}
      </div>
    );
  }
  if (fees.fee === undefined) return null;
  return (
    <div className="cs-card__fees">
      <span>{formatINR(fees.fee)}</span>
      {fees.original !== undefined && <s>{formatINR(fees.original)}</s>}
    </div>
  );
}

function CourseCardItem({ course, onBrochure, onEnquire }: {
  course: CatalogCourse;
  onBrochure: (title: string) => void;
  onEnquire: (title: string) => void;
}) {
  return (
    <article className="cs-card">
      <div className="cs-card__top">
        <span className="cs-card__batch"><span className="cs-card__dot" aria-hidden="true"></span>Batches starting soon</span>
        <span className="cs-card__category">{course.category}</span>
      </div>

      <ul className="cs-card__tools" aria-label="Tools covered">
        {course.tools.map((t) => (
          <li key={t.name}>
            <span className="cs-card__tool-logo">
              {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG logos */}
              <img src={t.logo} alt="" width={26} height={26} loading="lazy" />
            </span>
            <span className="cs-card__tool-name">{t.name}</span>
          </li>
        ))}
      </ul>

      {course.badges.length > 0 && (
        <ul className="cs-card__badges">
          {course.badges.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}

      <h3 className="cs-card__title">
        {course.href ? <Link href={course.href}>{course.title}</Link> : course.title}
      </h3>
      <p className="cs-card__summary">{course.summary}</p>

      <ul className="cs-card__meta">
        <li><i className="far fa-clock" aria-hidden="true"></i>{course.duration}</li>
        <li><i className="fas fa-chalkboard-teacher" aria-hidden="true"></i>{course.mode}</li>
      </ul>

      <Fees fees={course.fees} />

      <div className="cs-card__actions">
        <button type="button" className="cs-btn cs-btn--outline" onClick={() => onBrochure(course.title)}>
          <i className="fas fa-download" aria-hidden="true"></i> Brochure
        </button>
        {course.href ? (
          <Link href={course.href} className="cs-btn cs-btn--solid">
            Know More <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </Link>
        ) : (
          <button type="button" className="cs-btn cs-btn--solid" onClick={() => onEnquire(course.title)}>
            Enquire Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
        )}
      </div>
    </article>
  );
}

/** Homepage: all courses in a slider, itvedant-style, in Adsshala colours. */
export default function CourseSlider() {
  const [brochureFor, setBrochureFor] = useState<string | null>(null);
  const [enquireFor, setEnquireFor] = useState<string | null>(null);

  return (
    <section className="cs-section" aria-labelledby="cs-heading">
      <svg className="cs-art" viewBox="0 0 400 200" aria-hidden="true" focusable="false">
        <path className="cs-art__line" d="M0 150 C80 150 90 60 170 60 S260 140 330 120 S390 40 400 40" />
        <path className="cs-art__line cs-art__line--2" d="M0 180 C100 180 120 100 200 100 S300 170 400 150" />
        <circle className="cs-art__node" cx="170" cy="60" r="4" />
        <circle className="cs-art__node" cx="330" cy="120" r="4" />
      </svg>

      <div className="container">
        <div className="cs-head">
          <span className="cs-head__eyebrow">Courses</span>
          <h2 id="cs-heading" className="cs-head__title">Accelerate Your Career with Industry‑Ready Courses</h2>
          <p className="cs-head__text">Practical, AI-powered training in digital marketing, design, web and app development, and data science, taught in Mumbai and online.</p>
        </div>

        <div className="cs-slider">
          <button type="button" className="cs-nav cs-nav--prev" aria-label="Previous courses"><i className="fas fa-chevron-left" aria-hidden="true"></i></button>
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            navigation={{ prevEl: ".cs-nav--prev", nextEl: ".cs-nav--next" }}
            pagination={{ el: ".cs-pagination", clickable: true }}
            spaceBetween={24}
            slidesPerView={1.08}
            breakpoints={{
              576: { slidesPerView: 1.4 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
          >
            {COURSE_CATALOG.map((course) => (
              <SwiperSlide key={course.title} className="cs-slide">
                <CourseCardItem course={course} onBrochure={setBrochureFor} onEnquire={setEnquireFor} />
              </SwiperSlide>
            ))}
          </Swiper>
          <button type="button" className="cs-nav cs-nav--next" aria-label="Next courses"><i className="fas fa-chevron-right" aria-hidden="true"></i></button>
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
