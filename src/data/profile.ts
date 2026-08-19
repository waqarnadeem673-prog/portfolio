export interface Metric {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  experienceYears: number;
  location: string;
  statusBadge: string;
  eyebrow: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroHeadingLine3: string;
  heroSubheading: string;
  statement: string;
  statementWords: string[];
  metrics: Metric[];
  aboutNarrative: {
    intro: string;
    body1: string;
    body2: string;
    focusAreas: { title: string; desc: string; icon: string }[];
  };
}

export const profileData: ProfileData = {
  name: "Suleman Rafique",
  initials: "SR",
  role: "Senior Full Stack Software Engineer",
  experienceYears: 10,
  location: "Available Worldwide / Remote",
  statusBadge: "AVAILABLE FOR SELECTED VENTURES & ADVISORY",
  eyebrow: "SENIOR FULL STACK SOFTWARE ENGINEER — 10+ YEARS EXPERIENCE",
  heroHeadingLine1: "ENGINEERING DIGITAL SYSTEMS",
  heroHeadingLine2: "FOR THE NEXT",
  heroHeadingLine3: "GENERATION.",
  heroSubheading:
    "10+ years architecting scalable cloud platforms, resilient distributed backends, intelligent AI systems, and pixel-precise, ultra-responsive digital interfaces.",
  statement:
    "I engineer digital products where complex distributed technology becomes simple, lightning fast, and effortless to use.",
  statementWords: [
    "I",
    "engineer",
    "digital",
    "products",
    "where",
    "complex",
    "distributed",
    "technology",
    "becomes",
    "simple,",
    "lightning",
    "fast,",
    "and",
    "effortless",
    "to",
    "use.",
  ],
  metrics: [
    {
      value: 10,
      suffix: "+",
      label: "Years of Depth",
      sublabel: "Full stack engineering & architecture",
    },
    {
      value: 40,
      suffix: "+",
      label: "Production Systems",
      sublabel: "Scalable platforms & digital products",
    },
    {
      value: 99.99,
      suffix: "%",
      label: "Target Reliability",
      sublabel: "Fault-tolerant distributed backends",
    },
    {
      value: 50,
      suffix: "M+",
      label: "API Operations",
      sublabel: "Handled across high-throughput services",
    },
  ],
  aboutNarrative: {
    intro:
      "Suleman Rafique is a Senior Full Stack Software Engineer with over a decade of hands-on experience designing, architecting, and delivering production software at scale.",
    body1:
      "Operating at the intersection of modern frontend craft, high-concurrency backend engineering, and cloud infrastructure, Suleman bridges the gap between ambitious product vision and rigorous technical execution.",
    body2:
      "His engineering philosophy centers on clean architectural boundaries, zero-compromise performance, maintainable codebases, and elevating user experience into an intuitive, responsive art form.",
    focusAreas: [
      {
        title: "Modern Frontend Systems",
        desc: "Next.js, React, TypeScript, state orchestration, WebGL shaders, and high-performance micro-interactions.",
        icon: "Layout",
      },
      {
        title: "Distributed Backend & APIs",
        desc: "Node.js, Go/Python microservices, GraphQL, gRPC, event-driven streaming with Kafka & Redis.",
        icon: "Server",
      },
      {
        title: "Cloud & Reliability Engineering",
        desc: "AWS, Kubernetes, Docker, serverless orchestration, CI/CD automation, and multi-region resilience.",
        icon: "Cloud",
      },
      {
        title: "AI-Augmented Workflows",
        desc: "LLM agent integration, vector retrieval (RAG), embeddings pipelines, and cognitive UI systems.",
        icon: "Cpu",
      },
    ],
  },
};
