// Central course catalogue used by the homepage course slider, the brochure
// popup and the enquiry popups.
//
// Fees, duration and mode for the six current courses are read from
// InnerCourseData (their course pages use the same values), so a fee is
// changed in one place only. The five new courses keep their details here
// until their course pages are built; move them into InnerCourseData then.

import type { StaticImageData } from "next/image";
import webDevCardImage from "@/assets/img/courses/course_card_images/5.jpg";
import inner_course_data from "@/data/inner-data/InnerCourseData";
import type { CourseArtKey } from "@/components/homes/home-one/course-slider/CourseArt";

export type CourseCategory =
  | "Digital Marketing"
  | "Design"
  | "Web Development"
  | "Data Science & AI"
  | "App Development";

export const COURSE_CATEGORIES: CourseCategory[] = [
  "Digital Marketing",
  "Design",
  "Web Development",
  "Data Science & AI",
  "App Development",
];

export const GENERAL_BROCHURE = "/Adshalaa-Brochure.pdf";

/** Tool logo files live in /public/images/tools/<slug>.svg|png */
export interface CourseTool {
  name: string;
  logo: string;
}

export interface CourseFees {
  /** Single fee when online and offline cost the same. */
  fee?: number;
  offline?: number;
  online?: number;
  /** Struck-through price. */
  original?: number;
}

export interface CatalogCourse {
  title: string;
  category: CourseCategory;
  summary: string;
  /** Short one-line description for cards. */
  short: string;
  /** Line illustration (fallback). */
  art: CourseArtKey;
  /** Card banner image. */
  image: StaticImageData;
  duration: string;
  mode: string;
  fees: CourseFees;
  tools: CourseTool[];
  /** Short highlight badges on the card. Only claims the business has confirmed. */
  badges: string[];
  brochure: { pdf: string; downloadName: string };
  /** Course page, once one exists. */
  href?: string;
}

const tool = (name: string, file: string): CourseTool => ({ name, logo: `/images/tools/${file}` });

const T = {
  googleAds: tool("Google Ads", "googleads.svg"),
  meta: tool("Meta Ads", "meta.svg"),
  analytics: tool("Analytics", "googleanalytics.svg"),
  semrush: tool("Semrush", "semrush.svg"),
  searchConsole: tool("Console", "googlesearchconsole.svg"),
  wordpress: tool("WordPress", "wordpress.svg"),
  instagram: tool("Instagram", "instagram.svg"),
  youtube: tool("YouTube", "youtube.svg"),
  facebook: tool("Facebook", "facebook.svg"),
  shopify: tool("Shopify", "shopify.svg"),
  figma: tool("Figma", "figma.svg"),
  elementor: tool("Elementor", "elementor.svg"),
  woocommerce: tool("WooCommerce", "woocommerce.svg"),
  html: tool("HTML5", "html5.svg"),
  css: tool("CSS", "css.svg"),
  js: tool("JavaScript", "javascript.svg"),
  java: tool("Java", "openjdk.svg"),
  react: tool("React", "react.svg"),
  spring: tool("Spring Boot", "springboot.svg"),
  mysql: tool("MySQL", "mysql.svg"),
  git: tool("Git", "git.svg"),
  cpanel: tool("cPanel", "cpanel.svg"),
  yoast: tool("Yoast SEO", "yoast.svg"),
  python: tool("Python", "python.svg"),
  pandas: tool("Pandas", "pandas.svg"),
  numpy: tool("NumPy", "numpy.svg"),
  sklearn: tool("scikit-learn", "scikitlearn.svg"),
  tensorflow: tool("TensorFlow", "tensorflow.svg"),
  langchain: tool("LangChain", "langchain.svg"),
  flutter: tool("Flutter", "flutter.svg"),
  dart: tool("Dart", "dart.svg"),
  firebase: tool("Firebase", "firebase.svg"),
  gemini: tool("Gemini AI", "googlegemini.svg"),
  bootstrap: tool("Bootstrap", "bootstrap.svg"),
  chatgpt: tool("ChatGPT", "openai.svg"),
  photoshop: tool("Photoshop", "adobe-photoshop.svg"),
  illustrator: tool("Illustrator", "adobe-illustrator.svg"),
  ahrefs: tool("Ahrefs", "ahrefs.svg"),
  canva: tool("Canva", "canva.webp"),
  linkedin: tool("LinkedIn", "linkedin.webp"),
  flipkart: tool("Flipkart", "flipkart.webp"),
  meesho: tool("Meesho", "meesho.webp"),
  midjourney: tool("Midjourney", "midjourney.webp"),
  klaviyo: tool("Klaviyo", "klaviyo.webp"),
  amazon: tool("Amazon", "amazon-smile.webp"),
};

const CURRENT_COURSE_BADGES = ["Paid Internship", "Placement Support"];

const general = { pdf: GENERAL_BROCHURE, downloadName: "Adsshala-Brochure.pdf" };

/** Builds a catalogue entry for one of the six current courses from InnerCourseData. */
/** New courses use the web development banner until their own images are ready. */
const NEW_COURSE_IMAGE = webDevCardImage;

function fromCurrent(
  sku: string,
  category: CourseCategory,
  art: CourseArtKey,
  short: string,
  tools: CourseTool[],
): CatalogCourse | null {
  const c = inner_course_data.find((x) => x.sku === sku);
  if (!c) {
    // A renamed sku must not break every page that shows the popups: skip the course and report it.
    console.error(`course-catalog: no course with sku "${sku}" in InnerCourseData`);
    return null;
  }
  const split = c.offlinePrice !== undefined && c.onlinePrice !== undefined && c.offlinePrice !== c.onlinePrice;
  return {
    title: c.title,
    category,
    summary: c.desc,
    short,
    art,
    image: c.thumb,
    duration: c.duration ?? "",
    mode: c.mode ?? "",
    fees: split
      ? { offline: c.offlinePrice, online: c.onlinePrice, original: c.originalPrice }
      : { fee: c.price, original: c.originalPrice },
    tools,
    badges: CURRENT_COURSE_BADGES,
    brochure: general,
    href: `/course-details/${c.sku}`,
  };
}

export const COURSE_CATALOG: CatalogCourse[] = ([
  // ── Current courses (fees, duration, mode from InnerCourseData) ──
  fromCurrent("certification-in-advanced-digital-marketing-and-ai-mumbai", "Digital Marketing",
    "marketing", "Run SEO, ads, social and email campaigns with AI tools.",
    [T.googleAds, T.meta, T.analytics, T.semrush, T.chatgpt]),
  fromCurrent("advanced-seo-certification-in-mumbai", "Digital Marketing",
    "seo", "Rank websites on Google with technical, on-page and off-page SEO.",
    [T.searchConsole, T.semrush, T.ahrefs, T.analytics, T.wordpress]),
  fromCurrent("mastery-in-social-media-management-in-mumbai", "Digital Marketing",
    "social", "Plan, create and grow brand pages across every social platform.",
    [T.instagram, T.facebook, T.linkedin, T.youtube, T.canva]),
  fromCurrent("marketplace-specialist-program-in-mumbai", "Digital Marketing",
    "marketplace", "Sell and grow on Amazon, Flipkart, Meesho and Shopify.",
    [T.amazon, T.flipkart, T.meesho, T.shopify, T.meta]),
  fromCurrent("certification-in-advanced-graphic-design-and-ai-mumbai", "Design",
    "design", "Design brand visuals with Adobe tools, Figma and AI.",
    [T.photoshop, T.illustrator, T.canva, T.figma, T.midjourney]),
  fromCurrent("certification-in-web-development-in-mumbai", "Web Development",
    "web", "Build business websites and online stores with WordPress and Shopify.",
    [T.wordpress, T.elementor, T.woocommerce, T.shopify, T.html]),

  // ── New courses (details from their brochures) ──
  {
    title: "Java & React Full Stack Development",
    art: "fullstack",
    short: "Build full web apps with React, Java, Spring Boot and MySQL.",
    category: "Web Development",
    image: NEW_COURSE_IMAGE,
    summary: "Build complete web applications with HTML, CSS, JavaScript, React, MySQL, Core Java and Spring Boot REST APIs, ending with a full-stack capstone project.",
    duration: "6 Months (Weekends)",
    mode: "Classroom & Online, Mumbai",
    fees: {}, // fee and struck-through price to be confirmed by the business
    tools: [T.react, T.java, T.spring, T.mysql, T.js],
    badges: [],
    brochure: { pdf: "/brochures/java-react-full-stack.pdf", downloadName: "Adsshala-Java-React-Full-Stack-Brochure.pdf" },
  },
  {
    title: "Shopify E-Commerce & Store Development",
    art: "shopify",
    short: "Launch, design and grow online stores on Shopify.",
    category: "Web Development",
    image: NEW_COURSE_IMAGE,
    summary: "Launch and grow Shopify stores: themes, apps, payments, shipping, dropshipping, store SEO, email marketing and client handover.",
    duration: "2 Months",
    mode: "Classroom & Online, Mumbai",
    fees: { fee: 18000 },
    tools: [T.shopify, T.klaviyo, T.meta, T.googleAds, T.analytics],
    badges: [],
    brochure: { pdf: "/brochures/shopify-ecommerce.pdf", downloadName: "Adsshala-Shopify-Brochure.pdf" },
  },
  // WordPress Web Development merged into "WordPress & Shopify Web Development" (the existing course above).
  {
    title: "Data Science AI/ML",
    art: "data",
    short: "Analyse data and build AI models with Python and machine learning.",
    category: "Data Science & AI",
    image: NEW_COURSE_IMAGE,
    summary: "Learn Python, statistics, SQL, machine learning, deep learning, NLP and LLM apps with LangChain and RAG through 66 practical lectures.",
    duration: "5 Months",
    mode: "Classroom & Online, Mumbai",
    fees: { fee: 75000 },
    tools: [T.python, T.pandas, T.numpy, T.sklearn, T.tensorflow],
    badges: [],
    brochure: { pdf: "/brochures/data-science-ai-ml.pdf", downloadName: "Adsshala-Data-Science-Brochure.pdf" },
  },
  {
    title: "Flutter App Development with AI",
    art: "app",
    short: "Create Android and iOS apps with Flutter, Firebase and AI.",
    category: "App Development",
    image: NEW_COURSE_IMAGE,
    summary: "Create Android and iOS apps with Flutter and Dart: UI design, state management, APIs, Firebase and AI-powered app features.",
    duration: "3 Months",
    mode: "Classroom & Online, Mumbai",
    fees: { fee: 40000 },
    tools: [T.flutter, T.dart, T.firebase, T.gemini, T.git],
    badges: [],
    brochure: { pdf: "/brochures/flutter-app-development-ai.pdf", downloadName: "Adsshala-Flutter-Brochure.pdf" },
  },
] as (CatalogCourse | null)[]).filter((c): c is CatalogCourse => c !== null);

export function findCatalogCourse(title: string): CatalogCourse | undefined {
  return COURSE_CATALOG.find((c) => c.title === title);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
