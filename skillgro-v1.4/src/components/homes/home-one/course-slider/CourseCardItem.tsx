"use client";

import Link from "next/link";
import CardScene from "./CardScenes";
import EmiBadge from "@/components/common/EmiBadge";
import { formatINR, type CatalogCourse } from "@/data/course-catalog";
import BtnArrow from "@/svg/BtnArrow";
import "./course-slider.css";

function feeText(fees: CatalogCourse["fees"]): string | null {
  if (fees.offline !== undefined && fees.online !== undefined) {
    return `${formatINR(fees.offline)} classroom / ${formatINR(fees.online)} online`;
  }
  return fees.fee !== undefined ? formatINR(fees.fee) : null;
}

/** Course card used by the homepage slider and the /courses page. */
export default function CourseCardItem({ course, onBrochure, onEnquire }: {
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
            <span>Brochure</span>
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

