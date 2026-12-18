"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import shape_1 from "@/assets/img/others/course-hero/shape01.svg";
import shape_2 from "@/assets/img/others/course-hero/shape02.svg";
import shape_3 from "@/assets/img/others/course-hero/shape03.svg";
import shape_4 from "@/assets/img/others/course-hero/shape04.svg";
import shape_5 from "@/assets/img/others/course-hero/shape05.svg";
import bg_img from "@/assets/img/bg/breadcrumb_bg.jpg";
import EmiBadge from "@/components/common/EmiBadge";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import { COURSE_CATALOG } from "@/data/course-catalog";
import { ACCREDITATIONS, SHOW_ACCREDITATIONS } from "@/config/accreditation";
import "@/components/common/breadcrumb/BreadcrumbOne.css";
import "@/components/courses/course-details/shared/course-page.css";

/** /courses hero: same design as the course page hero, with the page's only H1. */
const CoursesHero = () => {
   const [enquiryOpen, setEnquiryOpen] = useState(false);

   return (
      <section
         className="breadcrumb__area breadcrumb__bg course-hero"
         style={{ backgroundImage: `url(${bg_img.src})` }}
      >
         <div className="container">
            <div className="breadcrumb__content">
               <h1 className="title">Tech &amp; AI Certification Courses in Mumbai</h1>
               <nav className="breadcrumb" aria-label="Breadcrumb">
                  <span><Link href="/">Home</Link></span>
                  <span className="breadcrumb-separator"><i className="fas fa-angle-right"></i></span>
                  <span>Courses</span>
               </nav>
               <ul className="course-hero__facts list-wrap">
                  <li><span>Courses</span>{COURSE_CATALOG.length} certification courses</li>
                  <li><span>Mode</span>Offline &amp; Online</li>
                  <li><span>Internship</span>1-month paid internship</li>
                  <li><span>Payment</span><EmiBadge /></li>
               </ul>
               <div className="course-hero__actions">
                  <button type="button" className="btn" onClick={() => setEnquiryOpen(true)}>
                     Enquire Now
                  </button>
                  <Link href="/student-registration" className="btn btn-border">
                     Register Now
                  </Link>
               </div>
               {/* Slot for MSME / NSDC and other recognition logos; appears when SHOW_ACCREDITATIONS is on. */}
               {SHOW_ACCREDITATIONS && (
                  <div className="course-hero__accreditations">
                     <span>Recognised by</span>
                     <ul className="certificate-list list-wrap">
                        {ACCREDITATIONS.map(({ src, alt }) => (
                           <li key={src} className="certificate-item bg-white rounded-3">
                              <Image src={src} alt={alt} width={70} height={90} />
                           </li>
                        ))}
                     </ul>
                  </div>
               )}
            </div>
         </div>

         <div className="breadcrumb__shape-wrap" aria-hidden="true">
            <Image src={shape_1} alt="" className="alltuchtopdown" />
            <Image src={shape_2} alt="" />
            <Image src={shape_3} alt="" />
            <Image src={shape_4} alt="" />
            <Image src={shape_5} alt="" />
         </div>

         {enquiryOpen && (
            <EnquiryLeadPopup onClose={() => setEnquiryOpen(false)} source="Courses page hero" />
         )}
      </section>
   );
};

export default CoursesHero;
