"use client";
import { useState } from "react";
import type { CourseDataType } from "@/data/inner-data/InnerCourseData";
import { formatINR, getPriceLines } from "@/utils/coursePricing";
import FaqArt from "./FaqArt";

interface Faq {
   question: string;
   answer: string;
}

/** Answers built from the course's own data, so they change when the data does. */
export function buildCourseFaqs(course: CourseDataType): Faq[] {
   const lines = getPriceLines(course);
   const fee = lines.length === 1
      ? `${formatINR(lines[0].amount)}`
      : lines.map((l) => `${formatINR(l.amount)} ${l.label.toLowerCase()}`).join(" and ");

   const faqs: Faq[] = [
      {
         question: `What is the fee for the ${course.title}?`,
         answer: `The course fee is ${fee}, GST included. Enquire to ask about current offers and the next batch.`,
      },
   ];
   if (course.duration) {
      faqs.push({
         question: "How long is the course?",
         answer: `The course runs for ${course.duration.toLowerCase()}${course.classHours ? `, with ${course.classHours.toLowerCase()} of classes` : ""}.`,
      });
   }
   if (course.mode) {
      faqs.push({
         question: "Can I attend online or only in the classroom?",
         answer: `The course is available as ${course.mode}. Our classroom is at Saki Naka, Andheri, Mumbai.`,
      });
   }
   faqs.push(
      {
         question: "Will I get a certificate?",
         answer: "Yes. You get an Adsshala course certificate when you complete the course, and an internship certificate after the paid internship.",
      },
      {
         question: "Is there an internship and placement support?",
         answer: "Yes. The course includes a paid internship, and our placement team helps with your resume, interview preparation and job openings.",
      },
   );
   return [...faqs, ...(course.faqExtra ?? [])];
}

/** Course FAQ accordion, with FAQ markup for search engines. */
const CourseFaq = ({ course }: { course: CourseDataType }) => {
   const faqs = buildCourseFaqs(course);
   const [open, setOpen] = useState<number | null>(0);

   const jsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
         "@type": "Question",
         name: f.question,
         acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
   };

   return (
      <section className="course-section">
         <div className="container">
            <div className="section__title text-center mb-40">
               <span className="sub-title">FAQ</span>
               <h2 className="title">Questions about this course</h2>
            </div>
            <div className="row align-items-center">
            <div className="col-lg-5 d-none d-lg-block">
               <FaqArt />
            </div>
            <div className="col-lg-7">
            <div className="faq__wrap course-faq">
               <div className="accordion">
                  {faqs.map((faq, i) => {
                     const isOpen = open === i;
                     return (
                        <div key={faq.question} className="accordion-item">
                           <h3 className="accordion-header">
                              <button
                                 type="button"
                                 className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                                 aria-expanded={isOpen}
                                 aria-controls={`course-faq-${i}`}
                                 onClick={() => setOpen(isOpen ? null : i)}
                              >
                                 {faq.question}
                              </button>
                           </h3>
                           <div id={`course-faq-${i}`} className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                              <div className="accordion-body">
                                 <p>{faq.answer}</p>
                              </div>
                           </div>
                        </div>
                     );
                  })}
               </div>
            </div>
            </div>
            </div>
         </div>
         <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </section>
   );
};

export default CourseFaq;
