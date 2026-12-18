"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Link from "next/link";
import { COURSE_CATALOG } from "@/data/course-catalog";

// Same 9 courses, in the same order, as the course slider and course pages.
const label = (title: string) => title.replace(/\s*Certification$/, "");

// slider setting
const setting = {
   slidesPerView: 6,
   spaceBetween: 44,
   loop: true,
   // Navigation arrows
   navigation: {
      nextEl: '.categories-button-next',
      prevEl: '.categories-button-prev',
   },
   breakpoints: {
      '1500': {
         slidesPerView: 6,
      },
      '1200': {
         slidesPerView: 5,
      },
      '992': {
         slidesPerView: 4,
         spaceBetween: 30,
      },
      '768': {
         slidesPerView: 3,
         spaceBetween: 25,
      },
      '576': {
         slidesPerView: 2,
      },
      '0': {
         slidesPerView: 2,
         spaceBetween: 20,
      },
   },
};

const Categories = () => {
   return (
      <section className="categories-area section-py-120">
         <div className="container">
            <div className="row justify-content-center">
               <div className="col-xl-6 col-lg-7">
                  <div className="section__title text-center mb-40">
                     <span className="sub-title">Trending Courses</span>
                     <h2 className="title">Where Learning Leads to a Job.</h2>
                     <p className="desc">Job-ready certification courses in Development, Data Science, Digital Marketing and Design, each with live projects and a paid internship.</p>
                  </div>
               </div>
            </div>

            <div className="row">
               <div className="col-12">
                  <div className="categories__wrap">
                     <Swiper {...setting} modules={[Navigation]} className="swiper categories-active">
                        {COURSE_CATALOG.map((course) => (
                           <SwiperSlide key={course.title} className="swiper-slide">
                              <div className="categories__item">
                                 <Link href={course.href ?? "/courses"}>
                                    <div className="icon">
                                       {/* eslint-disable-next-line @next/next/no-img-element */}
                                       <img src={course.tools[0].logo} alt="" width={56} height={56} style={{ width: 56, height: 56, objectFit: "contain" }} />
                                    </div>
                                    <span className="name">{label(course.title)}</span>
                                 </Link>
                              </div>
                           </SwiperSlide>
                        ))}
                     </Swiper>
                     <div className="categories__nav">
                        <button className="categories-button-prev">
                           <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15 7L1 7M1 7L7 1M1 7L7 13" stroke="#161439" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                           </svg>
                        </button>
                        <button className="categories-button-next">
                           <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M1 7L15 7M15 7L9 1M15 7L9 13" stroke="#161439" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                           </svg>
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}

export default Categories
