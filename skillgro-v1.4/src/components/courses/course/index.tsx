import FooterOne from "@/layouts/footers/FooterOne"
import HeaderOne from "@/layouts/headers/HeaderOne"
import CourseArea from "./CourseArea"
import CoursesHero from "./CoursesHero"

const Course = () => {
   return (
      <>
         <HeaderOne />
         <main className="main-area fix">
            <CoursesHero />
            <CourseArea />
         </main>
         <FooterOne />
      </>
   )
}

export default Course
