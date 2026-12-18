import type { CourseCurriculum } from "../InnerCourseData";

// From the Java & React Full Stack Development brochure (48 lectures, 24 weeks).
const curriculum: CourseCurriculum = {
   "intro": "A 6-month weekend program covering HTML, CSS, JavaScript, React, MySQL, Core Java and Spring Boot, ending with a deployed full stack capstone and placement preparation.",
   "modules": [
      {
         "title": "Web Designing Foundations (HTML, CSS & Bootstrap)",
         "topics": [
            "Web architecture & HTML5 core",
            "Semantic HTML, tables & forms",
            "Selectors, cascade & typography",
            "Box model, display & positioning",
            "Flexbox, CSS Grid & media queries",
            "Bootstrap 5 framework",
            "Git & GitHub version control",
            "Mini-Project 1: responsive business website"
         ]
      },
      {
         "title": "JavaScript Essentials",
         "topics": [
            "Variables, types & operators",
            "Control flow, functions & scope",
            "Arrays, objects & JSON",
            "DOM manipulation & events",
            "ES6+ & array higher-order functions",
            "Promises, async/await & Fetch"
         ]
      },
      {
         "title": "React JS Frontend Basics",
         "topics": [
            "SPA, Virtual DOM & Vite setup",
            "Components, props & lists",
            "useState & lifting state",
            "Controlled forms & CRUD UI",
            "useEffect, React Router & Context",
            "Mini-Project 2: React product storefront"
         ]
      },
      {
         "title": "Database Basics with MySQL",
         "topics": [
            "RDBMS, DDL & constraints",
            "DML & DQL querying",
            "Aggregates, grouping & subqueries",
            "Relationships, joins & normalization"
         ]
      },
      {
         "title": "Core Java & OOPs Essentials",
         "topics": [
            "JVM architecture & syntax",
            "Control flow & methods",
            "Arrays, Strings & Wrappers",
            "Classes, constructors & encapsulation",
            "Inheritance & polymorphism",
            "Abstraction, interfaces & packages",
            "Exceptions, Collections & Java 8",
            "Mini-Project 3: console management system"
         ]
      },
      {
         "title": "Spring Boot & REST APIs",
         "topics": [
            "Maven, IoC & Spring Initializr",
            "REST principles & first controller",
            "Full CRUD & ResponseEntity",
            "Validation, errors & Postman",
            "ORM, JPA entities & MySQL",
            "JpaRepository & relationships",
            "Service layer & transactions",
            "Register/Login & password hashing"
         ]
      },
      {
         "title": "Full-Stack Integration, Capstone & Placement Prep",
         "topics": [
            "CORS & Axios integration",
            "End-to-end CRUD & auth UI",
            "Capstone database & backend APIs",
            "Capstone React UI & review",
            "Cloud hosting & environment config",
            "Capstone live presentation",
            "Resume & technical interview prep",
            "Mock interviews & certification"
         ]
      }
   ]
};

export default curriculum;
