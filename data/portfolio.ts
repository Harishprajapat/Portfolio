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
  techStack: string[];
  highlights: string[];
  liveUrl: string;
  githubUrl: string;
  screenshots: ProjectScreenshot[];
}

export type TechCategoryIcon =
  | "layout"
  | "server"
  | "database"
  | "sparkles"
  | "terminal"
  | "layers";

export interface SkillItem {
  name: string;
  category: string;
}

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
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
}

export interface ExploringItem {
  number: string;
  title: string;
  detail: string;
  focusTag: string;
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
  resumeUrl: "/Harish-Prajapat-Resume.pdf",
  resumeFileName: "Harish-Prajapat-Resume.pdf",
  profileImage: {
    src: "/images/harish-profile.jpg",
    alt: "Harish Prajapat — Full Stack Developer in Mumbai, India",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  socials: {
    github: "https://github.com/Harishprajapat",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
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
  nameLabel: "HARISH PRAJAPAT",
  designationLabel: "FULL STACK DEVELOPER · INDIA",
  headlineLine1: "FULL-STACK PRODUCTS.",
  headlineLine2Prefix: "BUILT ",
  headlineLine2Highlight: "END TO END.",
  supportingCopy:
    "I'm Harish, a full-stack developer building responsive web applications, backend APIs and AI-powered products. I enjoy working across the stack, from frontend architecture and database design to deployment.",
  primaryCta: {
    label: "EXPLORE MY WORK",
    href: "#work",
  },
  secondaryCta: {
    label: "DOWNLOAD RESUME",
    href: siteConfig.resumeUrl,
  },
  availabilityLine1: "AVAILABLE FOR OPPORTUNITIES",
  availabilityLine2: "MUMBAI, INDIA · OPEN TO RELOCATION",
};

export const projectsContent = {
  eyebrow: "01 / SELECTED WORK",
  heading: "SELECTED WORK",
  supportingText: "Products I've engineered, developed, and brought to life.",
  items: [
    {
      id: "applysmart-ai",
      number: "01",
      name: "ApplySmart AI",
      tagline: "AI-Powered Resume Analyzer & Career Toolkit",
      role: "FULL STACK & AI INTEGRATION",
      description:
        "An AI-powered career toolkit that analyzes resumes against job descriptions and generates ATS scores, skill-gap reports, and AI-assisted resume improvements.",
      techStack: [
        "React.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Google Gemini API",
        "Tailwind CSS",
      ],
      highlights: [
        "Built a responsive React and TypeScript frontend.",
        "Developed backend REST APIs.",
        "Integrated Google Gemini API.",
        "Implemented PDF resume-processing workflows.",
        "Developed structured AI analysis functionality.",
        "Implemented JWT authentication and protected routes.",
        "Designed MongoDB schemas and database operations.",
        "Deployed the application.",
      ],
      liveUrl: "https://apply-smart-ai-phi.vercel.app/",
      githubUrl: "https://github.com/Harishprajapat/ApplySmart-AI",
      screenshots: [
        {
          src: "/images/projects/applysmart/other-features.png",
          alt: "ApplySmart AI workspace dashboard showing applications, average ATS signal, and action tools",
          label: "AI WORKSPACE",
          width: 1902,
          height: 902,
        },
        {
          src: "/images/projects/applysmart/03-ats-analysis.png",
          alt: "ApplySmart AI ATS readout showing score, missing skills, and recruiter signal breakdown",
          label: "ATS ANALYSIS",
          width: 1537,
          height: 885,
        },
        {
          src: "/images/projects/applysmart/02-resume-upload.png",
          alt: "ApplySmart AI resume PDF upload and target job description input interface",
          label: "RESUME & JD INPUT",
          width: 1916,
          height: 911,
        },
        {
          src: "/images/projects/applysmart/01-dashboard.png",
          alt: "ApplySmart AI product landing page",
          label: "OVERVIEW",
          width: 1897,
          height: 905,
        },
      ],
    },
    {
      id: "tradenova",
      number: "02",
      name: "TradeNova",
      tagline: "Full-Stack Paper Trading Simulator",
      role: "FULL STACK APPLICATION",
      description:
        "A full-stack paper trading simulator featuring simulated market prices, buy/sell functionality, authentication, and portfolio tracking.",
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
      highlights: [
        "Created a custom stock price simulation engine using a random-walk algorithm.",
        "Simulated price updates for 20+ virtual stocks.",
        "Implemented buy/sell trading functionality.",
        "Implemented balance validation.",
        "Implemented weighted average price calculations.",
        "Built portfolio holdings and P&L tracking.",
        "Developed secure authentication.",
        "Designed backend REST APIs.",
      ],
      liveUrl: "https://tradenova-rho.vercel.app/",
      githubUrl: "https://github.com/Harishprajapat/TradeNova",
      screenshots: [
        {
          src: "/images/projects/tradenova/01-trading-dashboard.png",
          alt: "TradeNova paper trading dashboard displaying virtual cash balance, equity curve, and watchlist",
          label: "TRADING DASHBOARD",
          width: 1903,
          height: 892,
        },
        {
          src: "/images/projects/tradenova/03-buy-sell.png",
          alt: "TradeNova orders screen listing executed simulated buy and sell transactions",
          label: "ORDERS & EXECUTION",
          width: 1876,
          height: 878,
        },
      ],
    },
  ] satisfies ProjectItemData[],
};

export const toolkitContent = {
  eyebrow: "02 / TECHNICAL EXPERTISE",
  heading: "THE ENGINEERING TOOLKIT",
  supportingText:
    "Technologies and tools I use to build complete digital products.",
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
  eyebrow: "03 / BACKGROUND",
  heading: "PROFESSIONAL EXPERIENCE",
  supportingText:
    "Industry internship experience paired with a Computer Engineering foundation.",
  experience: {
    id: "holistic-infosystem",
    role: "Software Developer Intern",
    company: "Holistic Infosystem Pvt. Ltd.",
    duration: "September 2026 – November 2026",
    location: "Mumbai, Maharashtra",
    responsibilities: [
      "Worked with Oracle Integration Cloud (OIC) and BI Publisher.",
      "Assisted in troubleshooting enterprise integration failures.",
      "Worked with Oracle Fusion integrations and SQL queries.",
      "Supported integration testing and migration activities.",
      "Assisted in technical issue investigation.",
    ],
  } satisfies ExperienceItem,
  education: {
    degree: "B.E. Computer Engineering",
    institution: "Shivajirao S. Jondhle College of Engineering & Technology",
    duration: "2022–2026",
    location: "Mumbai, Maharashtra",
  } satisfies EducationItem,
};

export const aboutContent = {
  eyebrow: "04 / ABOUT",
  headlineLine1: "CURIOUS BY NATURE.",
  headlineLine2: "A BUILDER BY HABIT.",
  paragraphs: [
    "My foundation in Computer Engineering trained me to break complex systems down to first principles—how requests travel, how schemas hold up under real data, and where edge cases hide.",
    "Building full-stack products taught me to care equally about both sides of the wire: clean React and TypeScript interfaces on the surface, paired with deliberate Express APIs, authentication boundaries, and MongoDB or SQL models underneath.",
    "Whether I am integrating Google Gemini into structured document analysis or simulating market state in a paper trading engine, I learn fastest by shipping complete software, debugging failures directly, and refining the architecture until it feels effortless to use.",
  ],
  details: [
    { label: "DEGREE", value: "B.E. Computer Engineering (2022–2026)" },
    { label: "BASE", value: "Mumbai, Maharashtra, India" },
    { label: "RELOCATION", value: "Open to Relocation" },
    { label: "FOCUS", value: "Full Stack & AI Product Engineering" },
  ],
};

export const exploringContent = {
  eyebrow: "05 / CURRENTLY EXPLORING",
  heading: "CURRENTLY EXPLORING",
  supportingText:
    "Ongoing engineering topics and product-building areas I spend time studying and prototyping.",
  items: [
    {
      number: "01",
      title: "STRUCTURED AI WORKFLOWS",
      focusTag: "GEMINI / OPENAI / CLAUDE",
      detail:
        "Designing reliable prompt pipelines, schema-constrained LLM outputs, and document-parsing flows that integrate cleanly into production web apps.",
    },
    {
      number: "02",
      title: "BACKEND ARCHITECTURE & API RELIABILITY",
      focusTag: "NODE.JS / REST / AUTH",
      detail:
        "Refining modular Express middleware, input validation, JWT/session security patterns, and predictable error contracts.",
    },
    {
      number: "03",
      title: "DATABASE DESIGN & DEPLOYMENT FLOWS",
      focusTag: "MONGODB / SQL / CLOUD",
      detail:
        "Practicing clean data modeling across MongoDB and SQL alongside practical cloud deployment workflows on Vercel, Render, and Railway.",
    },
  ] satisfies ExploringItem[],
};

export const contactContent = {
  eyebrow: "06 / CONTACT",
  headlineLine1: "LET'S BUILD",
  headlineLine2: "SOMETHING USEFUL.",
  supportingText:
    "Have an opportunity, a project idea, or an interesting engineering problem? Let's connect.",
  email: siteConfig.email,
};
