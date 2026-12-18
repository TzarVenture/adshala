import Image, { type StaticImageData } from "next/image";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";

interface Slot {
   key: string;
   title: string;
   text: string;
   image?: StaticImageData;
}

/** Certificates tab: three slots (Adsshala, internship, NSDC). A slot without an image shows an outline. */
const CourseCertificateSlots = ({ course }: { course: CourseDataType }) => {
   const slots: Slot[] = [
      {
         key: "adsshala",
         title: "Adsshala Course Certificate",
         text: `Awarded when you complete ${course.title}.`,
         image: course.certificateSlots?.adsshala,
      },
      {
         key: "internship",
         title: "Internship Certificate",
         text: "Awarded when you complete the paid internship.",
         image: course.certificateSlots?.internship,
      },
      {
         key: "nsdc",
         title: "NSDC Certificate",
         text: "Skill certificate from the National Skill Development Corporation.",
         image: course.certificateSlots?.nsdc,
      },
   ];

   return (
      <div className="course-certs">
         <h3 className="title">Certificates you will earn</h3>
         <div className="course-certs__grid">
            {slots.map((slot) => (
               <div key={slot.key} className="course-certs__item">
                  <div className="course-certs__frame">
                     {slot.image ? (
                        <Image src={slot.image} alt={`${slot.title}, ${course.title}`} sizes="(max-width: 767px) 100vw, 40vw" />
                     ) : (
                        <span className="course-certs__empty">Certificate sample coming soon</span>
                     )}
                  </div>
                  <h4 className="course-certs__title">{slot.title}</h4>
                  <p>{slot.text}</p>
               </div>
            ))}
         </div>
      </div>
   );
};

export default CourseCertificateSlots;
