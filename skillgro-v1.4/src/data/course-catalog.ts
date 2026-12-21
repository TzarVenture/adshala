// Central course catalogue used by the homepage course slider, the brochure
// popup and the enquiry popups.
//
// Fees, duration, mode and images come from InnerCourseData (the course pages
// use the same values), so a fee is changed in one place only.

import type { StaticImageData } from "next/image";
import inner_course_data from "@/data/inner-data/InnerCourseData";
import type { CourseArtKey } from "@/components/homes/home-one/course-slider/CourseArt";

export type CourseCategory =
  | "Digital Marketing"
  | "Design"
  | "Web Development"
  | "Data Science & AI"
  | "App Development";

export const COURSE_CATEGORIES: CourseCategory[] = [
  "Web Development",
  "App Development",
  "Data Science & AI",
  "Digital Marketing",
  "Design",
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
  /** Longer tool list for the course page marquee. Falls back to `tools`. */
  stack?: CourseTool[];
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
  java: tool("Java", "java.svg"),
  react: tool("React", "react.svg"),
  spring: tool("Spring Boot", "springboot.svg"),
  mysql: tool("MySQL", "mysql.svg"),
  mongodb: tool("MongoDB", "mongodb.svg"),
  node: tool("Node.js", "nodejs.svg"),
  express: tool("Express", "express.svg"),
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
  whatsapp: tool("WhatsApp", "whatsapp.svg"),
  github: tool("GitHub", "github.svg"),
  mailchimp: tool("Mailchimp", "mailchimp.svg"),
  hubspot: tool("HubSpot", "hubspot.svg"),
};

const COURSE_BADGES = ["Paid Internship", "Placement Support"];

const general = { pdf: GENERAL_BROCHURE, downloadName: "Adsshala-Brochure.pdf" };

/** Extra options for a catalogue entry. */
interface FromCourseOptions {
  /** Longer tool list for the course page marquee. */
  stack?: CourseTool[];
  /** Course brochure; the general brochure when omitted. */
  brochure?: { pdf: string; downloadName: string };
}

/** Builds a catalogue entry from InnerCourseData, so fees, duration and mode live in one place. */
function fromCourse(
  sku: string,
  category: CourseCategory,
  art: CourseArtKey,
  short: string,
  tools: CourseTool[],
  options: FromCourseOptions = {},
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
    stack: options.stack,
    badges: COURSE_BADGES,
    brochure: options.brochure ?? general,
    href: `/course-details/${c.sku}`,
  };
}

// Order shown on the site.
export const COURSE_CATALOG: CatalogCourse[] = ([
  fromCourse("java-full-stack-developer-course-in-mumbai", "Web Development",
    "fullstack", "Build full web apps with React, Java, Spring Boot and MySQL.",
    [T.java, T.spring, T.react, T.mysql, T.js],
    { stack: [T.html, T.css, T.js, T.react, T.bootstrap, T.git, T.github, T.mysql, T.java, T.spring],
      brochure: { pdf: "/brochures/java-react-full-stack.pdf", downloadName: "Adsshala-Java-Full-Stack-Brochure.pdf" } }),
  fromCourse("mern-stack-developer-course-in-mumbai", "Web Development",
    "mern", "Build full stack web apps with MongoDB, Express, React and Node.js.",
    [T.mongodb, T.express, T.react, T.node, T.js],
    { stack: [T.html, T.css, T.js, T.react, T.node, T.express, T.mongodb, T.git, T.github] }),
  fromCourse("flutter-app-development-course-in-mumbai", "App Development",
    "app", "Create Android and iOS apps with Flutter, Firebase and AI.",
    [T.flutter, T.dart, T.firebase, T.gemini, T.git],
    { stack: [T.flutter, T.dart, T.firebase, T.mysql, T.mongodb, T.gemini, T.chatgpt, T.git, T.github],
      brochure: { pdf: "/brochures/flutter-app-development-ai.pdf", downloadName: "Adsshala-Flutter-Brochure.pdf" } }),
  fromCourse("data-science-ai-ml-course-in-mumbai", "Data Science & AI",
    "data", "Analyse data and build AI models with Python and machine learning.",
    [T.python, T.pandas, T.numpy, T.sklearn, T.tensorflow],
    { stack: [T.python, T.pandas, T.numpy, T.mysql, T.sklearn, T.tensorflow, T.langchain, T.chatgpt],
      brochure: { pdf: "/brochures/data-science-ai-ml.pdf", downloadName: "Adsshala-Data-Science-Brochure.pdf" } }),
  fromCourse("digital-marketing-course-in-mumbai", "Digital Marketing",
    "marketing", "Run SEO, ads, social and email campaigns with AI tools.",
    [T.googleAds, T.meta, T.analytics, T.semrush, T.chatgpt],
    { stack: [T.googleAds, T.meta, T.analytics, T.searchConsole, T.semrush, T.chatgpt, T.canva, T.instagram, T.facebook, T.youtube, T.linkedin, T.whatsapp, T.amazon, T.flipkart] }),
  fromCourse("wordpress-shopify-web-development-course-in-mumbai", "Web Development",
    "web", "Build business websites and online stores with WordPress and Shopify.",
    [T.wordpress, T.elementor, T.woocommerce, T.shopify, T.html],
    { stack: [T.wordpress, T.elementor, T.woocommerce, T.shopify, T.html, T.css, T.yoast, T.cpanel, T.klaviyo] }),
  fromCourse("seo-course-in-mumbai", "Digital Marketing",
    "seo", "Rank websites on Google with technical, on-page and off-page SEO.",
    [T.searchConsole, T.semrush, T.ahrefs, T.analytics, T.wordpress],
    { stack: [T.searchConsole, T.analytics, T.semrush, T.ahrefs, T.yoast, T.wordpress, T.chatgpt] }),
  fromCourse("marketplace-management-course-in-mumbai", "Digital Marketing",
    "marketplace", "Sell and grow on Amazon, Flipkart, Meesho and Shopify.",
    [T.amazon, T.flipkart, T.meesho, T.shopify, T.meta],
    { stack: [T.amazon, T.flipkart, T.meesho, T.shopify, T.meta, T.canva, T.chatgpt] }),
  fromCourse("graphic-design-course-in-mumbai", "Design",
    "design", "Design brand visuals with Adobe tools, Figma and AI.",
    [T.photoshop, T.illustrator, T.canva, T.figma, T.midjourney],
    { stack: [T.photoshop, T.illustrator, T.figma, T.canva, T.midjourney, T.chatgpt] }),
  fromCourse("social-media-marketing-course-in-mumbai", "Digital Marketing",
    "social", "Plan, create and grow brand pages across every social platform.",
    [T.instagram, T.facebook, T.linkedin, T.youtube, T.canva],
    { stack: [T.instagram, T.facebook, T.linkedin, T.youtube, T.whatsapp, T.meta, T.canva, T.chatgpt] }),
] as (CatalogCourse | null)[]).filter((c): c is CatalogCourse => c !== null);

export function findCatalogCourse(title: string): CatalogCourse | undefined {
  return COURSE_CATALOG.find((c) => c.title === title);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
