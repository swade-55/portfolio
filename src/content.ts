// Everything on the site comes from this file. Keep it factual: every line here
// should be something Samuel can back up in an interview.

export const person = {
  name: "Samuel Wade",
  title: "Software Engineer",
  location: "Dallas–Fort Worth, TX",
  availability: "Open to remote and DFW roles",
  summary:
    "Software engineer with four years building React and TypeScript products on Python and .NET services, most recently on a high-traffic advertising platform serving enterprise clients. Seven years in technology roles overall, an M.S. in Computer Science, and a habit of taking features all the way through code review, QA and release.",
  photo: { src: "headshot.webp", alt: "Samuel Wade" },
  links: {
    github: "https://github.com/swade-55",
    linkedin: "https://www.linkedin.com/in/samuel-wade-b45473a1/",
  },
};

export type Role = {
  company: string;
  title: string;
  dates: string;
  location: string;
  blurb: string;
  bullets: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    company: "Koddi",
    title: "Software Engineer",
    dates: "Jan 2023 – Present",
    location: "Fort Worth, TX",
    blurb:
      "Demand-side advertising platform running hotel campaigns across paid search, Meta, TikTok and Expedia for enterprise clients.",
    bullets: [
      "Build React 18 and TypeScript features on REST APIs for bidding and campaign workflows, with TanStack Query for data fetching and mutations.",
      "Built the Meta and TikTok ancillary-campaign features end to end: route scaffolding, a typed API layer with query and mutation hooks, budget rules and reporting.",
      "Shipped Bid History for granular campaign performance analysis, Paid Search ad-copy components with stricter validation, and Expedia Accelerator reporting views.",
      "Led a date-picker redesign that unified UX across bidding workflows and raised TypeScript coverage to 95%.",
      "Resolved 300+ tracked issues across frontend and backend in fifteen months, including 50+ QA defects, while reviewing peers' pull requests in an Agile workflow.",
      "Hardened the SSO login flows after a security audit, added Knip to flag unused code and dependencies, and am building a rules-based AI code-review model selector.",
    ],
    tech: ["React 18", "TypeScript", "TanStack Query", "REST APIs", "Knip", "Linear"],
  },
  {
    company: "Nokia",
    title: "Software Engineer",
    dates: "Aug 2024 – Dec 2024",
    location: "Dallas, TX",
    blurb: "Inventory management for networking tools and LTE network configuration tooling.",
    bullets: [
      "Developed a full-stack inventory management web app with a React frontend and a Python Flask backend.",
      "Deployed it through GitLab CI/CD behind Nginx and Gunicorn for secure API access.",
      "Automated IP address insertion into XML templates and added validation and error handling to LTE configuration scripts.",
    ],
    tech: ["React", "Python", "Flask", "GitLab CI/CD", "Nginx", "Gunicorn"],
  },
  {
    company: "Texas A&M University, College of Veterinary Medicine",
    title: "Full Stack Developer",
    dates: "Jul 2023 – Dec 2024",
    location: "College Station, TX",
    blurb: "Web applications for the college's management and data-processing needs.",
    bullets: [
      "Built ASP.NET MVC applications with responsive KnockoutJS and Foundation front ends.",
      "Designed a dynamic grid system with multiple filters and sort criteria that adjusts in real time for managing and visualizing sprint data.",
    ],
    tech: ["ASP.NET MVC", "C#", "KnockoutJS", "Foundation"],
  },
  {
    company: "C&S Wholesale Grocers",
    title: "Project Manager, Workforce Management System",
    dates: "Apr 2019 – Jul 2023",
    location: "College Station, TX",
    blurb: "Workforce management system with a React frontend and a Flask backend.",
    bullets: [
      "Led end-to-end development of the system, from requirements through release.",
      "Built responsive React and Redux interfaces and RESTful Flask endpoints backed by SQLAlchemy.",
      "Implemented schedule generation and resource allocation with PuLP and SciPy optimization.",
    ],
    tech: ["React", "Redux", "Flask", "SQLAlchemy", "PuLP", "SciPy"],
  },
];

export type Project = {
  name: string;
  dates: string;
  summary: string;
  details: string[];
  tech: string[];
  url?: string;
  private?: boolean;
  /** Screenshots in public/projects/, e.g. "projects/reactinterviewapp-1.png" (served from the site root). */
  images?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    name: "SoloFinance",
    dates: "2024 – 2026",
    summary: "Production personal-finance platform with bank sync and payments.",
    details: [
      "React frontend and Flask API with Stripe and Plaid integration and real-time data processing.",
      "GitHub Actions CI/CD that deploys the API through AWS SSM with Docker Compose, rolls back on failure, runs idempotent migrations and checks production uptime.",
      "Plaid sync tracking and an iOS build on TestFlight.",
    ],
    tech: ["React", "Flask", "Stripe", "Plaid", "GitHub Actions", "AWS SSM", "Docker Compose"],
    private: true,
  },
  {
    name: "ReactInterviewApp",
    dates: "2026",
    summary: "React Native interview-prep app with on-device code execution.",
    details: [
      "CodeMirror editor in a WebView, spaced-repetition practice sessions, a daily shared puzzle and local notifications.",
      "Screen-reader and reduce-motion support throughout.",
      "TestFlight distribution with a Maestro end-to-end pipeline, GitHub Actions PR checks, and a full migration of the codebase to TypeScript.",
    ],
    tech: ["React Native", "TypeScript", "CodeMirror", "Maestro", "TestFlight", "GitHub Actions"],
    private: true,
    images: [
      { src: "projects/reactinterviewapp-home.webp", alt: "Home screen with today's practice, streak and time goal" },
      { src: "projects/reactinterviewapp-blind75.webp", alt: "Blind 75 question list grouped by topic with solved markers" },
      { src: "projects/reactinterviewapp-editor.webp", alt: "In-app code editor with a two-pointer solution" },
      { src: "projects/reactinterviewapp-result.webp", alt: "Run result showing all four test cases accepted" },
    ],
  },
  {
    name: "falsehats",
    dates: "2026",
    summary: "Headwear e-commerce storefront.",
    details: ["React and TypeScript with Tailwind, built on Vite."],
    tech: ["React", "TypeScript", "Tailwind", "Vite"],
    url: "https://github.com/swade-55/falsehats",
  },
  {
    name: "OpenClaw",
    dates: "",
    summary: "Multi-agent AI orchestration framework.",
    details: ["TypeScript and Node.js framework built around a multi-agent pipeline architecture."],
    tech: ["TypeScript", "Node.js"],
    private: true,
  },
  {
    name: "Algorithmic Trading Bot",
    dates: "",
    summary: "Automated trading system on the Alpaca API.",
    details: ["Node.js service deployed on DigitalOcean."],
    tech: ["Node.js", "Alpaca API", "DigitalOcean"],
    private: true,
  },
  {
    name: "Roster Management",
    dates: "2023",
    summary: "Roster of associates for a wholesale grocery distributor.",
    details: ["Full-stack React and Flask application."],
    tech: ["React", "Flask"],
    url: "https://github.com/swade-55/roster_management",
  },
  {
    name: "Contact Management",
    dates: "2023",
    summary: "Contact list manager.",
    details: ["Full-stack React and Flask application."],
    tech: ["React", "Flask"],
    url: "https://github.com/swade-55/contact_todo",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C#", "SQL", "Java", "HTML", "CSS"] },
  {
    group: "Frontend",
    items: ["React", "React Native", "Next.js", "TanStack Query", "Redux", "Tailwind", "Vite", "KnockoutJS"],
  },
  {
    group: "Backend",
    items: ["Flask", "Node.js", "Express", "ASP.NET MVC", "Entity Framework", "SQLAlchemy", "REST", "GraphQL", "PostgreSQL", "Oracle SQL"],
  },
  {
    group: "Delivery",
    items: ["GitHub Actions", "GitLab CI/CD", "Docker", "Docker Compose", "AWS", "AWS SSM", "Nginx", "TestFlight", "Maestro", "Knip"],
  },
  {
    group: "Practices",
    items: ["Agile Scrum", "Code review", "QA defect triage", "End-to-end testing", "CI/CD", "Full SDLC"],
  },
];

export const education = [
  { school: "Texas A&M University", degree: "M.S. Computer Science, GPA 4.0", dates: "2023 – 2026" },
  { school: "Flatiron School", degree: "Software Engineering Bootcamp", dates: "2024" },
  { school: "Texas A&M University", degree: "B.S. Engineering Technology & Industrial Distribution", dates: "2018" },
];

export const certifications = [{ name: "Google Cloud Certified Professional Cloud Architect", dates: "2022" }];
