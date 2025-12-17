import { Project, Skill, SocialLink } from './types';

// ==================================================
// PERSONAL DETAILS (FILLED TEMPLATE)
// ==================================================

export const PERSONAL_DETAILS = {
  name: "Alex Sterling",
  role: "Senior Full Stack Engineer",
  tagline: "Building scalable digital experiences with precision and passion.",
  about: "I am a product-focused Senior Engineer with over 6 years of experience building high-performance web applications. I specialize in the React ecosystem and modern backend architectures. My passion lies in solving complex problems through clean, maintainable code and intuitive UX design. I bridge the gap between technical complexity and user delight.",
  email: "alex.sterling@example.com",
  location: "San Francisco, CA",
  resumeLink: "#" // Placeholder
};

export const SKILLS: Skill[] = [
  {
    category: "Frontend",
    items: ["React 18+", "TypeScript", "Tailwind CSS", "Next.js", "Three.js"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "PostgreSQL", "GraphQL", "Redis"]
  },
  {
    category: "DevOps & Tools",
    items: ["AWS", "Docker", "CI/CD Pipelines", "Git", "Figma"]
  },
  {
    category: "AI & Emerging",
    items: ["Google Gemini API", "LangChain", "WebSockets", "RAG Architecture"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Nexus Dashboard",
    problem: "Clients needed a unified view of their disparate marketing data sources which were siloed and difficult to analyze.",
    tech: ["React", "D3.js", "Node.js", "AWS Lambda"],
    outcome: "Reduced reporting time by 85% and processed over 1TB of data daily with sub-second query latency.",
    image: "https://picsum.photos/600/400?random=1",
    githubLink: "#",
    liveLink: "#"
  },
  {
    id: "2",
    title: "Echo Real-time Chat",
    problem: "The existing customer support tool lacked real-time collaboration features, causing delays in ticket resolution.",
    tech: ["Socket.io", "Redis", "Express", "React"],
    outcome: "Improved support ticket resolution speed by 40% and enabled concurrent agent collaboration.",
    image: "https://picsum.photos/600/400?random=2",
    githubLink: "#",
    liveLink: "#"
  },
  {
    id: "3",
    title: "Gemini Content Architect",
    problem: "Content creators struggled to generate SEO-optimized article outlines efficiently.",
    tech: ["Gemini API", "Next.js", "Tailwind"],
    outcome: "Automated the outlining process, increasing content production velocity by 3x for beta users.",
    image: "https://picsum.photos/600/400?random=3",
    githubLink: "#",
    liveLink: "#"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com", icon: "fab fa-github" },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: "fab fa-linkedin" },
  { platform: "Twitter", url: "https://twitter.com", icon: "fab fa-twitter" },
];

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "AI Assistant", href: "#ai-chat" },
  { name: "Contact", href: "#contact" },
];