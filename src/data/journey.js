import diplomaPreview from "../assets/certificates/diploma-1.jpg";
import hndPreview from "../assets/certificates/hnd-1.jpg";

export const education = [
  {
    id: 1,
    qualification: "Software Engineering Degree",
    certificatePending: true,
    level: "Degree Programme",
    description:
      "Academic studies covering software development, application architecture, and software engineering principles.",
  },
  {
    id: 2,
    qualification: "Higher National Diploma",
    certificateUrl: hndPreview,
    level: "Level 5",
    description:
      "Higher-level studies in software development and computing.",
  },
  {
    id: 3,
    qualification: "Diploma",
    certificateUrl: diplomaPreview,
    level: "Level 4",
    description:
      "Foundational studies in programming and computing.",
  },
];

export const practicalExperience = [
  {
    id: 1,
    title: "Android Application Development",
    project: "Smartify Laptop & Mobile",
    description:
      "Developed mobile commerce features including product variants, cart management, orders, and Firebase integration.",
    technologies: ["Java", "Android", "Firebase"],
  },
  {
    id: 2,
    title: "Enterprise Application Development",
    project: "GlobalTrade",
    description:
      "Worked with modular Jakarta EE architecture, relational persistence, and enterprise application concepts.",
    technologies: ["Java", "Jakarta EE", "PostgreSQL"],
  },
  {
    id: 3,
    title: "Object-Oriented System Design",
    project: "SmartCity360",
    description:
      "Applied object-oriented design patterns to smart-city infrastructure and service scenarios.",
    technologies: ["Java", "SQLite", "Design Patterns"],
  },
];
