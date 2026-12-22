// ============================================================================
// ALL SITE CONTENT LIVES HERE. Edit this file to update the portfolio.
// The page, the 3D world (labels, orbits), the loader, the command palette,
// the "Ask my agent" console, index.html, sitemap.xml and robots.txt all
// read from it.
// ============================================================================

/** Site-wide settings: SEO, social cards, resume, footer. */
export const site = {
  /** public URL with trailing slash; update when deploying to a custom domain */
  url: "https://hrushi73.github.io/portfolio/",
  /** browser tab and social card title */
  title: "Hrushikesh Malshikare · Cloud Native Full Stack Developer",
  /** meta description and social card text */
  description:
    "Hrushikesh Malshikare is a Cloud Native Full Stack Developer in Pune with 4 years of experience building enterprise applications with Java, Spring Boot, React, Angular, AWS, and Kubernetes.",
  /** html lang attribute and og:locale */
  lang: "en",
  locale: "en_IN",
  /** the uploaded resume PDF and the file name visitors download it as */
  resume: `${import.meta.env.BASE_URL}Hrushikesh_Malshikare_Resume_V10.pdf`,
  resumeName: "Hrushikesh_Malshikare_Resume_V10.pdf",
  /** social card image in public/ (1200x630) and its alt text */
  ogImage: "/og.png",
  ogAlt: "A ray traced black hole with a fiery red and orange accretion disk beside the name Hrushikesh Malshikare",
  /** Twitter / X handle for the social card, or "" for none */
  twitter: "",
  /** small print at the bottom of the contact view; set to "" to remove it */
  footerNote: "",
  /** social links shown in contact and the command palette */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hrushikesh-malshikare-5554871ab" },
    { label: "GitHub", href: "https://github.com/Hrushi73" },
  ],
  /** optional "more work" link (unused when there is no project reel) */
  moreWork: null as { text: string; label: string; href: string } | null,
};

export const profile = {
  name: "Hrushikesh Malshikare",
  role: "Cloud Native Full Stack Developer",
  /** one line under the name in the hero */
  headline: "Cloud Native Full Stack Developer at SAP Fioneer. Enterprise Java, Spring Boot, React, Angular, AWS, and high-throughput backend systems.",
  location: "Pune, Maharashtra, India",
  /** short place name used as the label on the About body in 3D */
  city: "Pune",
  coords: "18.52° N, 73.86° E",
  timezone: "IST, UTC+5:30",
  email: "hrushikeshmalshikare710@gmail.com",
  phone: "+91 7498071170",
  /** used by the agent when it talks about you in the third person */
  pronouns: { subject: "he", object: "him", possessive: "his" },
  intro:
    "I build enterprise full-stack applications across Java, Spring Boot, React, Angular, and cloud infrastructure—focused on reliable microservices, data performance, and clean delivery from backend to UI.",
  /** About section heading */
  aboutHeading: "Four years building enterprise systems that scale reliably.",
  about: [
    "I'm a Cloud Native Full Stack Developer at SAP Fioneer in Pune, contributing to enterprise banking platforms across backend services and frontend workflows. Over the past 4 years, I have worked across the full SDLC in Agile Scrum teams at SAP Fioneer, Accenture, and TIAA India.",
    "My core stack centers on Java, Spring Boot microservices, REST APIs, Kafka, MongoDB, MySQL, Oracle, and Redis, paired with React, Angular, Redux, and Material UI on the frontend. On the infrastructure side, I work hands-on with AWS, OpenShift, Docker, Kubernetes, Jenkins CI/CD, Terraform, and Scalr.",
    "I earned my B.Tech. in Computer Engineering from Pune Institute of Computer Technology (2019–2023) with a 9.75 CGPA. I also actively integrate AI-assisted developer tools—including Amazon Q, Cursor, GitHub Copilot, Playwright, and local Ollama models via MCP—to streamline engineering workflows.",
  ],
};

export type Experience = {
  role: string;
  org: string;
  /** short name used for the label on this orbit in the 3D scene */
  short: string;
  place: string;
  start: string;
  end: string;
  points: string[];
};

/** newest first. The first entry is treated as the current role. */
export const experience: Experience[] = [
  {
    role: "Cloud Native Full Stack Developer · Contributor",
    org: "SAP Fioneer",
    short: "SAP Fioneer",
    place: "Pune",
    start: "Apr 2026",
    end: "Present",
    points: [
      "Developed and enhanced a full-stack Batch Processing Plugin with backend services and frontend components to create, submit, and manage batch operations.",
      "Implemented queue-based asynchronous batch processing enabling sequential background execution with reliable processing workflows.",
      "Built frontend and backend lifecycle management features covering batch submission, execution monitoring, and status tracking.",
      "Contributed to a Global Messaging UI for banking institutions supporting bulk customer communication through a centralized messaging interface.",
      "Integrated frontend components with backend services across enterprise banking applications to support scalable business workflows.",
    ],
  },
  {
    role: "Full Stack Engineer · Packaged Application Development Analyst",
    org: "Accenture",
    short: "Accenture",
    place: "Pune",
    start: "Feb 2025",
    end: "Apr 2026",
    points: [
      "Designed and developed modular Spring Boot microservices with RESTful architecture and secure API integration.",
      "Engineered MongoDB backend systems and indexing strategies that optimized query performance by 40% for 500,000+ daily active users.",
      "Built a high-throughput Kafka producer handling 1 Million messages/sec during peak load for scalable data ingestion.",
      "Architected AWS infrastructure using Terraform, covering IAM roles, access policies, KMS key management, S3 replication/archival, and Lambda triggers on S3 uploads.",
      "Migrated a MongoDB instance from AWS IaaS to MongoDB Atlas with zero downtime, and implemented encryption for PII prior to database storage.",
    ],
  },
  {
    role: "Full Stack Engineer · Analyst",
    org: "TIAA India",
    short: "TIAA India",
    place: "Pune",
    start: "Feb 2023",
    end: "Feb 2025",
    points: [
      "Integrated a Redis caching layer to cut frequent database lookups, reducing latency and improving application throughput.",
      "Built a data scraping pipeline extracting from SQL and NoSQL databases, transforming records, and storing formatted files in Amazon S3.",
      "Identified and remediated critical security vulnerabilities using the Snyk dashboard and served as SME for critical microservices.",
      "Facilitated production releases of microservices that onboarded 10k+ users in the first month.",
      "Enhanced code coverage of legacy applications by 90% with JUnit to improve reliability and reduce operational risk.",
    ],
  },
  {
    role: "Problem Curator · Remote Internship",
    org: "iMocha",
    short: "iMocha",
    place: "Remote",
    start: "Aug 2022",
    end: "Nov 2022",
    points: [
      "Created and solved competitive programming problems spanning core data structures and algorithms.",
      "Authored clear problem statements and built comprehensive test cases across multiple difficulty levels.",
    ],
  },
];

export const education = [
  { degree: "B.Tech. Computer Engineering (9.75 CGPA)", school: "Pune Institute of Computer Technology", year: "2019–2023" },
];

/** Project categories (empty because projects are dropped). */
export const categories: { name: string; color: string }[] = [];
export type Category = string;

export type Project = {
  title: string;
  summary: string;
  detail: string;
  category: Category;
  stack: string[];
  metric?: { value: string; label: string };
  year: string;
  links?: { label: string; href: string }[];
  badge?: string;
  award?: boolean;
};

/** Flagship section dropped per request. */
export const featured: {
  title: string;
  tagline: string;
  description: string;
  facts: string[];
  stack: string[];
  links: { label: string; href: string }[];
  parts: { name: string; role: string }[];
} = {
  title: "",
  tagline: "",
  description: "",
  facts: [],
  stack: [],
  links: [],
  parts: [],
};

/** Projects section dropped per request. */
export const projects: Project[] = [];

export type Publication = {
  title: string;
  venue: string;
  where: string;
  publisher: string;
  year: string;
  note?: string;
  award?: boolean;
};

/** Research and awards omitted per request. */
export const publications: Publication[] = [];

/** Research section copy (unused while publications is empty) */
export const research = {
  heading: "",
  lead: "",
};

/** Toolkit: 4 groups mapped to the 4 inner-edge orbiting bodies in 3D. */
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages & Web",
    items: ["Java", "JavaScript", "Python", "C++", "HTML", "CSS", "Angular", "React", "Redux", "Bootstrap", "Material UI"],
  },
  {
    group: "Backend & Data",
    items: ["Spring Boot", "Microservices", "Spring Core", "Spring MVC", "Spring Security", "JPA", "REST API", "Oracle", "MySQL", "MongoDB", "Redis", "Kafka"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "OpenShift", "Docker", "Kubernetes", "Jenkins (CI/CD)", "CloudBees", "Terraform", "Scalr", "Snyk"],
  },
  {
    group: "Testing & AI Tools",
    items: ["JUnit", "Mockito", "Cucumber", "Amazon Q", "Cursor", "GitHub Copilot", "ChatGPT", "Playwright", "Ollama", "MCP"],
  },
];

export const certifications = [
  { name: "Google Certified Professional Cloud Architect", issuer: "Google Cloud", date: "" },
  { name: "Google Certified Associate Data Practitioner", issuer: "Google Cloud", date: "" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "" },
  { name: "Machine Learning (Andrew NG)", issuer: "Stanford University / Coursera", date: "" },
];

/** Contact section copy */
export const contact = {
  heading: "Let's connect.",
  lead: "Open to conversations about full-stack engineering, Spring Boot microservices, cloud-native systems, or new opportunities.",
};
