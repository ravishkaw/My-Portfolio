import { FaLinkedin, FaGithub } from "react-icons/fa";
import {
  MdEmail,
  MdPhoneAndroid,
  MdWhatsapp,
  MdLocationOn,
} from "react-icons/md";

export const profile = {
  name: "Ravishka Wijerathne",
  role: "Software Engineer",
  company: "Pristine Solutions (Pvt) Ltd",
  location: "Colombo, Sri Lanka",
  headline: "Ravishka Wijerathne",
  tagline:
    "I build full-stack web applications, backend APIs, and SAP Business One integrations.",
  aboutIntro:
    "I'm a Software Engineer at Pristine Solutions (Pvt) Ltd and a BIT graduate of the University of Colombo.",
  aboutBody:
    "My work sits between modern web development and enterprise ERP systems—building TypeScript, React, Angular, Node.js, NestJS, .NET, and Java services backed by MS SQL Server, SAP HANA, and MongoDB, and integrating them with SAP Business One and SAP Customer Checkout.",
  resumeUrl:
    "https://drive.google.com/file/d/1iw27BXIuom_5H1RBqT6ZbKy8leJcN6g2/view",
  email: "ravishkawj@gmail.com",
};

export const navLinks = [
  { id: 1, name: "Home", url: "/", section: "home" },
  { id: 2, name: "About", url: "/#about", section: "about" },
  { id: 3, name: "Skills", url: "/#skills", section: "skills" },
  { id: 4, name: "Projects", url: "/#projects", section: "projects" },
  { id: 5, name: "Contact", url: "/#contact", section: "contact" },
];

export const fallbackProjects = [
  {
    id: "fallback-1",
    title: "Enterprise ERP Integration Service",
    description:
      "Backend integration service and REST API layer synchronizing business data and automated workflows between web applications and SAP Business One.",
    url: "https://github.com/ravishkaw",
    tags: ["TypeScript", "NestJS", "SAP Business One", "MongoDB"],
    featured: true,
  },
  {
    id: "fallback-2",
    title: "Retail POS Extension Suite",
    description:
      "Custom plugin extensions and REST integrations built for SAP Customer Checkout to streamline retail point-of-sale workflows.",
    url: "https://github.com/ravishkaw",
    tags: ["Java", "SAP CCO", "REST APIs", "SQL"],
    featured: true,
  },
  {
    id: "fallback-3",
    title: "Operations & Booking Web Portal",
    description:
      "Full-stack web application featuring role-based access, booking management, and administrative dashboards.",
    url: "https://github.com/ravishkaw",
    tags: ["React", "Node.js", "Express", "PostgreSQL"],
    featured: true,
  },
];

export const highlights = [
  {
    id: 1,
    title: "Software Engineer",
    org: "Pristine Solutions (Pvt) Ltd",
    period: "Sep 2026 – Present",
    badge: "Current",
    description:
      "Full-stack web applications, backend APIs, and SAP Business One integrations.",
  },
  {
    id: 2,
    title: "Associate Software Engineer",
    org: "Pristine Solutions (Pvt) Ltd",
    period: "Aug 2025 – Sep 2026",
    description:
      "Enterprise integrations, custom SAP Customer Checkout (CCO) plugins, and REST APIs.",
  },
  {
    id: 3,
    title: "Intern Software Engineer",
    org: "Synexis Technologies",
    period: "Jan 2025 – Aug 2025",
    description:
      "Features across web portals, travel applications, and desktop software.",
  },
  {
    id: 4,
    title: "BIT – Information Technology",
    org: "University of Colombo",
    period: "Graduated Aug 2025",
    description:
      "Bachelor of Information Technology covering software engineering, web systems, and databases.",
  },
];

export const timeline = [
  {
    id: 1,
    date: "2026-09-01",
    dateLabel: "Sep 2026 – Present",
    title: "Software Engineer",
    org: "Pristine Solutions (Pvt) Ltd",
    type: "work",
    badge: "Current",
    description:
      "Promoted to Software Engineer, working across web applications, backend APIs, and enterprise integrations.",
    bullets: [
      "Build full-stack web applications and backend services with TypeScript, React, Node.js, and NestJS.",
      "Develop SAP Business One integrations and automated business workflows.",
      "Design and maintain databases across MongoDB and SAP HANA.",
    ],
    tags: [
      "TypeScript",
      "NestJS",
      "Node.js",
      "React",
      "SAP Business One",
      "MongoDB",
    ],
  },
  {
    id: 2,
    date: "2025-08-01",
    dateLabel: "Aug 2025 – Sep 2026",
    title: "Associate Software Engineer",
    org: "Pristine Solutions (Pvt) Ltd",
    type: "work",
    description:
      "Developed enterprise integrations, POS extensions, and backend APIs.",
    bullets: [
      "Built custom plugins and extensions for SAP Customer Checkout (CCO).",
      "Developed REST APIs and data synchronization services for client systems.",
      "Collaborated on feature delivery, testing, and production deployments.",
    ],
    tags: [
      "SAP Customer Checkout",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "SQL",
    ],
  },
  {
    id: 3,
    date: "2025-08-15",
    dateLabel: "Aug 2025",
    title: "BIT (Bachelor of Information Technology)",
    org: "University of Colombo",
    type: "education",
    badge: "Degree",
    description:
      "Graduated with a Bachelor of Information Technology degree from UOC.",
    bullets: [
      "Focused on software engineering, full-stack development, database systems, and application design.",
    ],
    tags: [
      "Software Engineering",
      "Web Development",
      "Databases",
      "Data Structures",
    ],
  },
  {
    id: 4,
    date: "2025-01-01",
    dateLabel: "Jan 2025 – Aug 2025",
    title: "Intern Software Engineer",
    org: "Synexis Technologies",
    type: "work",
    description:
      "Contributed to web portals, travel applications, and desktop software.",
    bullets: [
      "Built frontend and backend features for web portals and desktop applications.",
      "Assisted with deployments, bug fixes, and testing.",
    ],
    tags: ["Web Applications", "Desktop Apps", "Full-Stack", "JavaScript"],
  },
  {
    id: 5,
    date: "2024-08-15",
    dateLabel: "Aug 2024",
    title: "Higher Diploma in Information Technology",
    org: "University of Colombo",
    type: "education",
    description:
      "Covered full-stack development, software engineering practices, and database management.",
    tags: ["Full-Stack", "OOP", "Database Management"],
  },
  {
    id: 6,
    date: "2024-07-15",
    dateLabel: "Jul 2024",
    title: "Diploma in Information Technology",
    org: "University of Colombo",
    type: "education",
    description:
      "Fundamentals of programming, software engineering, and database design.",
    tags: ["Programming", "SQL", "Data Structures"],
  },
  {
    id: 7,
    date: "2023-01-01",
    dateLabel: "2023",
    title: "Meta Front-End Developer Certificate",
    org: "Meta / Coursera",
    type: "certification",
    description:
      "Professional certification covering HTML5, CSS3, modern JavaScript, and React.",
    tags: ["React", "JavaScript", "Responsive Design"],
  },
];

export const skillGroups = [
  {
    id: 1,
    group: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "Java",
      "C# / .NET",
      "SQL / SQLScript",
      "HTML5 & CSS3",
    ],
  },
  {
    id: 2,
    group: "Web & Backend",
    items: [
      "React",
      "Angular",
      "Node.js",
      "NestJS",
      "Express.js",
      "Spring Boot",
      "ASP.NET",
      "Tailwind CSS",
    ],
  },
  {
    id: 3,
    group: "Enterprise & ERP",
    items: [
      "SAP Business One",
      "SAP Customer Checkout",
      "Service Layer APIs",
      "B1iF Integrations",
    ],
  },
  {
    id: 4,
    group: "Databases",
    items: [
      "MS SQL Server",
      "SAP HANA",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: 5,
    group: "Infrastructure & Tools",
    items: ["Git", "Docker", "Linux", "Nginx", "Postman", "Vite"],
  },
];

export const contacts = [
  {
    id: 1,
    label: "Email",
    details: "ravishkawj@gmail.com",
    url: "mailto:ravishkawj@gmail.com",
    icon: <MdEmail />,
  },
  {
    id: 2,
    label: "Phone",
    details: "+94 77 504 8662",
    url: "tel:+94775048662",
    icon: <MdPhoneAndroid />,
  },
  {
    id: 3,
    label: "WhatsApp",
    details: "Message on WhatsApp",
    url: "https://wa.me/message/TXZIG3WXVCNGD1",
    icon: <MdWhatsapp />,
  },
  {
    id: 4,
    label: "Location",
    details: "Colombo, Sri Lanka",
    url: null,
    icon: <MdLocationOn />,
  },
];

export const socialLinks = [
  {
    id: 1,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ravishka-wijerathne",
    icon: <FaLinkedin />,
  },
  {
    id: 2,
    name: "GitHub",
    url: "https://www.github.com/ravishkaw",
    icon: <FaGithub />,
  },
];
