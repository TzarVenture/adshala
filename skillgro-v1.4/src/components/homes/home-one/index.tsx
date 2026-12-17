'use client'
import ToolsSlider from "@/components/common/ToolsSlider/ToolsSlider"
import PlacementSlider from "@/components/common/PlacementSlider/PlacementSlider"
import { HOME_PAGE_TOOLS } from "@/data/inner-data/CourseToolsData"
import Banner from "./Banner"
import About from "./About"
import CourseArea from "./CourseArea"
import MentorBand from "./mentor-band/MentorBand"
import Instructor from "./Instructor"
import Counter from "./Counter"
import FaqArea from "./FaqArea"
import EnquiryForm from "./EnquiryForm"
import JourneyBand from "./journey-band/JourneyBand"
import InstructorTwo from "./InstructorTwo"
import Blog from "./Blog"
import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Categories from "./Categories"
import CourseSlider from "./course-slider/CourseSlider"
import WhyChoose from "./why-choose/WhyChoose"
import CareerPath from "./career-path/CareerPath"
import { useEffect } from "react"
import { ChristmasSnow } from "@/components/common/Christmas/Christmas"

const HomeOne = () => {
   useEffect(() => {
      if (window.location.hash === "#enquiry-form01") {
         setTimeout(() => {
            document.getElementById("enquiry-form01")?.scrollIntoView({ behavior: "smooth", block: "start" });
         }, 300); // small delay lets the page render first
      }
   }, []);

   return (
      <>
         <HeaderOne />
         <ChristmasSnow />
         <main className="main-area fix">
            <Banner />
            <PlacementSlider />
            <CourseSlider />
            <Categories />
            <ToolsSlider tools={HOME_PAGE_TOOLS} title="Tools & Technologies We Teach" />
            <About />
            <WhyChoose />
            <CareerPath />
            <CourseArea compact />
            <MentorBand />
            {/* <Instructor /> */}
            <Counter />
            <FaqArea />
            <JourneyBand />
            <InstructorTwo />
            <EnquiryForm />
            {/* <Blog /> */}
         </main>
         <FooterOne />
      </>
   )
}

export default HomeOne
