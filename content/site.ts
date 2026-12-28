// Everything on the site is edited here. The components only do layout.

export const site = {
  name: "Samridh S Shetty",
  url: "https://samxshetty.com",
  // Set NEXT_PUBLIC_CONTACT_EMAIL (see README). Without it, the email form is hidden.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  linkedin: "https://www.linkedin.com/in/samridhxshetty",
  github: "https://github.com/samxshetty",
  title: "Samridh S Shetty | Student Developer",
  description:
    "Second-year Information Science & Engineering student at NMAMIT, Nitte. I build MERN apps, work on AI/ML and practise DSA. Open to internships.",
};

// The loading screen shows a different one on every refresh. Short ones fit best.
export const quotes: { text: string; by?: string }[] = [
  { text: "Learn by building, not just by reading." },
  { text: "Talk is cheap. Show me the code.", by: "Linus Torvalds" },
  { text: "What I cannot create, I do not understand.", by: "Richard Feynman" },
  { text: "The best way to predict the future is to invent it.", by: "Alan Kay" },
  { text: "Make it work, make it right, make it fast.", by: "Kent Beck" },
  { text: "Simplicity is prerequisite for reliability.", by: "Edsger W. Dijkstra" },
];

// Logos beside the name. Each icon is a file in public/icons.
export const techLogos = [
  { name: "Python", icon: "python" },
  { name: "JavaScript", icon: "javascript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS", icon: "css" },
  { name: "Git", icon: "git" },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "journey", label: "Journey" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export type Project = {
  title: string;
  description: string;
  details: string[]; // extra points, shown on the projects page
  stack: string[];
  image?: string; // 1440 x 900
  imageAlt?: string; // describes the image; without it, "<title> home screen"
  badge?: string;
  onHome?: boolean; // also show on the home page
  post?: string; // LinkedIn post, opened by the image when there is no live site
  links: { label: string; href: string }[];
};

// Where a project's image goes: the live site, else the LinkedIn post, else the first link.
export function projectUrl({ links, post }: Project) {
  const site = links.find((l) => l.label === "Visit site");
  if (site) return site;
  return post ? { label: "LinkedIn post", href: post } : links[0];
}

// In the order they appear on the projects page.
export const projects: Project[] = [
  {
    title: "Tumkur University Alumni Portal",
    onHome: true,
    description:
      "Connects Tumkur University with its alumni. Alumni register through a multi-step form and say how they'd like to contribute.",
    details: [
      "No account needed, with optional resume upload",
      "Admin dashboard for approvals and analytics",
      "Runs on the university's own server",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Apache"],
    image: "/images/projects/tumkur.webp",
    post: "https://www.linkedin.com/feed/update/urn:li:activity:7486792027741847554/",
    links: [],
  },
  {
    title: "VISTA Official Website",
    onHome: true,
    description:
      "The home of VISTA, the student association of NMAMIT's ISE department, with its events, gallery and team.",
    details: [
      "Student accounts with sign-in and profiles",
      "Event registration",
      "Admin area for the VISTA team",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    image: "/images/projects/vista.webp",
    links: [
      { label: "Visit site", href: "https://samxshetty.github.io/vista-website/" },
      { label: "Code", href: "https://github.com/samxshetty/vista-website" },
    ],
  },
  {
    title: "AI Powered Placement Portal",
    onHome: true,
    badge: "Winner, HackXpo S04",
    description:
      "Helps students prepare for placements with real data and AI-driven insights.",
    details: [
      "AI profile analysis and personalised preparation roadmaps",
      "Alumni Connect, and a dashboard of placement trends",
      "Admin portal for the placement department",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Firebase", "Supabase", "Gemini API", "Google Cloud"],
    image: "/images/projects/placement-portal.webp",
    post: "https://www.linkedin.com/feed/update/urn:li:activity:7400126333806313472/",
    links: [],
  },
  {
    title: "Parallel",
    badge: "Winner, HackXpo S05",
    description:
      "A VS Code extension for coding together in real time without giving away your secrets.",
    details: [
      "Live code and cursors, controlled by the host",
      "API keys, tokens and passwords are masked on the server",
      "Shared terminal and session replay",
    ],
    stack: ["TypeScript", "Node.js", "WebSockets", "VS Code Extension API"],
    image: "/images/projects/parallel.webp",
    imageAlt: "The team presenting Parallel at HackXpo S05",
    post: "https://www.linkedin.com/feed/update/urn:li:activity:7525242458910425088/",
    links: [{ label: "Code", href: "https://github.com/samxshetty/hackloop-parallel" }],
  },
  {
    title: "Vista Premier League",
    description:
      "The official scoring platform for VISTA's sports tournament, with live matches, fixtures and a leaderboard.",
    details: [
      "Scores update in every open browser in real time",
      "Admin area for teams, players, fixtures and brackets",
      "A page for each sport and match",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/images/projects/vpl.webp",
    links: [
      { label: "Visit site", href: "https://vpl-vista.vercel.app" },
      { label: "Code", href: "https://github.com/samxshetty/vpl" },
    ],
  },
  {
    title: "The Verdict",
    description:
      "The registration website for The Verdict, VISTA's two-day, three-event competition held at NMAMIT in October 2026.",
    details: [
      "Google sign-in, limited to NMAMIT accounts",
      "Event registration, team joining and payment steps",
      "Admin area for events, registrations and payments",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/images/projects/verdict.webp",
    links: [
      { label: "Visit site", href: "https://verdict-vista.vercel.app" },
      { label: "Code", href: "https://github.com/samxshetty/verdict" },
    ],
  },
  {
    title: "Docure",
    description:
      "Checks whether a document is authentic by detecting forged signatures and AI-generated text.",
    details: [
      "Compares two signatures using ORB feature matching",
      "Classifies text as human or AI-written with a Random Forest model",
    ],
    stack: ["Python", "Flask", "OpenCV", "scikit-learn", "spaCy"],
    links: [{ label: "Code", href: "https://github.com/samxshetty/Docure" }],
  },
];

export const experience = [
  {
    role: "Technical Co-Head",
    org: "VISTA, Dept. of ISE, NMAMIT",
    dates: "Aug 2026 – Present",
    points: [
      "Developed VISTA's websites and registration portals.",
      "Conducted peer-to-peer sessions.",
    ],
  },
  {
    role: "Event Coordinator",
    org: "Finite Loop Club, NMAMIT",
    dates: "Jul 2026 – Present",
    points: [
      "Planned and organised multiple events and workshops.",
      "Joined as a member in September 2025, then moved up to the core team.",
    ],
  },
  {
    role: "Crew Member",
    org: "Hackfest S03, NMAMIT",
    dates: "Apr 2026",
    points: [
      "Part of the organising crew for a 36-hour national-level hackathon, handling venue setup and on-field logistics.",
    ],
  },
  {
    role: "Student Intern",
    org: "AIC Nitte Incubation Centre",
    dates: "Sep 2025 – Jan 2026",
    points: [
      "Trained in Python, Figma, Miro, Arduino, Tinkercad and Google Colab, and explored basic ML workflows.",
      "Created educational content and ran sessions with school students.",
    ],
  },
];

// Not shown on the page: search engines read this.
export const skills = [
  "Python", "JavaScript", "React", "Node.js", "SQL", "HTML & CSS", "Git & GitHub", "Machine Learning",
];


export const journey = [
  {
    date: "2026",
    title: "Won HackXpo S05",
    text: "My second HackXpo win in two years, this time in the second-year category, with Parallel.",
  },
  {
    date: "2025 – 2026",
    title: "Won HackXpo S04",
    text: "My first hackathon win in college, in the first-year category, with the AI Powered Placement Portal.",
  },
  {
    date: "2025 – 2029",
    title: "B.Tech, Information Science & Engineering",
    text: "NMAM Institute of Technology, Nitte, Udupi.",
  },
  {
    date: "2012 – 2025",
    title: "Little Rock Indian School, Brahmavar",
    text: "CBSE, Class 1 to 12. I started learning about tech in class 7, and learned advanced Python in class 12, which helped me build ML projects early on. Grateful to my teachers Mrs Sona Maria Fernandes and Mr Shaji Devarajan, who always pushed me towards technology.",
  },
];

// The ones marked onHome show on the home page; the certifications page shows them all.
export const certifications: { date: string; title: string; by: string; onHome?: boolean }[] = [
  { date: "Jan 2026", title: "DevOps Essentials: From Code to Production", by: "Finite Loop Club, NMAMIT", onHome: true },
  { date: "Dec 2025", title: "Intro to Machine Learning", by: "Kaggle", onHome: true },
  { date: "Dec 2025", title: "Machine Learning", by: "Craw Security" },
  { date: "Nov 2025", title: "MATLAB Onramp", by: "MathWorks", onHome: true },
  { date: "Sep 2025", title: "AI, Applied AI and Azure Learning Challenges", by: "Microsoft, AINNOVATION 2025" },
  { date: "Aug 2025", title: "AWS Solutions Architecture Job Simulation", by: "Forage" },
  { date: "Jul 2025", title: "Deloitte Australia Technology Job Simulation", by: "Forage" },
  { date: "Oct 2023", title: "Winner, TCS Rural IT Quiz, Mysore Zone", by: "Tata Consultancy Services" },
];
