// Courses offered in the brochure and enquiry popups, grouped for the dropdown.
// `pdf` is the file served from /public. Courses without their own brochure
// use the general Adsshala brochure until a course-wise PDF is ready.

export const GENERAL_BROCHURE = "/Adshalaa-Brochure.pdf";

export interface BrochureCourse {
  title: string;
  pdf: string;
  /** File name the visitor's browser saves the download as. */
  downloadName: string;
}

export interface BrochureCourseGroup {
  label: string;
  courses: BrochureCourse[];
}

const general = (title: string): BrochureCourse => ({
  title,
  pdf: GENERAL_BROCHURE,
  downloadName: "Adsshala-Brochure.pdf",
});

export const BROCHURE_COURSE_GROUPS: BrochureCourseGroup[] = [
  {
    label: "Digital Marketing",
    courses: [
      general("Certification in Advanced Digital Marketing & AI"),
      general("Advanced SEO Certification"),
      general("Mastery in Social Media Management"),
      general("Marketplace Specialist Program"),
    ],
  },
  {
    label: "Design",
    courses: [general("Certification in Advanced Graphic Design & AI")],
  },
  {
    label: "Web Development",
    courses: [
      general("Certification in Web Development"),
      {
        title: "Java & React Full Stack Development",
        pdf: "/brochures/java-react-full-stack.pdf",
        downloadName: "Adsshala-Java-React-Full-Stack-Brochure.pdf",
      },
      {
        title: "Shopify E-Commerce & Store Development",
        pdf: "/brochures/shopify-ecommerce.pdf",
        downloadName: "Adsshala-Shopify-Brochure.pdf",
      },
      {
        title: "WordPress Web Development",
        pdf: "/brochures/wordpress-web-development.pdf",
        downloadName: "Adsshala-WordPress-Brochure.pdf",
      },
    ],
  },
  {
    label: "Data Science & AI",
    courses: [
      {
        title: "Data Science AI/ML",
        pdf: "/brochures/data-science-ai-ml.pdf",
        downloadName: "Adsshala-Data-Science-Brochure.pdf",
      },
    ],
  },
  {
    label: "App Development",
    courses: [
      {
        title: "Flutter App Development with AI",
        pdf: "/brochures/flutter-app-development-ai.pdf",
        downloadName: "Adsshala-Flutter-Brochure.pdf",
      },
    ],
  },
];

export function findBrochureCourse(title: string): BrochureCourse | undefined {
  for (const group of BROCHURE_COURSE_GROUPS) {
    const match = group.courses.find((c) => c.title === title);
    if (match) return match;
  }
  return undefined;
}
