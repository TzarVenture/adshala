import type { CourseCurriculum } from "../InnerCourseData";

// MERN Stack Development: 48 lectures of 2 hours, two each weekend over 6 months.
// Written by Adsshala (December 2026); module order follows common 6-month MERN programs
// at Indian institutes, so learners go from web basics to a deployed full stack capstone.
const curriculum: CourseCurriculum = {
   "intro": "A 6-month weekend program that takes you from HTML, CSS and JavaScript to React, Node.js, Express and MongoDB, with authentication, real-time features, AI integration and a deployed full stack capstone.",
   "modules": [
      {
         "title": "Web Foundations (HTML, CSS & Git)",
         "topics": [
            "How the web works & semantic HTML5",
            "Forms, tables & accessibility basics",
            "CSS selectors, box model & typography",
            "Flexbox, CSS Grid & responsive layouts",
            "Tailwind CSS essentials",
            "Git & GitHub workflow"
         ]
      },
      {
         "title": "JavaScript Essentials",
         "topics": [
            "Variables, types & operators",
            "Control flow, functions & scope",
            "Arrays, objects & JSON",
            "DOM manipulation & events",
            "ES6+: destructuring, spread & modules",
            "Promises, async/await & Fetch API",
            "Mini-Project 1: interactive JavaScript app"
         ]
      },
      {
         "title": "React Frontend Development",
         "topics": [
            "React, Vite & JSX",
            "Components, props & lists",
            "State with useState & controlled forms",
            "useEffect & fetching API data",
            "React Router & protected pages",
            "Context API & custom hooks",
            "State management with Redux Toolkit",
            "Mini-Project 2: React storefront UI"
         ]
      },
      {
         "title": "Backend with Node.js & Express",
         "topics": [
            "Node.js runtime, npm & modules",
            "File system, events & async patterns",
            "Express setup & routing",
            "Middleware & error handling",
            "REST API design & status codes",
            "Request validation",
            "Testing APIs with Postman"
         ]
      },
      {
         "title": "MongoDB & Mongoose",
         "topics": [
            "NoSQL, documents & collections",
            "CRUD queries & filters",
            "Mongoose schemas & models",
            "Relationships & population",
            "Aggregation pipeline basics",
            "Indexes & MongoDB Atlas"
         ]
      },
      {
         "title": "Authentication, Security & Real-Time Apps",
         "topics": [
            "Sign-up & login with bcrypt and JWT",
            "Protected routes & role-based access",
            "File uploads with Multer & cloud storage",
            "Security: CORS, env variables & rate limiting",
            "Real-time features with Socket.IO",
            "Mini-Project 3: real-time chat app"
         ]
      },
      {
         "title": "AI Features in MERN Apps",
         "topics": [
            "Calling AI APIs from Node.js",
            "Building an AI assistant in React",
            "Using AI coding tools responsibly"
         ]
      },
      {
         "title": "Deployment, Capstone & Placement Prep",
         "topics": [
            "Deploying React on Vercel & APIs on Render",
            "Capstone build: database, API & UI",
            "Capstone review & live presentation",
            "Resume, GitHub portfolio & interview prep",
            "Mock interviews & certification"
         ]
      }
   ]
};

export default curriculum;
