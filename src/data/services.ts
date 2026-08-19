export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  icon: string;
  gradient: string;
}

export const servicesData: ServiceItem[] = [
  {
    number: "01",
    title: "Full Stack Product Engineering",
    subtitle: "End-to-end product realization from architecture to deployment.",
    description:
      "Transforming complex requirements into robust, production-grade applications with modern React/Next.js frontends, scalable Node.js/Python backends, and cloud infrastructure.",
    capabilities: [
      "Zero-to-One Product Architecture",
      "Full Stack Next.js & TypeScript Apps",
      "Production-grade Code Quality & Testing",
      "Continuous Integration & Deployment",
    ],
    icon: "Layers",
    gradient: "from-cyan-500/15 via-transparent to-transparent",
  },
  {
    number: "02",
    title: "Modern Frontend & Creative WebGL",
    subtitle: "Aesthetic, lightning-fast interfaces that captivate users.",
    description:
      "Engineering modern digital experiences with fluid micro-interactions, responsive typography, 3D WebGL scenes, and strict WCAG accessibility compliance.",
    capabilities: [
      "Next.js App Router & React Server Components",
      "GSAP Timelines & Lenis Smooth Scrolling",
      "Three.js & React Three Fiber Shaders",
      "Design System Development & Tokens",
    ],
    icon: "Sparkles",
    gradient: "from-blue-500/15 via-transparent to-transparent",
  },
  {
    number: "03",
    title: "Distributed Backend & High-Throughput APIs",
    subtitle: "Rock-solid concurrency, event streaming, and sub-millisecond data layers.",
    description:
      "Architecting fault-tolerant microservices, GraphQL/gRPC APIs, Redis streams, Kafka event queues, and ACID-compliant relational databases.",
    capabilities: [
      "Event-Driven Microservices Architecture",
      "High-Concurrency REST, GraphQL & gRPC APIs",
      "Redis Caching & Kafka Event Pipelines",
      "Database Optimization & pgvector Indexing",
    ],
    icon: "Server",
    gradient: "from-indigo-500/15 via-transparent to-transparent",
  },
  {
    number: "04",
    title: "AI Workflows & LLM Agent Systems",
    subtitle: "Integrating cognitive intelligence into real-world software workflows.",
    description:
      "Designing multi-agent orchestration loops, Retrieval-Augmented Generation (RAG) vector pipelines, and streaming token interfaces.",
    capabilities: [
      "Autonomous Multi-Agent Coordination",
      "Vector Search & Hybrid Embeddings Pipelines",
      "Real-time Streaming Token Interfaces",
      "Structured Output Schemas & Tool Calling",
    ],
    icon: "Bot",
    gradient: "from-violet-500/15 via-transparent to-transparent",
  },
  {
    number: "05",
    title: "Cloud Infrastructure & DevOps",
    subtitle: "Automated, scalable, and resilient cloud architectures.",
    description:
      "Setting up containerized Kubernetes deployments, AWS serverless topologies, automated zero-downtime CI/CD pipelines, and deep observability.",
    capabilities: [
      "Docker & Kubernetes Container Orchestration",
      "AWS Infrastructure & Serverless Stacks",
      "Automated CI/CD Release Workflows",
      "Observability with Prometheus & Grafana",
    ],
    icon: "Cloud",
    gradient: "from-emerald-500/15 via-transparent to-transparent",
  },
  {
    number: "06",
    title: "Technical Architecture Advisory",
    subtitle: "Strategic guidance for high-growth tech teams.",
    description:
      "Evaluating tech stacks, conducting codebase audits, untangling legacy monoliths, and mentoring teams on scalable architecture and engineering velocity.",
    capabilities: [
      "System Architecture & Scalability Audits",
      "Frontend & Backend Performance Profiling",
      "Legacy Codebase Refactoring Roadmaps",
      "Engineering Standards & Team Mentorship",
    ],
    icon: "Compass",
    gradient: "from-amber-500/15 via-transparent to-transparent",
  },
];
