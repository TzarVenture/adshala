"use client"
import EnquiryPopup from "@/modals/EnquiryPopup"
import { useState } from "react";
import InjectableSvg from "@/hooks/InjectableSvg";
import BtnArrow from "@/svg/BtnArrow";
import icon_1 from "@/assets/img/icons/course_icon01.svg";
import icon_2 from "@/assets/img/icons/course_icon02.svg";
import icon_3 from "@/assets/img/icons/course_icon03.svg";
import icon_4 from "@/assets/img/icons/course_icon04.svg";
import icon_5 from "@/assets/img/icons/course_icon05.svg";
import icon_6 from "@/assets/img/icons/course_icon06.svg";
import { CourseDataType } from "@/data/inner-data/InnerCourseData";
import CourseFeeBlock from "../Sidebar/CourseFeeBlock";
import BrochurePopup from "@/components/common/BrochurePopup";
import { GoDownload } from "react-icons/go";

const CourseSidebar = ({ single_course }: { single_course?: CourseDataType }) => {
   const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
   const [isBrochureOpen, setIsBrochureOpen] = useState(false)

   if (!single_course) return null;

   const facts = [
      { icon: icon_1, label: "Level", value: single_course.level },
      { icon: icon_2, label: "Duration", value: single_course.duration },
      { icon: icon_3, label: "Class", value: single_course.classHours },
      { icon: icon_4, label: "Mode", value: single_course.mode },
      { icon: icon_5, label: "Certificate", value: single_course.certifications },
      { icon: icon_6, label: "Case Studies", value: single_course.caseStudies },
   ];

   return (
      <>
         <div className="col-xl-3 col-lg-4">
            <div className="courses__details-sidebar">
               <CourseFeeBlock course={single_course} />
               <div className="courses__information-wrap course-sidebar__info">
                  <h5 className="title">Course includes:</h5>
                  <dl className="course-sidebar__facts">
                     {facts.filter((f) => f.value).map((f) => (
                        <div className="course-sidebar__fact" key={f.label}>
                           <dt>
                              <InjectableSvg src={f.icon.src} alt="" className="injectable" />
                              {f.label}
                           </dt>
                           <dd>{f.value}</dd>
                        </div>
                     ))}
                  </dl>
               </div>
               <div className="courses__details-enroll">
                  <div className="tg-button-wrap">
                     <button className="btn btn-two arrow-btn" onClick={() => setIsEnquiryOpen(true)}>
                        Enquire Now<BtnArrow />
                     </button>
                  </div>
                  <button type="button" className="btn btn-border course-sidebar__brochure" onClick={() => setIsBrochureOpen(true)}>
                     Download Brochure <GoDownload size={18} aria-hidden="true" />
                  </button>
               </div>
            </div>
         </div>
         <EnquiryPopup
            isOpen={isEnquiryOpen}
            onClose={() => setIsEnquiryOpen(false)}
            videoId="b2Az7_lLh3g"
            source="Course page sidebar"
         />
         <BrochurePopup
            isOpen={isBrochureOpen}
            onClose={() => setIsBrochureOpen(false)}
            defaultCourse={single_course.title}
         />
      </>
   )
}

export default CourseSidebar
