import type { CoursePath, CourseProject } from "./InnerCourseData";

interface CourseContent {
  path: CoursePath;
  projects: CourseProject[];
}

export const seoContent: CourseContent = {
  path: {
    heading: "Become an SEO Specialist in Mumbai",
    text: [
      "The Advanced SEO Certification at Adsshala covers keyword research, on-page and technical SEO, link building, local SEO and content optimisation. You work with Google Search Console, GA4, Ahrefs, SEMrush and Screaming Frog. Classes run in our classroom at Saki Naka, Andheri, Mumbai, or online.",
      "By the end you can audit a website, fix ranking issues and report organic growth to a client. The course includes a paid internship, placement support and an Adsshala certificate.",
    ],
  },
  projects: [
    { title: "Keyword Research Map", text: "Search intent and keywords mapped to pages.", art: "seo" },
    { title: "Full Website Audit", text: "Technical and on-page issues, ranked by priority.", art: "code" },
    { title: "Local SEO Setup", text: "Google Business Profile, citations and reviews.", art: "landing" },
    { title: "Link Building Outreach", text: "Prospect list and personalised outreach emails.", art: "email" },
    { title: "Product Page Optimisation", text: "Product schema and category pages for e-commerce.", art: "store" },
    { title: "Monthly SEO Report", text: "Rankings, organic traffic and conversions in GA4.", art: "analytics" },
  ],
};

export const marketplaceContent: CourseContent = {
  path: {
    heading: "Become a Marketplace Manager in Mumbai",
    text: [
      "The Marketplace Management Certification at Adsshala teaches you to sell on Amazon, Flipkart, Meesho and Myntra. You learn seller account setup, product listing and catalog management, pricing, sponsored ads, inventory, returns and performance reporting. Classes run in our classroom at Saki Naka, Andheri, Mumbai, or online.",
      "By the end you can run a seller account from listing to order fulfilment and grow sales across platforms. The course includes a paid internship, placement support and an Adsshala certificate.",
    ],
  },
  projects: [
    { title: "Seller Account Setup", text: "Amazon Seller Central and Flipkart Seller Hub.", art: "store" },
    { title: "Optimised Product Listing", text: "Keyword-rich titles, bullets and product images.", art: "seo" },
    { title: "Sponsored Ads Campaign", text: "Budget, bids and negative keywords on Amazon.", art: "ads" },
    { title: "Pricing and Margin Sheet", text: "Fees, commissions and profit for each product.", art: "data" },
    { title: "Amazon Brand Store", text: "Store layout with product collections and navigation.", art: "design" },
    { title: "Sales Performance Report", text: "Traffic, conversion and ad results in one report.", art: "analytics" },
  ],
};

export const graphicDesignContent: CourseContent = {
  path: {
    heading: "Become a Graphic Designer in Mumbai",
    text: [
      "The Advanced Graphic Design & AI Certification at Adsshala covers design theory, Photoshop, Illustrator, InDesign, Canva, Figma, Premiere Pro, After Effects, Blender and AI design tools. You practise branding, logo design, print layouts, motion graphics and UI design. Classes run in our classroom at Saki Naka, Andheri, Mumbai, or online.",
      "By the end you have a professional portfolio and can take on client briefs for print, social media and digital products. The course includes a paid internship, placement support and an Adsshala certificate.",
    ],
  },
  projects: [
    { title: "Brand Identity Kit", text: "Logo, style guide and business stationery.", art: "design" },
    { title: "Social Media Creatives", text: "Posts, stories and ad banners in Canva.", art: "social" },
    { title: "Print Brochure Layout", text: "Multi-page brochure set up for print in InDesign.", art: "landing" },
    { title: "Animated Logo Intro", text: "Motion graphics and titles in After Effects.", art: "ads" },
    { title: "App UI Prototype", text: "Wireframes and clickable screens in Figma.", art: "app" },
    { title: "AI Product Mockups", text: "AI-generated images placed in product mockups.", art: "store" },
  ],
};

export const webDevContent: CourseContent = {
  path: {
    heading: "Become a WordPress and Shopify Developer in Mumbai",
    text: [
      "The WordPress & Shopify Web Development Certification at Adsshala teaches you to build business websites and online stores without heavy coding. You learn WordPress, Elementor, WooCommerce, Shopify themes, payments, shipping, SEO, site speed, security, hosting and domains. Classes run in our classroom at Saki Naka, Andheri, Mumbai, or online.",
      "By the end you can plan, build and launch a complete website or store for a client. The course includes a paid internship, placement support and an Adsshala certificate.",
    ],
  },
  projects: [
    { title: "Business Website in WordPress", text: "Home, About and Contact pages with Elementor.", art: "landing" },
    { title: "WooCommerce Online Store", text: "Products, Razorpay payments and shipping zones.", art: "store" },
    { title: "Shopify Store Launch", text: "Theme, collections and checkout set up live.", art: "design" },
    { title: "Site Speed Optimisation", text: "Caching, image compression and Core Web Vitals.", art: "code" },
    { title: "On-Page SEO Setup", text: "Yoast, sitemap and SEO-friendly URLs.", art: "seo" },
    { title: "Store Apps Integration", text: "WhatsApp chat, reviews and email marketing apps.", art: "api" },
  ],
};

export const socialMediaContent: CourseContent = {
  path: {
    heading: "Become a Social Media Manager in Mumbai",
    text: [
      "The Social Media Management Certification at Adsshala covers strategy and content for Instagram, Facebook, LinkedIn, YouTube and X. You learn content calendars, Canva design, reels, Meta Ads, influencer campaigns, WhatsApp marketing, reputation management and analytics. Classes run in our classroom at Saki Naka, Andheri, Mumbai, or online.",
      "By the end you can plan, run and report on social media for a brand or client. The course includes a paid internship, placement support and an Adsshala certificate.",
    ],
  },
  projects: [
    { title: "Monthly Content Calendar", text: "Content pillars and posts planned for a month.", art: "social" },
    { title: "Instagram Reels Series", text: "Scripted, shot and edited reels with hooks.", art: "app" },
    { title: "Meta Ads Campaign", text: "Facebook and Instagram ads with lookalike audiences.", art: "ads" },
    { title: "Influencer Campaign Brief", text: "Shortlist, outreach and brief for micro influencers.", art: "email" },
    { title: "Brand Creative Kit", text: "Post templates, reel covers and brand colours.", art: "design" },
    { title: "Social Media Report", text: "Platform insights and KPIs in a monthly report.", art: "analytics" },
  ],
};
