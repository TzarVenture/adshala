import Wrapper from "@/layouts/Wrapper";
import HomeOne from "@/components/homes/home-one";

export const metadata = {
  title: "Tech & AI Courses in Mumbai with Paid Internship | Adsshala",
  description:
    "Job-ready Java Full Stack, Flutter, Data Science and Digital Marketing courses in Mumbai, offline or online, with live projects, a paid internship and placement support.",
  alternates: { canonical: "https://www.adshalaa.com/" },
  openGraph: {
    title: "Tech & AI Courses in Mumbai with Paid Internship | Adsshala",
    description:
      "Java Full Stack, Flutter, Data Science and Digital Marketing courses with live projects, a paid internship and placement support.",
    url: "https://www.adshalaa.com/",
    siteName: "Adsshala",
    type: "website",
  },
};

export default function Home() {

  return (
    <Wrapper>
      <HomeOne />
    </Wrapper>
  );
}