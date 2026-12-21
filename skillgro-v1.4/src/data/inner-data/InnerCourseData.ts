import { StaticImageData } from "next/image";

import thumb1 from "@/assets/img/courses/course_card_images/1.jpg"
import thumb2 from "@/assets/img/courses/course_card_images/2.jpg"
import thumb3 from "@/assets/img/courses/course_card_images/3.jpg"
import thumb4 from "@/assets/img/courses/course_card_images/4.jpg"
import thumb5 from "@/assets/img/courses/course_card_images/5.jpg"
import thumb6 from "@/assets/img/courses/course_card_images/6.jpg"

// Certificate Images (only DM has real ones for now)
import cert_dm1 from "@/assets/img/certificates/advance-digital-marketing/AshalaaDigital1.png"
import cert_dm2 from "@/assets/img/certificates/advance-digital-marketing/AshalaaDigital2.png"

// Curriculum data for courses on the shared course page
import curriculum_dm from "./curriculum/advanced-digital-marketing"
import curriculum_web from "./curriculum/wordpress-shopify"
import curriculum_java from "./curriculum/java-full-stack"
import curriculum_mern from "./curriculum/mern-stack"
import curriculum_flutter from "./curriculum/flutter-app-development"
import curriculum_ds from "./curriculum/data-science-ai-ml"
import { javaContent, flutterContent, dataScienceContent, mernContent } from "./curriculum/new-course-content"
import java_card from "@/assets/img/courses/placeholders/java-full-stack-card.svg"
import mern_card from "@/assets/img/courses/placeholders/mern-stack-card.svg"
import flutter_card from "@/assets/img/courses/placeholders/flutter-app-development-card.svg"
import ds_card from "@/assets/img/courses/placeholders/data-science-ai-ml-card.svg"
import curriculum_seo from "./curriculum/advanced-seo"
import curriculum_marketplace from "./curriculum/marketplace-management"
import curriculum_gd from "./curriculum/graphic-design"
import curriculum_smm from "./curriculum/social-media-management"
import { seoContent, marketplaceContent, graphicDesignContent, webDevContent, socialMediaContent } from "./existing-course-content"
import {
   salaryDigitalMarketing, salaryWebDevelopment, salarySeo, salaryMarketplace, salaryGraphicDesign, salarySocialMedia,
   salaryFullStack, salaryFlutter, salaryMern, salaryDataScience,
   type SalaryStats,
} from "./salary-stats"

// ─── Type Definitions ─────────────────────────────────────────────────────────

export interface CourseOverview {
  description: string;
  learningsIntro: string;
  learnings: string[];
  closing: string;
}

export interface CourseCertificate {
  title: string;
  image: StaticImageData;
}

export interface CurriculumModule {
  title: string;
  topics: string[];
}

/** Illustration keys for Practical Work cards (see shared/ProjectArt.tsx). */
export type ProjectArtKey =
  | "ads" | "social" | "seo" | "email" | "landing" | "analytics"
  | "code" | "app" | "data" | "store" | "design" | "api";

export interface CourseProject {
  title: string;
  /** One short line. */
  text: string;
  art: ProjectArtKey;
}

export interface CoursePath {
  heading: string;
  /** Paragraphs written for search: course name, city, skills and outcome. */
  text: string[];
}

export interface CourseFaqItem {
  question: string;
  answer: string;
}

export interface CourseCurriculum {
  intro: string;
  modules: CurriculumModule[];
}

/** Images for the three certificate slots. A slot without an image shows an empty frame. */
export interface CertificateSlots {
  adsshala?: StaticImageData;
  internship?: StaticImageData;
  /** Shown only while SHOW_ACCREDITATIONS is on. */
  nsdc?: StaticImageData;
}

export interface CourseDataType {
  id: number;
  sku?: string;
  thumb: StaticImageData;
  category: string;
  rating: number;
  title: string;
  desc: string;
  instructors: string;
  price: number;               // default / single fee (used when no mode-specific fee exists)
  originalPrice?: number;      // struck-through price shown in sidebar
  offlinePrice?: number;       // offline course fee (optional – only when fees differ by mode)
  onlinePrice?: number;        // online course fee  (optional – only when fees differ by mode)
  skill_level: string;
  overview?: string;           // key used to switch tabs in CourseDetailsArea
  price_type: string;
  language: string;
  meta1?: string;
  meta2?: string;
  meta3?: string;
  popular?: string;
  // ── Enquiry / hero page fields ───────────────────────────────────────────────
  duration?: string;           // e.g. "3 Months"
  mode?: string;               // e.g. "Offline (Mumbai)"
  phone?: string;              // e.g. "+91 86521 99991"
  // ── Sidebar UI fields ────────────────────────────────────────────────────────
  level?: string;              // e.g. "Expert"
  classHours?: string;         // e.g. "72+ Hours"
  certifications?: string;     // e.g. "Yes"
  caseStudies?: string;        // e.g. "25+"
  // ── Overview tab content ─────────────────────────────────────────────────────
  courseOverview?: CourseOverview;
  // ── Shared course page (courses moved to it have `curriculum`) ──────────────
  /** The page's H1, worded the way people search for the course. */
  seoHeading?: string;
  curriculum?: CourseCurriculum;
  certificateSlots?: CertificateSlots;
  salaryStats?: SalaryStats;
  projects?: CourseProject[];
  path?: CoursePath;
  /** Extra FAQs added after the ones built from the course data. */
  faqExtra?: CourseFaqItem[];
  // ── Certificates tab ─────────────────────────────────────────────────────────
  certificateImages?: CourseCertificate[];
  // ── Salary Statistics tab ────────────────────────────────────────────────────
}

// ─── Active Course Data (single source of truth) ──────────────────────────────

const inner_course_data: CourseDataType[] = [
   // ── 1. Java Full Stack Development ───────────────────────────────────────
   {
      id: 120,
      sku: "java-full-stack-developer-course-in-mumbai",
      thumb: java_card,
      category: "Development",
      rating: 5,
      title: "Java Full Stack Development Certification",
      instructors: "Adsshala",
      price: 90000,
      offlinePrice: 90000,
      onlinePrice: 85000,
      originalPrice: 120000,
      skill_level: "Beginner",
      price_type: "Paid",
      language: "English",
      desc: "Build complete web apps with HTML, CSS, JavaScript, React, MySQL, Core Java and Spring Boot, ending in a deployed capstone project.",
      duration: "6 Months (Weekends)",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "96 Hours",
      certifications: "Yes",
      courseOverview: javaContent.overview,
      seoHeading: "Java Full Stack Developer Course in Mumbai",
      curriculum: curriculum_java,
      salaryStats: salaryFullStack,
      path: javaContent.path,
      projects: javaContent.projects,
   },

   // ── 2. Flutter App Development with AI ───────────────────────────────────
   {
      id: 121,
      sku: "flutter-app-development-course-in-mumbai",
      thumb: flutter_card,
      category: "Development",
      rating: 5,
      title: "Flutter App Development with AI Certification",
      instructors: "Adsshala",
      price: 80000,
      offlinePrice: 80000,
      onlinePrice: 75000,
      originalPrice: 90000,
      skill_level: "Beginner",
      price_type: "Paid",
      language: "English",
      desc: "Create Android apps with Flutter, REST APIs, Firebase and AI features, and publish them on the Play Store.",
      duration: "6 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "96 Hours",
      certifications: "Yes",
      courseOverview: flutterContent.overview,
      seoHeading: "Flutter App Development Course in Mumbai with AI",
      curriculum: curriculum_flutter,
      salaryStats: salaryFlutter,
      path: flutterContent.path,
      projects: flutterContent.projects,
   },

   // ── 3. Data Science & AI/ML ──────────────────────────────────────────────
   {
      id: 122,
      sku: "data-science-ai-ml-course-in-mumbai",
      thumb: ds_card,
      category: "Data Science",
      rating: 5,
      title: "Data Science & AI/ML Certification",
      instructors: "Adsshala",
      price: 120000,
      offlinePrice: 120000,
      onlinePrice: 115000,
      originalPrice: 150000,
      skill_level: "Beginner",
      price_type: "Paid",
      language: "English",
      desc: "Analyse data and build machine learning, deep learning and LLM applications with Python, SQL, scikit-learn, TensorFlow and LangChain.",
      duration: "6 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "132 Hours",
      certifications: "Yes",
      courseOverview: dataScienceContent.overview,
      seoHeading: "Data Science and AI/ML Course in Mumbai",
      curriculum: curriculum_ds,
      salaryStats: salaryDataScience,
      path: dataScienceContent.path,
      projects: dataScienceContent.projects,
   },

   // ── 4. Digital Marketing & AI ────────────────────────────────────────────
   {
      id: 111,
      sku: "digital-marketing-course-in-mumbai",
      // Old URL /course-details/certification-in-advanced-digital-marketing-and-ai-mumbai redirects here (next.config.ts).
      thumb: thumb2,
      category: "Marketing",
      rating: 5,
      title: "Advanced Digital Marketing & AI Certification",
      instructors: "David Millar",
      price: 75000,
      offlinePrice: 75000,
      onlinePrice: 70000,
      originalPrice: 120000,
      skill_level: "Beginner",
      overview: "certification-in-advanced-digital-marketing-&-ai",
      price_type: "Free",
      language: "Arabic",
      meta1: "20+ AI Tools",
      meta2: "Resume Building",
      meta3: "Mentor Support",
      desc: "Master SEO, PPC, social media, email marketing, content strategy and AI-powered marketing tools. Graduate with an industry-recognised certification, real-world project experience and 100% placement assistance.",
      duration: "3 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "48 Hours",
      certifications: "Yes",
      caseStudies: "25+",
      courseOverview: {
         description: "The Digital Marketing Certification is a comprehensive, hands-on program designed to take you from fundamentals to advanced strategy across the entire digital marketing landscape. From Google Ads and SEO to AI automation, social media, email and marketplace marketing, you'll gain practical, job-ready skills through live projects and real campaigns. The course is backed by a 1-month paid internship and 100% placement support to help you transition smoothly into a digital marketing career.",
         learningsIntro: "This program covers the complete digital marketing toolkit combining strategy, execution and analytics so you can plan, run and measure campaigns confidently across every major platform.",
         learnings: [
            "Run and optimize Google Ads campaigns (Search, Display, Shopping, YouTube)",
            "Build and execute social media marketing & SEO strategies",
            "Use 20+ AI tools to automate content, design, and reporting",
            "Create marketing creatives in Canva and design high-converting landing pages",
            "Track performance with Google Analytics and SEO audits",
            "Execute email, WhatsApp, influencer and affiliate marketing campaigns",
         ],
         closing: "By the end of the course, you'll be able to plan and manage end-to-end digital marketing campaigns, analyze performance data, and apply AI-driven tools to boost efficiency — skills directly applicable to real agency and brand marketing roles.",
      },
      seoHeading: "Advanced Digital Marketing Course in Mumbai with AI",
      curriculum: curriculum_dm,
      certificateSlots: { adsshala: cert_dm1, internship: cert_dm2 },
      salaryStats: salaryDigitalMarketing,
      path: {
         heading: "Become a Digital Marketing Professional in Mumbai",
         text: [
            "The Advanced Digital Marketing & AI Certification at Adsshala takes you from the basics to running real campaigns on Google Ads, Meta, SEO, email and WhatsApp, with AI tools used in every module.",
            "Learn in our classroom at Saki Naka, Andheri, Mumbai or join online. You practise each module on projects, move into a paid internship, and get placement support for digital marketing jobs.",
         ],
      },
      projects: [
         { title: "Google Ads Campaign", text: "Keywords, budget and bids for a real business.", art: "ads" },
         { title: "Social Media Campaign", text: "A month of posts plus a paid campaign.", art: "social" },
         { title: "SEO Audit", text: "Find and fix a live site's SEO issues.", art: "seo" },
         { title: "Email & WhatsApp Campaign", text: "Design, send and track a campaign.", art: "email" },
         { title: "Landing Page", text: "A page that turns ad clicks into leads.", art: "landing" },
         { title: "Analytics Report", text: "Measure results and report what worked.", art: "analytics" },
      ],
      // Still read by the course enquiry page.
      certificateImages: [
         { title: "Certificate of Completion", image: cert_dm1 },
         { title: "Internship Certificate",    image: cert_dm2 },
      ],
   },

   // ── 5. WordPress & Shopify Web Development ───────────────────────────────
   {
      id: 116,
      sku: "wordpress-shopify-web-development-course-in-mumbai",
      // Old URL /course-details/certification-in-web-development-in-mumbai redirects here (next.config.ts).
      thumb: thumb5,
      category: "Development",
      rating: 5,
      title: "WordPress & Shopify Web Development Certification",
      instructors: "David Millar",
      price: 59000,
      onlinePrice: 54000,
      offlinePrice: 59000,
      originalPrice: 130000,
      skill_level: "Beginner",
      overview: "certification-in-web-development",
      price_type: "Free",
      language: "Arabic",
      meta1: "WordPress & Shopify",
      meta2: "Build & Launch Websites",
      meta3: "Mentor Support",
      desc: "Build modern, responsive websites using HTML, CSS, JavaScript, WordPress and Shopify. Graduate with live project experience, an industry certification and full placement support.",
      duration: "3 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "48 Hours",
      certifications: "Yes",
      caseStudies: "25+",
      courseOverview: {
         description: "The Web Development Certification is a comprehensive, hands-on program designed to take you from complete beginner to building fully functional, professional websites and online stores — no coding required. Focused entirely on WordPress and Shopify, you'll learn to design, customize, launch and manage websites and e-commerce stores through live projects and real client-style builds. The course is backed by a 1-month paid internship and 100% placement support to help you transition smoothly into a web development career.",
         learningsIntro: "This program covers WordPress and Shopify end-to-end combining website design, e-commerce setup, SEO, marketing tools and store management so you can build and run any professional website or online store independently.",
         learnings: [
            "Build and customize professional websites on WordPress from scratch",
            "Design pages using Elementor and popular WordPress themes",
            "Set up and manage complete e-commerce stores on WooCommerce and Shopify",
            "Configure payments, shipping and checkout for online stores",
            "Optimize websites for speed, SEO and performance",
            "Use AI tools to speed up website building, content creation and design",
         ],
         closing: "By the end of the course, you'll be able to independently design, launch and manage WordPress websites and Shopify stores, handle real client projects and use AI tools to work more efficiently — skills directly applicable to WordPress Developer, Shopify Developer and freelance web development roles.",
      },
      seoHeading: "WordPress & Shopify Web Development Course in Mumbai",
      curriculum: curriculum_web,
      salaryStats: salaryWebDevelopment,
      path: webDevContent.path,
      projects: webDevContent.projects,
      certificateImages: [],
   },

   // ── 6. Advanced SEO ──────────────────────────────────────────────────────
   {
      id: 115,
      sku: "seo-course-in-mumbai",
      // Old URL /course-details/advanced-seo-certification-in-mumbai redirects here (next.config.ts).
      thumb: thumb4,
      category: "Marketing",
      rating: 5,
      title: "Advanced SEO Certification",
      instructors: "David Millar",
      price: 20000,
      offlinePrice: 20000,
      onlinePrice: 15000,
      originalPrice: 35000,
      skill_level: "Beginner",
      overview: "seo-certification",
      price_type: "Free",
      language: "Arabic",
      meta1: "Technical SEO & AI Tools",
      meta2: "Keyword Research & Link Building",
      meta3: "Mentor Support",
      desc: "Master technical SEO, on-page and off-page optimisation, keyword research, link building and AI-powered SEO tools. Learn to rank websites and drive consistent organic traffic professionally.",
      duration: "2 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "32 Hours",
      certifications: "Yes",
      caseStudies: "25+",
      courseOverview: {
         description: "The SEO Certification is a comprehensive, hands-on program designed to take you from SEO basics to advanced search engine strategy across both on-page and off-page disciplines. From keyword research and technical SEO to link building, local SEO and AI-powered tools, you'll gain practical experience through live website audits, real ranking projects and hands-on tool training. The course is backed by a 1-month paid internship and 100% placement support to help you transition smoothly into an SEO or digital marketing career.",
         learningsIntro: "This program covers the complete SEO toolkit, combining search strategy, technical knowledge, content optimization and analytics so you can improve rankings, drive organic traffic and deliver measurable results for any website or business.",
         learnings: [
            "Perform in-depth keyword research and competitor analysis",
            "Optimize web pages for search engines using on-page SEO techniques",
            "Fix technical SEO issues including site speed, crawlability and structured data",
            "Build high-quality backlinks through proven off-page SEO strategies",
            "Set up and manage Google Search Console, Google Analytics & SEO tools",
            "Use AI tools to scale content creation, audits and SEO reporting",
         ],
         closing: "By the end of the course, you'll be able to independently plan and execute SEO strategies, conduct full website audits, track and report organic performance and apply AI tools to boost efficiency — skills directly applicable to SEO executive, content strategist and digital marketing roles.",
      },
      seoHeading: "SEO Course in Mumbai",
      curriculum: curriculum_seo,
      salaryStats: salarySeo,
      path: seoContent.path,
      projects: seoContent.projects,
      certificateImages: [],
   },

   // ── 7. Marketplace Management ────────────────────────────────────────────
   {
      id: 114,
      sku: "marketplace-management-course-in-mumbai",
      // Old URL /course-details/marketplace-specialist-program-in-mumbai redirects here (next.config.ts).
      thumb: thumb3,
      category: "Marketing",
      rating: 5,
      title: "Marketplace Management Certification",
      instructors: "David Millar",
      price: 20000,
      offlinePrice: 20000,
      onlinePrice: 15000,
      originalPrice: 35000,
      skill_level: "Beginner",
      overview: "marketplace-certification",
      price_type: "Free",
      language: "Arabic",
      meta1: "5+ Platforms & AI Tools",
      meta2: "Live Seller Account Training",
      meta3: "Mentor Support",
      desc: "Become a certified marketplace specialist. Learn to sell on Amazon, Flipkart and Meesho — from product listings and catalogue management to sponsored ads and scaling strategies.",
      duration: "1 Month",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "16 Hours",
      certifications: "Yes",
      caseStudies: "25+",
      courseOverview: {
         description: "The Marketplace Certification is a comprehensive, hands-on program designed to take you from marketplace basics to advanced seller strategy across India's top e-commerce platforms. From product listing and catalog management to sponsored ads, inventory and performance analytics, you'll gain practical experience through live seller accounts and real product campaigns. The course is backed by a 1-month paid internship and 100% placement support to help you transition smoothly into an e-commerce or marketplace management career.",
         learningsIntro: "This program covers the complete marketplace management toolkit combining platform knowledge, product strategy, advertising and analytics so you can set up, manage and scale any seller account profitably across multiple platforms.",
         learnings: [
            "Set up and manage seller accounts on Amazon, Flipkart, Meesho, Myntra and more",
            "Create optimized product listings with the right keywords, images, and descriptions",
            "Run and manage sponsored ad campaigns to drive visibility and sales",
            "Handle inventory, orders, returns, and customer service efficiently",
            "Track performance with platform analytics and data-driven decision making",
            "Use AI tools to automate listings, pricing, and marketplace operations",
         ],
         closing: "By the end of the course, you'll be able to independently manage and scale e-commerce seller accounts, run profitable ad campaigns and apply AI tools to maximize efficiency — skills directly applicable to marketplace management, e-commerce executive and catalog management roles.",
      },
      seoHeading: "Amazon & Flipkart Marketplace Course in Mumbai",
      curriculum: curriculum_marketplace,
      salaryStats: salaryMarketplace,
      path: marketplaceContent.path,
      projects: marketplaceContent.projects,
      certificateImages: [],
   },

   // ── 8. Graphic Design & AI ───────────────────────────────────────────────
   {
      id: 112,
      sku: "graphic-design-course-in-mumbai",
      // Old URL /course-details/certification-in-advanced-graphic-design-and-ai-mumbai redirects here (next.config.ts).
      thumb: thumb6,
      category: "Design",
      rating: 5,
      title: "Advanced Graphic Design & AI Certification",
      instructors: "David Millar",
      price: 70800,
      onlinePrice: 65800,
      offlinePrice: 70800,
      originalPrice: 100000,
      skill_level: "Beginner",
      overview: "certification-in-advanced-graphic-design-&-ai",
      price_type: "Free",
      language: "Arabic",
      meta1: "15+ Design Software & AI Tools",
      meta2: "Portfolio Building",
      meta3: "Mentor Support",
      desc: "Learn professional graphic design using Adobe Photoshop, Illustrator, InDesign and AI-powered design workflows. Build a job-ready portfolio, earn a recognised certification and launch your creative career.",
      duration: "3 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "48 Hours",
      certifications: "Yes",
      caseStudies: "25+",
      courseOverview: {
         description: "The Graphic Design Certification is a comprehensive, hands-on program designed to take you from design fundamentals to advanced, industry-ready creative skills. From Adobe Photoshop and Illustrator to Canva, UI/UX basics, branding and AI design tools, you'll gain practical experience through live client-style projects and a professional portfolio. The course is backed by a 1-month paid internship and 100% placement support to help you transition smoothly into a graphic design career.",
         learningsIntro: "This program covers the complete graphic design toolkit — combining design theory, software skills, and real-world application so you can create professional, client-ready work across print, digital, and social media. Master design fundamentals: color theory, typography, layout & composition.",
         learnings: [
            "Design in Adobe Photoshop, Illustrator and Canva",
            "Create logos, brand identities, and complete brand style guides",
            "Build UI/UX basics for web and mobile using Figma",
            "Design social media creatives, ads, and motion graphics",
            "Use AI tools for image generation, editing, and design automation",
         ],
         closing: "By the end of the course, you'll be able to design professional branding, marketing and digital assets, build a strong portfolio, and apply AI-driven tools to boost creativity and efficiency — skills directly applicable to real agency, in-house and freelance design roles.",
      },
      seoHeading: "Graphic Design Course in Mumbai with AI",
      curriculum: curriculum_gd,
      salaryStats: salaryGraphicDesign,
      path: graphicDesignContent.path,
      projects: graphicDesignContent.projects,
      certificateImages: [],
   },

   // ── 9. Social Media Management ───────────────────────────────────────────
   {
      id: 113,
      sku: "social-media-marketing-course-in-mumbai",
      // Old URL /course-details/mastery-in-social-media-management-in-mumbai redirects here (next.config.ts).
      thumb: thumb1,
      category: "Marketing",
      rating: 5,
      title: "Social Media Management Certification",
      instructors: "David Millar",
      price: 20000,
      offlinePrice: 20000,
      onlinePrice: 15000,
      originalPrice: 35000,
      skill_level: "Beginner",
      overview: "mastery-in-social-media-management",
      price_type: "Free",
      language: "Arabic",
      meta1: "10+ Platforms & AI Tools",
      meta2: "Content Strategy",
      meta3: "Mentor Support",
      desc: "Learn to plan, create and grow brand presence across Instagram, Facebook, LinkedIn and YouTube. Master content calendars, analytics, paid ads and influencer strategy with expert mentors.",
      duration: "2 Months",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "32 Hours",
      certifications: "Yes",
      caseStudies: "25+",
      courseOverview: {
         description: "The Mastery in Social Media Management is a comprehensive, hands-on program designed to take you from social media basics to advanced strategy across every major platform. From content creation and community management to paid campaigns, analytics and AI-powered tools, you'll gain practical experience through live brand projects and real campaign work. The course is backed by a 1-month paid internship and 100% placement support to help you transition smoothly into a social media career.",
         learningsIntro: "This program covers the complete social media toolkit combining platform strategy, content creation, paid advertising and performance analytics so you can manage, grow and monetize any brand's social presence.",
         learnings: [
            "Master content strategy and planning across Instagram, Facebook, LinkedIn and YouTube",
            "Create engaging posts, reels, stories and ad creatives using Canva and AI tools",
            "Run and optimize paid social media campaigns across platforms",
            "Build and manage brand communities with strong engagement strategies",
            "Track, analyze and report social media performance using analytics tools",
            "Work with influencers, manage brand reputation and execute viral campaigns",
         ],
         closing: "By the end of the course, you'll be able to independently manage social media for brands and businesses, run paid campaigns, create compelling content and use AI tools to maximize efficiency — skills directly applicable to agency, in-house and freelance social media roles.",
      },
      seoHeading: "Social Media Marketing Course in Mumbai",
      curriculum: curriculum_smm,
      salaryStats: salarySocialMedia,
      path: socialMediaContent.path,
      projects: socialMediaContent.projects,
      certificateImages: [],
   },
   // ── 10. MERN Stack Development ───────────────────────────────────────────
   {
      id: 123,
      sku: "mern-stack-developer-course-in-mumbai",
      thumb: mern_card,
      category: "Development",
      rating: 5,
      title: "MERN Stack Development Certification",
      instructors: "Adsshala",
      price: 85000,
      offlinePrice: 85000,
      onlinePrice: 80000,
      originalPrice: 120000,
      skill_level: "Beginner",
      price_type: "Paid",
      language: "English",
      desc: "Build full stack web apps in JavaScript with MongoDB, Express, React and Node.js.",
      duration: "6 Months (Weekends)",
      mode: "Offline & Online",
      phone: "+91 86521 99991",
      level: "Beginner to Advanced",
      classHours: "96 Hours",
      certifications: "Yes",
      courseOverview: mernContent.overview,
      seoHeading: "MERN Stack Developer Course in Mumbai",
      curriculum: curriculum_mern,
      salaryStats: salaryMern,
      path: mernContent.path,
      projects: mernContent.projects,
   },
]

export default inner_course_data;
