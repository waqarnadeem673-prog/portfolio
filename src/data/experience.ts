export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    period: "2023 – Present",
    role: "Lead Full Stack & Systems Architect",
    company: "Autonomous Scale / High-Growth Ventures",
    location: "Global / Remote",
    type: "Full-Time & Advisory",
    summary:
      "Leading technical architecture, full-stack product engineering, and scalable distributed backend systems for AI-native platforms and mission-critical SaaS applications.",
    highlights: [
      "Architected sub-50ms distributed agent workflow engine sustaining 10k+ concurrent active sessions.",
      "Spearheaded adoption of Next.js App Router, TypeScript strict mode, and unified component architecture across teams.",
      "Optimized cloud infrastructure and caching layers, cutting cloud compute costs by 38% while improving p99 latency.",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "Python", "Kafka", "PostgreSQL", "AWS", "Docker", "R3F"],
  },
  {
    id: "exp-2",
    period: "2020 – 2023",
    role: "Senior Full Stack Software Engineer",
    company: "Enterprise Cloud & FinTech Platforms",
    location: "Remote / Hybrid",
    type: "Full-Time",
    summary:
      "Engineered high-throughput financial settlement ledgers, real-time analytics streaming pipelines, and enterprise-grade design systems.",
    highlights: [
      "Designed and delivered double-entry event-sourced ledger processing 25,000+ transactions per second with zero drift.",
      "Engineered real-time telemetry analytics platform with ClickHouse and WebGL visualization handling 1.2M events/sec.",
      "Authored enterprise UI component library adopted by 6 core production products, achieving 100% WCAG AAA accessibility.",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Go", "ClickHouse", "PostgreSQL", "Redis", "Tailwind CSS"],
  },
  {
    id: "exp-3",
    period: "2017 – 2020",
    role: "Full Stack Software Engineer",
    company: "Digital Product Labs & SaaS Ventures",
    location: "Hybrid",
    type: "Full-Time",
    summary:
      "Developed end-to-end full-stack web applications, microservices, RESTful/GraphQL APIs, and dynamic interactive client interfaces.",
    highlights: [
      "Modernized legacy monolithic applications into decoupled microservices and fast single-page applications.",
      "Integrated secure payment gateways, subscription billing systems, and automated email/notification queues.",
      "Mentored junior and mid-level software engineers on modern JavaScript, clean code principles, and test-driven development.",
    ],
    technologies: ["React", "Node.js", "Express", "TypeScript", "MongoDB", "PostgreSQL", "Docker", "AWS"],
  },
  {
    id: "exp-4",
    period: "2014 – 2017",
    role: "Frontend & Web Software Engineer",
    company: "Creative Engineering & Interactive Agencies",
    location: "On-site / Hybrid",
    type: "Full-Time",
    summary:
      "Built responsive web applications, animated interactive experiences, and robust frontend architectures for international clients.",
    highlights: [
      "Implemented pixel-perfect responsive layouts and complex SVG/canvas animations for award-winning digital campaigns.",
      "Built performant REST API backends and database schemas for content-rich digital products.",
      "Established foundational mastery of modern JavaScript, DOM performance profiling, and cross-browser optimization.",
    ],
    technologies: ["JavaScript (ES6+)", "React", "Node.js", "HTML5 Canvas", "CSS3 / Sass", "REST APIs", "Git"],
  },
];
