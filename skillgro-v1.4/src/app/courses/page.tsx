import Course from "@/components/courses/course";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
   title: "All Courses: Java, Flutter, Data Science, Digital Marketing | Adsshala",
   description: "All 9 Adsshala certification courses in Mumbai, offline or online: Java Full Stack, Flutter, Data Science & AI/ML, Digital Marketing, Web Development, SEO, Marketplace, Graphic Design and Social Media.",
   alternates: { canonical: "https://www.adshalaa.com/courses" },
};
const page = () => {
   return (
      <Wrapper>
         <Course />
      </Wrapper>
   )
}

export default page