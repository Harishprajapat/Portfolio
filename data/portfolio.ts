export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export interface ProjectItemData {
  id: string;
  number: string;
  name: string;
  tagline: string;
  role: string;
  description: string;
  problem: string;
  features: { title: string; description: string }[];
  userValue: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  screenshot: ProjectScreenshot;
}

export type TechCategoryIcon =
  | "layout"
  | "server"
  | "database"
  | "sparkles"
  | "terminal"
  | "layers";

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  icon: TechCategoryIcon;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  keyAreas: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
}

export interface EngineeringFocusItem {
  number: string;
  category: string;
  description: string;
  focusAreas: string[];
  techLabels: string[];
}

export const siteConfig = {
  brandText: "HP",
  brandDot: ".",
  fullName: "HARISH PRAJAPAT",
  title: "FULL STACK DEVELOPER",
  location: "Mumbai, Maharashtra, India",
  shortLocation: "MUMBAI, INDIA",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  relocation: "OPEN TO RELOCATION",
  email: "harishprajapat.dev@gmail.com",
  resumeUrl: "/Harishkumar-Prajapat-Resume.pdf",
  resumeFileName: "Harishkumar-Prajapat-Resume.pdf",
  profileImage: {
    src: "/images/harish-profile.jpg",
    alt: "Harish Prajapat — Full Stack Developer in Mumbai, India",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  socials: {
    github: "https://github.com/Harishprajapat",
    linkedin: "https://www.linkedin.com/in/harish-prajapat/",
  },
} as const;

export const navLinks = [
  { id: "work", label: "WORK", href: "#work" },
  { id: "toolkit", label: "TOOLKIT", href: "#toolkit" },
  { id: "experience", label: "EXPERIENCE", href: "#experience" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "contact", label: "CONTACT", href: "#contact" },
] as const;

export const heroContent = {
  identifierLabel: "PORTFOLIO · FULL STACK DEVELOPER",
  roleLine1: "FULL STACK",
  roleLine2: "DEVELOPER",
  techLabels: ["REACT.JS", "NODE.JS", "MONGODB", "AI INTEGRATION", "JavaScript"],
  firstName: "HARISH",
  lastName: "PRAJAPAT",
  supportingCopy:
    "I'm Harish, a full-stack developer building responsive web applications, robust backend APIs and AI-powered products.",
  primaryCta: {
    label: "EXPLORE MY WORK",
    href: "#work",
  },
  secondaryCta: {
    label: "DOWNLOAD RESUME",
    href: siteConfig.resumeUrl,
  },
  availabilityStatus: "AVAILABLE FOR OPPORTUNITIES",
  locationLabel: "MUMBAI, INDIA",
  relocationLabel: "OPEN TO RELOCATION",
  scrollLabel: "SCROLL TO EXPLORE",
};

export const projectsContent = {
  eyebrow: "01 / SELECTED WORK",
  heading: "SELECTED WORK",
  supportingText: "Two products. Built from frontend to backend.",
  items: [
    {
      id: "applysmart-ai",
      number: "01",
      name: "ApplySmart AI",
      tagline: "AI-POWERED CAREER TOOLKIT",
      role: "AI-POWERED CAREER TOOLKIT",
      description:
        "An AI-powered resume analysis and career toolkit designed to help job seekers understand how well their resumes align with specific job opportunities.",
      problem:
        "Job seekers often struggle to understand resume compatibility with specific job descriptions and identify areas where their resumes need improvement.",
      features: [
        { title: "Resume analysis", description: "Upload a resume and receive an AI-powered evaluation." },
        { title: "ATS scoring", description: "See how your resume performs against a job description." },
        { title: "Skill gap analysis", description: "Identify missing or underrepresented skills." },
        { title: "AI resume suggestions", description: "Get recommendations to improve resume content." },
        { title: "Authentication", description: "Secure accounts with personalized access." },
      ],
      userValue:
        "Helps job seekers identify resume weaknesses, understand job-description alignment, and make informed improvements before applying.",
      techStack: [
        "React.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Google Gemini API",
        "Tailwind CSS",
      ],
      liveUrl: "https://apply-smart-ai-phi.vercel.app/",
      githubUrl: "https://github.com/Harishprajapat/ApplySmart-AI",
      screenshot: {
        src: "/images/projects/applysmart/03-ats-analysis.png",
        alt: "ApplySmart AI ATS analysis screen showing a resume score, missing skills, and personalized recommendations",
        label: "ATS ANALYSIS",
        width: 1537,
        height: 885,
      },
    },
    {
      id: "tradenova",
      number: "02",
      name: "TradeNova",
      tagline: "FULL STACK PAPER TRADING PLATFORM",
      role: "FULL STACK PAPER TRADING PLATFORM",
      description:
        "A full-stack paper trading simulator that lets users explore stock trading workflows, execute simulated transactions, and monitor portfolio performance without using real money.",
      problem:
        "Beginners need an environment to understand trading workflows and portfolio tracking without risking real money.",
      features: [
        { title: "Simulated stock prices", description: "Explore random-walk price movements for virtual stocks." },
        { title: "Buy and sell", description: "Execute simulated stock transactions." },
        { title: "Portfolio tracking", description: "Monitor holdings and available virtual balance." },
        { title: "Average price calculation", description: "Track weighted average purchase prices." },
        { title: "Profit and loss tracking", description: "Understand portfolio gains and losses." },
        { title: "Authentication", description: "Keep account access secure." },
      ],
      userValue:
        "Provides a risk-free environment to learn trading workflows, experiment with buy and sell decisions, and understand portfolio performance.",
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Material UI",
        "Framer Motion",
        "JWT",
        "Passport.js",
      ],
      liveUrl: "https://tradenova-rho.vercel.app/",
      githubUrl: "https://github.com/Harishprajapat/TradeNova",
      screenshot: {
        src: "/images/projects/tradenova/01-trading-dashboard.png",
        alt: "TradeNova paper trading simulator dashboard displaying virtual portfolio equity, watchlist, and simulated stock prices",
        label: "TRADING DASHBOARD",
        width: 1903,
        height: 892,
      },
    },
  ] satisfies ProjectItemData[],
};

export const toolkitContent = {
  eyebrow: "02 / TECHNICAL EXPERTISE",
  heading: "THE ENGINEERING TOOLKIT",
  supportingText:
    "Technologies and tools I use to design, develop, and deploy complete digital products.",
  primaryStackLabel: "MY PRIMARY STACK",
  primaryStack: [
    "React.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
  ],
  categories: [
    {
      id: "frontend",
      number: "01",
      title: "FRONTEND ENGINEERING",
      summary: "Component architecture, type-safe UI, and responsive layouts",
      icon: "layout",
      items: [
        "React.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      id: "backend",
      number: "02",
      title: "BACKEND ENGINEERING",
      summary: "RESTful API design, authentication flows, and server security",
      icon: "server",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Authentication",
        "Middleware Architecture",
        "bcrypt",
      ],
    },
    {
      id: "databases",
      number: "03",
      title: "DATABASES",
      summary: "Schema modeling, persistence, and relational querying",
      icon: "database",
      items: ["MongoDB", "MongoDB Atlas", "SQL"],
    },
    {
      id: "ai-apis",
      number: "04",
      title: "AI & API INTEGRATIONS",
      summary: "LLM workflows, structured outputs, and external services",
      icon: "sparkles",
      items: [
        "Google Gemini API",
        "OpenAI API",
        "Claude API",
        "Prompt Engineering",
        "Third-party API Integration",
      ],
    },
    {
      id: "tools-deployment",
      number: "05",
      title: "TOOLS & DEPLOYMENT",
      summary: "Version control, API verification, and production hosting",
      icon: "terminal",
      items: ["Git", "GitHub", "Postman", "Vercel", "Render", "Railway"],
    },
    {
      id: "enterprise",
      number: "06",
      title: "ENTERPRISE INTEGRATIONS",
      summary: "Cloud integration workflows, reporting, and Oracle SQL",
      icon: "layers",
      items: [
        "Oracle Integration Cloud",
        "BI Publisher",
        "Oracle SQL",
        "Oracle Fusion Integrations",
      ],
    },
  ] satisfies SkillCategory[],
};

export const experienceContent = {
  eyebrow: "03 / PROFESSIONAL JOURNEY",
  heading: "EXPERIENCE & EDUCATION",
  supportingText:
    "Professional experience and academic foundations shaping my engineering journey.",
  experience: {
    id: "holistic-infosystem",
    role: "Software Developer Intern",
    company: "Holistic Infosystem Pvt. Ltd.",
    duration: "September 2026 – November 2026",
    location: "Mumbai, Maharashtra",
    description:
      "Worked with Oracle Integration Cloud, BI Publisher, Oracle Fusion integrations, and SQL while supporting enterprise integration troubleshooting, testing, and migration activities.",
    keyAreas: [
      "Oracle Integration Cloud",
      "Oracle Fusion Integrations",
      "BI Publisher",
      "SQL",
      "Integration troubleshooting",
      "Testing and migration activities",
    ],
  } satisfies ExperienceItem,
  education: {
    degree: "B.E. Computer Engineering",
    institution: "Shivajirao S. Jondhale College of Engineering & Technology",
    duration: "2022 – 2026",
    location: "Mumbai, Maharashtra, India",
  } satisfies EducationItem,
};

export const aboutContent = {
  eyebrow: "04 / ABOUT",
  headlineLine1: "ENGINEERING WITH PURPOSE.",
  headlineLine2: "BUILDING WITH INTENT.",
  intro:
    "I'm a Computer Engineering graduate and Full Stack Developer focused on building complete, production-ready web applications—combining clean React and TypeScript interfaces with structured backend APIs, database architecture, and practical AI integrations.",
  philosophy:
    "I believe good software starts with understanding the problem, making thoughtful technical decisions, and building solutions that work reliably.",
  details: [
    { label: "EDUCATION", value: "B.E. Computer Engineering" },
    { label: "LOCATION", value: "Mumbai, India" },
    { label: "MOBILITY", value: "Open to Relocation" },
    { label: "ENGINEERING FOCUS", value: "Full Stack & AI Product Development" },
  ],
};

export const engineeringFocusContent = {
  eyebrow: "05 / ENGINEERING FOCUS",
  heading: "ENGINEERING FOCUS",
  supportingText:
    "Core technical domains where I concentrate my system design, backend engineering, and product development efforts.",
  items: [
    {
      number: "01",
      category: "AI & INTELLIGENT APPLICATIONS",
      description:
        "Building AI-powered application workflows that connect language models with practical product functionality.",
      focusAreas: [
        "LLM API Integration",
        "Structured AI Responses",
        "Document Processing",
        "AI-Powered Application Workflows",
      ],
      techLabels: ["Google Gemini", "OpenAI", "Claude API", "JSON Schemas"],
    },
    {
      number: "02",
      category: "BACKEND & SYSTEM ENGINEERING",
      description:
        "Developing reliable backend systems with structured APIs, authentication, and maintainable application architecture.",
      focusAreas: [
        "REST API Architecture",
        "Authentication and Authorization",
        "Error Handling",
        "Backend Reliability",
      ],
      techLabels: ["Node.js", "Express.js", "JWT", "REST APIs"],
    },
    {
      number: "03",
      category: "DATA & ENTERPRISE INTEGRATIONS",
      description:
        "Working with structured data, database systems, and enterprise integration platforms to support reliable application workflows.",
      focusAreas: [
        "MongoDB and SQL",
        "Database Design",
        "Oracle Integration Cloud",
        "Enterprise System Integrations",
      ],
      techLabels: ["MongoDB", "SQL", "Oracle OIC", "Oracle Fusion"],
    },
  ] satisfies EngineeringFocusItem[],
};

export const contactContent = {
  eyebrow: "06 / GET IN TOUCH",
  headlineLine1: "LET'S BUILD",
  headlineLine2: "SOMETHING MEANINGFUL.",
  supportingText: [
    "Have an opportunity, a project idea, or an interesting engineering challenge?",
    "I'd love to hear about it. Let's connect.",
  ],
  email: siteConfig.email,
  professionalDetails: [
    { label: "NAME", value: "Harish Prajapat" },
    { label: "ROLE", value: "Full Stack Developer/ Software Developer" },
    { label: "LOCATION", value: "Mumbai, India" },
    { label: "RELOCATION", value: "Open to Relocation" },
  ],
};
