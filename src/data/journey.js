// Add the certificate scans as hnd or diploma in src/assets/certificates.
const certificateFiles = import.meta.glob("../assets/certificates/*.{pdf,png,jpg,jpeg}", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

function certificateUrl(name) {
  return Object.entries(certificateFiles).find(([path]) =>
    path.split("/").pop().split(".")[0] === name
  )?.[1];
}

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
    certificateUrl: certificateUrl("hnd"),
    level: "Level 5",
    description:
      "Higher-level studies in software development and computing.",
  },
  {
    id: 3,
    qualification: "Diploma",
    certificateUrl: certificateUrl("diploma"),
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
