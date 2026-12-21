"use client";
import Link from "next/link";
import { useState } from "react";
import "./CourseDetailsArea.css";
import CourseOverview from "./shared/CourseOverview";
import CourseCurriculum from "./shared/CourseCurriculum";
import CourseCertificateSlots from "./shared/CourseCertificateSlots";
import CourseSidebar from "./shared/CourseSidebar";
import CourseSalaryStats from "./shared/CourseSalaryStats";
import CourseBanner from "./shared/banner/CourseBanner";
import "./shared/course-page.css";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";


/** Course photo, tabs and sidebar. Every course renders the same shared parts from its data. */
const CourseDetailsArea = ({ single_course }: { single_course: CourseDataType }) => {
  const [activeTab, setActiveTab] = useState(0);

  // A tab shows only when the course has content for it.
  const tabs = [
    { title: "Overview", panel: <CourseOverview single_course={single_course} /> },
    { title: "Curriculum", panel: single_course.curriculum ? <CourseCurriculum curriculum={single_course.curriculum} /> : null },
    { title: "Certificates", panel: <CourseCertificateSlots course={single_course} /> },
    { title: "Salary Statistics", panel: single_course.salaryStats ? <CourseSalaryStats stats={single_course.salaryStats} /> : null },
  ].filter((t) => t.panel);

  return (
    <section className="courses__details-area section-py-120">
      <div className="container">
        <div className="row">
          <div className="col-xl-9 col-lg-8">
            <CourseBanner course={single_course} />
            <div className="courses__details-content">
              <ul className="courses__item-meta list-wrap">
                <li className="courses__item-tag">
                  <Link href="/courses">{single_course.category}</Link>
                </li>
                <li className="avg-rating">
                  <i className="fas fa-star"></i>
                  {single_course.rating}
                </li>
              </ul>
              <h2 className="title">{single_course.title}</h2>
              {(single_course.meta1 || single_course.meta2 || single_course.meta3) && (
                <div className="courses__details-meta">
                  <ul className="list-wrap">
                    {single_course.meta1 && <li>{single_course.meta1}</li>}
                    {single_course.meta2 && <li>{single_course.meta2}</li>}
                    {single_course.meta3 && <li>{single_course.meta3}</li>}
                  </ul>
                </div>
              )}
              <ul className="nav nav-tabs" role="tablist">
                {tabs.map(({ title }, index) => (
                  <li key={title} className="nav-item" role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === index}
                      className={`nav-link ${activeTab === index ? "active" : ""}`}
                      onClick={() => setActiveTab(index)}
                    >
                      {title}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="tab-content">
                {tabs.map(({ title, panel }, index) => (
                  <div
                    key={title}
                    className={`tab-pane fade ${activeTab === index ? "show active" : ""}`}
                    role="tabpanel"
                  >
                    {panel}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <CourseSidebar single_course={single_course} />
        </div>
      </div>
    </section>
  );
};

export default CourseDetailsArea;
