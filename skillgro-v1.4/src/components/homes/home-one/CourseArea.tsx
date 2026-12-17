"use client"
import { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import CourseCard from "@/components/courses/CourseCard";
import course_data from "@/data/home-data/CourseData";

import "@/styles/ads-slider-arrows.css";
import "./course-area-compact.css";
import bg_img from '@//assets/img/bg/courses_bg.jpg';

const tab_title: string[] = ["All Courses", "Design", "Marketing", "Development"];
const tabCategories = [null, "Design", "Marketing", "Development"];

// slider setting
const setting = {
  slidesPerView: 4,
  loop: true,
  spaceBetween: 30,
  observer: true,
  observeParents: true,
  autoplay: false,
  // Navigation arrows
  navigation: {
    nextEl: '.courses-button-next',
    prevEl: '.courses-button-prev',
  },
  breakpoints: {
    '1500': {
      slidesPerView: 4,
    },
    '1200': {
      slidesPerView: 4,
    },
    '992': {
      slidesPerView: 3,
      spaceBetween: 24,
    },
    '768': {
      slidesPerView: 2,
      spaceBetween: 24,
    },
    '576': {
      slidesPerView: 1,
    },
    '0': {
      slidesPerView: 1,
    },
  },
};

interface StyleType {
  style?: boolean;
  /** Smaller cards, five per row on wide screens (homepage). */
  compact?: boolean;
}

const compactBreakpoints = {
  1200: { slidesPerView: 5, spaceBetween: 20 },
  992: { slidesPerView: 4, spaceBetween: 20 },
  768: { slidesPerView: 3, spaceBetween: 18 },
  576: { slidesPerView: 2.4, spaceBetween: 16 },
  0: { slidesPerView: 1.6, spaceBetween: 12 },
};

const CourseArea = ({ style, compact }: StyleType) => {

  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <section className={`courses-area ${compact ? "courses-area--compact" : style ? "section-py-120" : "section-pt-120 section-pb-90"}`} style={{ backgroundImage: `url(${bg_img.src})` }}>
      <div className="container">
        <div className="section__title-wrap">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="section__title text-center mb-40">
                <span className="sub-title">Top Certification Courses</span>
                <h2 className="title">Explore Our Best Certification Courses</h2>
                <p className="desc">Practical training, real internships and certifications that get you hired</p>
              </div>
              <div className="courses__nav">
                <ul className="nav nav-tabs" id="courseTab" role="tablist">
                  {tab_title.map((tab, index) => (
                    <li key={index} onClick={() => handleTabClick(index)} className="nav-item" role="presentation">
                      <button className={`nav-link ${activeTab === index ? "active" : ""}`}>{tab}</button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="tab-content" id="courseTabContent">
          {(() => {
            const courseItem = course_data.find((item) => item.page === "home_1");
            const filtered = courseItem?.course_details.filter(
              (item) => tabCategories[activeTab] === null || item.tag === tabCategories[activeTab]
            );
            return (
              <div className="tab-pane fade show active">
                <Swiper {...setting} {...(compact ? { breakpoints: compactBreakpoints } : {})} modules={[Autoplay, Navigation]} className="swiper courses-swiper-active">
                  {filtered?.map((item) => (
                    <SwiperSlide key={item.id} className="swiper-slide" style={{ height: "auto", display: "flex" }}>
                      <CourseCard
                        sku={String(item.sku)}
                        title={item.title}
                        category={item.tag}
                        thumb={item.thumb}
                        price={item.price}
                        offlinePrice={item.offlinePrice}
                        onlinePrice={item.onlinePrice}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
                {!style &&
                  <div className="courses__nav">
                    <button type="button" className="ads-arrow ads-arrow--prev courses-button-prev" aria-label="Previous courses"><i className="fas fa-chevron-left" aria-hidden="true"></i></button>
                    <button type="button" className="ads-arrow ads-arrow--next courses-button-next" aria-label="Next courses"><i className="fas fa-chevron-right" aria-hidden="true"></i></button>
                  </div>
                }
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  )
}

export default CourseArea
