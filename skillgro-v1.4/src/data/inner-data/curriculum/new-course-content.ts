import type { CourseOverview, CoursePath, CourseProject } from "../InnerCourseData";

// Overview, path and practical work for the three new courses, written from their brochures.

interface NewCourseContent {
   overview: CourseOverview;
   path: CoursePath;
   projects: CourseProject[];
}

export const javaContent: NewCourseContent = {
   overview: {
      description:
         "The Java Full Stack Development Certification is a 6-month weekend program with 48 lectures of 2 hours each, held every Saturday and Sunday. You start with HTML, CSS, Bootstrap and JavaScript, then build interfaces in React and design databases in MySQL. The second half covers Core Java, OOPs and Spring Boot REST APIs with Hibernate and Spring Data JPA. The last month connects React to Spring Boot, ends in a deployed capstone project and prepares you for interviews.",
      learningsIntro: "By the end of the course you will be able to:",
      learnings: [
         "Build responsive websites with HTML5, CSS3 and Bootstrap 5",
         "Write modern JavaScript, including ES6+, async/await and the Fetch API",
         "Create React apps with hooks, React Router and Context API",
         "Design MySQL schemas and write joins, subqueries and aggregate queries",
         "Build validated REST APIs with Spring Boot, JPA and Hibernate",
         "Deploy a full stack app on Netlify or Vercel and Render or Railway"
      ],
      closing:
         "Every module ends in a practical lab, and the course closes with mock interviews and the Adsshala course completion certificate."
   },
   path: {
      heading: "Become a Java Full Stack Developer in Mumbai",
      text: [
         "The Java Full Stack Development Certification at Adsshala teaches HTML, CSS, JavaScript, React, MySQL, Core Java and Spring Boot in one weekend program. Classes run at our Saki Naka, Andheri, Mumbai classroom or online, with 48 lectures over 6 months.",
         "You build three mini-projects and a full stack capstone that you deploy live and present. The course includes resume and interview preparation, mock interviews, placement support, a paid internship and the Adsshala certificate."
      ]
   },
   projects: [
      { title: "Responsive Business Website", text: "Multi-section site published on GitHub Pages", art: "landing" },
      { title: "React Product Storefront", text: "Live API data, filters and cart", art: "store" },
      { title: "Library Management System", text: "Console app using OOPs and collections", art: "code" },
      { title: "Spring Boot REST API", text: "Validated CRUD endpoints tested in Postman", art: "api" },
      { title: "Full Stack Capstone", text: "E-commerce store or employee task portal", art: "analytics" },
      { title: "Cloud Deployment", text: "React on Netlify, Spring Boot on Render", art: "app" }
   ]
};

export const flutterContent: NewCourseContent = {
   overview: {
      description:
         "The Flutter App Development with AI Certification is a 6-month weekend program with 48 lectures, two 2-hour classes each weekend. The first two months cover Flutter widgets, layouts, responsive UI, navigation and forms. Months three and four add state management with Provider and Riverpod, REST API consumption, SQLite and app architecture, plus backends with Firebase, MySQL and MongoDB. The last two months bring AI into your apps with chatbots, text features and multimodal input, then finish with testing and Play Store deployment.",
      learningsIntro: "By the end of the course you will be able to:",
      learnings: [
         "Build mobile interfaces with Flutter widgets and responsive layouts",
         "Handle navigation, forms, user input and validation",
         "Manage app state with Provider and Riverpod",
         "Consume REST APIs and parse JSON responses",
         "Store data with SQLite, Firebase, MySQL and MongoDB",
         "Add AI chatbots, text features and voice input to Flutter apps"
      ],
      closing:
         "Progress is checked with an assessment every week and a final examination at the end of the course."
   },
   path: {
      heading: "Become a Flutter App Developer in Mumbai",
      text: [
         "The Flutter App Development with AI Certification at Adsshala teaches Flutter widgets, responsive UI, state management, REST APIs, Firebase, MySQL, MongoDB and AI integration in 48 lectures over 6 months. Classes run at our Saki Naka, Andheri, Mumbai classroom or online.",
         "You learn to build, test and release Android apps that use AI services, with weekly assessments and a final exam. The course includes placement support, a paid internship and the Adsshala certificate."
      ]
   },
   projects: [
      { title: "AI Chatbot App", text: "Chat UI with streaming AI responses", art: "app" },
      { title: "Responsive Form Screens", text: "Validated forms that adapt to any screen", art: "design" },
      { title: "REST API Data App", text: "Fetch, parse and paginate JSON data", art: "api" },
      { title: "Offline Records App", text: "SQLite CRUD with local storage", art: "data" },
      { title: "AI Text Tools", text: "Summarise, rewrite and translate text", art: "code" },
      { title: "Play Store Release", text: "Signed APK and AAB builds", art: "store" }
   ]
};

export const dataScienceContent: NewCourseContent = {
   overview: {
      description:
         "The Data Science & AI/ML Certification is a 6-month weekend program with 48 lectures, two 2-hour classes each weekend. It starts with Python, NumPy, Pandas and visualisation, then builds the mathematics, statistics and SQL that data work depends on. From there you study machine learning and deep learning, with key methods such as regression and backpropagation worked through by hand. The course ends with NLP, LLM fundamentals, LangChain and retrieval-augmented generation.",
      learningsIntro: "By the end of the course you will be able to:",
      learnings: [
         "Clean, analyse and visualise data with Python, Pandas and Seaborn",
         "Apply probability, statistics and hypothesis testing to real questions",
         "Query data with SQL joins and window functions",
         "Train and tune machine learning models, from regression to XGBoost",
         "Build neural networks, CNNs and transformer-based models",
         "Create LLM applications with LangChain, vector stores and RAG"
      ],
      closing:
         "Each topic moves from the underlying maths to working code, so you understand why a model works as well as how to use it."
   },
   path: {
      heading: "Become a Data Scientist in Mumbai",
      text: [
         "The Data Science & AI/ML Certification at Adsshala covers Python, statistics, SQL, machine learning, deep learning, NLP and LLM applications in 48 lectures over 6 months. Classes run at our Saki Naka, Andheri, Mumbai classroom or online.",
         "You finish able to analyse data, build and evaluate models and create RAG applications with LangChain. The course includes placement support, a paid internship and the Adsshala certificate."
      ]
   },
   projects: [
      { title: "Exploratory Data Analysis", text: "Clean and visualise a dataset with Pandas", art: "analytics" },
      { title: "SQL Analytics Queries", text: "Joins and window functions on real tables", art: "data" },
      { title: "Classification Model", text: "Logistic regression to XGBoost, tuned and evaluated", art: "code" },
      { title: "Image Classifier", text: "CNN with transfer learning", art: "design" },
      { title: "Sentiment Analysis", text: "TF-IDF text classification", art: "social" },
      { title: "RAG Chatbot", text: "LangChain, vector store and RAGAS evaluation", art: "api" }
   ]
};

export const mernContent: NewCourseContent = {
   overview: {
      description:
         "The MERN Stack Development Certification is a 6-month weekend program with 48 lectures, two 2-hour classes each weekend. You start with HTML, CSS, Tailwind and modern JavaScript, then build interfaces in React with hooks, routing and Redux Toolkit. The middle months cover Node.js, Express REST APIs and MongoDB with Mongoose. The last part adds login and security, real-time features with Socket.IO and AI features, and ends with a deployed full stack capstone and interview preparation.",
      learningsIntro: "By the end of the course you will be able to:",
      learnings: [
         "Build responsive pages with HTML5, CSS3 and Tailwind CSS",
         "Write modern JavaScript, including ES6+, async/await and the Fetch API",
         "Create React apps with hooks, React Router and Redux Toolkit",
         "Build REST APIs with Node.js and Express",
         "Model and query data in MongoDB with Mongoose",
         "Add JWT login, real-time chat and AI features, then deploy the full app"
      ],
      closing:
         "Every module ends in a practical lab, and the course closes with a capstone presentation, mock interviews and the Adsshala course completion certificate."
   },
   path: {
      heading: "Become a MERN Stack Developer in Mumbai",
      text: [
         "The MERN Stack Development Certification at Adsshala teaches MongoDB, Express, React and Node.js in one weekend program. Classes run at our Saki Naka, Andheri, Mumbai classroom or online, with 48 lectures over 6 months.",
         "You build three mini-projects and a full stack capstone that you deploy live and present. The course includes resume and interview preparation, mock interviews, placement support, a paid internship and the Adsshala certificate."
      ]
   },
   projects: [
      { title: "Responsive Portfolio Site", text: "HTML, Tailwind and JavaScript, live on GitHub Pages", art: "landing" },
      { title: "React Storefront", text: "Product list, filters and cart with Redux Toolkit", art: "store" },
      { title: "Task Manager API", text: "Express and MongoDB CRUD tested in Postman", art: "api" },
      { title: "Real-Time Chat App", text: "Socket.IO messaging with JWT login", art: "social" },
      { title: "AI Assistant Feature", text: "AI responses served from Node.js into React", art: "app" },
      { title: "Full Stack Capstone", text: "Deployed MERN app with admin dashboard", art: "analytics" }
   ]
};
