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

const tab_title: string[] = ["Overview", "Curriculum", "Certificates", "Salary Statistics"];

/** Course photo, tabs and sidebar. Every course renders the same shared parts from its data. */
const CourseDetailsArea = ({ single_course }: { single_course: CourseDataType }) => {
  const [activeTab, setActiveTab] = useState(0);

  const panels = [
    <CourseOverview key="overview" single_course={single_course} />,
    single_course.curriculum ? <CourseCurriculum key="curriculum" curriculum={single_course.curriculum} /> : null,
    <CourseCertificateSlots key="certificates" course={single_course} />,
    single_course.salaryStats ? <CourseSalaryStats key="salary" stats={single_course.salaryStats} /> : null,
  ];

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
                {tab_title.map((tab, index) => (
                  <li key={tab} className="nav-item" role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === index}
                      className={`nav-link ${activeTab === index ? "active" : ""}`}
                      onClick={() => setActiveTab(index)}
                    >
                      {tab}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="tab-content">
                {panels.map((panel, index) => (
                  <div
                    key={tab_title[index]}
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
