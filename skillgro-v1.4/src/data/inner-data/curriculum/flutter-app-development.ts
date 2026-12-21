import type { CourseCurriculum } from "../InnerCourseData";

// From the Flutter App Development with AI brochure, extended to 6 months (48 lectures,
// two 2-hour classes each weekend) with a backend module for Firebase, MySQL and MongoDB.
const curriculum: CourseCurriculum = {
   "intro": "A 6-month weekend program covering Flutter widgets, responsive UI, state management, REST APIs, local storage, backends with Firebase, MySQL and MongoDB, and AI features, through to testing and Play Store deployment.",
   "modules": [
      {
         "title": "Introduction to Flutter & Widget Layouts",
         "topics": [
            "Introduction to mobile application development",
            "Flutter development environment",
            "Flutter application fundamentals",
            "Basic Flutter widgets",
            "Flutter layout widgets",
            "Scrolling & advanced layout widgets"
         ]
      },
      {
         "title": "UI Design, Responsive Development & Forms",
         "topics": [
            "Flutter UI styling",
            "Responsive & adaptive UI",
            "Navigation & routing",
            "Input widgets",
            "Form handling & validation",
            "Interactive Flutter components"
         ]
      },
      {
         "title": "State Management & REST API Consumption",
         "topics": [
            "State management fundamentals",
            "Provider state management",
            "Riverpod state management",
            "Understanding REST APIs",
            "API consumption in Flutter",
            "Advanced API response handling"
         ]
      },
      {
         "title": "Local Storage, Firebase & Application Architecture",
         "topics": [
            "Local storage fundamentals",
            "SQLite database",
            "Firebase services with Flutter",
            "Flutter application architecture",
            "Advanced Flutter features",
            "Professional Flutter development practices"
         ]
      },
      {
         "title": "App Backends with Firebase, MySQL & MongoDB",
         "topics": [
            "Choosing a backend for a mobile app",
            "Firebase Authentication & Cloud Firestore",
            "MySQL tables, queries & relationships",
            "MongoDB documents, collections & queries",
            "Connecting Flutter to a REST backend",
            "Mini-project: Flutter app with a live database"
         ]
      },
      {
         "title": "Generative AI & AI Integration with Flutter",
         "topics": [
            "Introduction to Artificial Intelligence",
            "AI tools & AI services",
            "Prompt engineering fundamentals",
            "Integrating AI services",
            "AI chatbot interface development",
            "AI-powered text features"
         ]
      },
      {
         "title": "Advanced AI Features, Testing & Deployment",
         "topics": [
            "Intelligent AI features",
            "Multimodal AI integration",
            "AI security, performance & cost management",
            "Debugging & testing",
            "Application optimization & deployment",
            "Course revision & technical preparation"
         ]
      }
   ]
};

export default curriculum;
