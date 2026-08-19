export interface SkillItem {
  name: string;
  category: string;
  proficiency: "Expert" | "Advanced";
  years: string;
  tags: string[];
  icon: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend & WebGL",
    description: "Modern component architecture, performance optimization, and creative motion.",
    skills: [
      { name: "Next.js (App Router)", category: "Frontend", proficiency: "Expert", years: "7+ yrs", tags: ["SSR", "RSC", "Turbopack", "Edge"], icon: "Globe" },
      { name: "React & React 19", category: "Frontend", proficiency: "Expert", years: "9+ yrs", tags: ["Hooks", "Concurrent", "Compiler"], icon: "Code2" },
      { name: "TypeScript", category: "Frontend", proficiency: "Expert", years: "8+ yrs", tags: ["Generics", "Type-Level", "AST"], icon: "FileCode2" },
      { name: "Tailwind CSS", category: "Frontend", proficiency: "Expert", years: "6+ yrs", tags: ["CSS Variables", "Tokens", "Design Systems"], icon: "Palette" },
      { name: "Three.js / WebGL", category: "Frontend", proficiency: "Advanced", years: "4+ yrs", tags: ["R3F", "GLSL Shaders", "3D Scenes"], icon: "Box" },
      { name: "GSAP & Motion", category: "Frontend", proficiency: "Expert", years: "8+ yrs", tags: ["ScrollTrigger", "Timelines", "Physics"], icon: "Sparkles" },
    ],
  },
  {
    id: "backend",
    name: "Backend & Systems",
    description: "High-throughput APIs, distributed concurrency, microservices, and event loops.",
    skills: [
      { name: "Node.js & Bun", category: "Backend", proficiency: "Expert", years: "10+ yrs", tags: ["Event Loop", "Streams", "V8", "Async"], icon: "Server" },
      { name: "Python & FastAPI", category: "Backend", proficiency: "Advanced", years: "6+ yrs", tags: ["AsyncIO", "Pydantic", "APIs"], icon: "Terminal" },
      { name: "Go (Golang)", category: "Backend", proficiency: "Advanced", years: "4+ yrs", tags: ["Goroutines", "Channels", "Microservices"], icon: "Cpu" },
      { name: "GraphQL & REST", category: "Backend", proficiency: "Expert", years: "9+ yrs", tags: ["Schema Design", "Federation", "Caching"], icon: "Layers" },
      { name: "gRPC & Protobuf", category: "Backend", proficiency: "Advanced", years: "4+ yrs", tags: ["Binary Protocol", "High Speed RPC"], icon: "Network" },
      { name: "WebSocket & SSE", category: "Backend", proficiency: "Expert", years: "7+ yrs", tags: ["Real-time", "Bi-directional", "Streaming"], icon: "Radio" },
    ],
  },
  {
    id: "database",
    name: "Databases & In-Memory",
    description: "Relational modeling, distributed caching, vector indexing, and time-series stores.",
    skills: [
      { name: "PostgreSQL", category: "Database", proficiency: "Expert", years: "9+ yrs", tags: ["ACID", "pgvector", "Partitioning", "Indexing"], icon: "Database" },
      { name: "Redis & KeyDB", category: "Database", proficiency: "Expert", years: "8+ yrs", tags: ["Pub/Sub", "Streams", "Caching", "Rate Limiting"], icon: "Zap" },
      { name: "ClickHouse", category: "Database", proficiency: "Advanced", years: "3+ yrs", tags: ["Columnar", "OLAP", "Telemetry Analytics"], icon: "BarChart3" },
      { name: "MongoDB", category: "Database", proficiency: "Advanced", years: "7+ yrs", tags: ["Document Model", "Aggregation Pipelines"], icon: "HardDrive" },
      { name: "Prisma & Drizzle", category: "Database", proficiency: "Expert", years: "5+ yrs", tags: ["Type-Safe ORM", "Migrations", "Schema"], icon: "Workflow" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    description: "Cloud infrastructure, container orchestration, CI/CD automation, and multi-region resilience.",
    skills: [
      { name: "AWS Ecosystem", category: "Cloud", proficiency: "Advanced", years: "7+ yrs", tags: ["ECS", "EKS", "S3", "CloudFront", "Lambda"], icon: "Cloud" },
      { name: "Docker & Containers", category: "Cloud", proficiency: "Expert", years: "8+ yrs", tags: ["Multi-stage Builds", "Compose", "Slim Images"], icon: "Container" },
      { name: "Kubernetes (K8s)", category: "Cloud", proficiency: "Advanced", years: "5+ yrs", tags: ["Deployments", "Ingress", "Helm", "HPA"], icon: "Boxes" },
      { name: "CI/CD Pipelines", category: "Cloud", proficiency: "Expert", years: "8+ yrs", tags: ["GitHub Actions", "Automated QA", "Releases"], icon: "GitBranch" },
      { name: "Vercel & Edge", category: "Cloud", proficiency: "Expert", years: "6+ yrs", tags: ["Edge Functions", "Serverless", "ISR"], icon: "Navigation" },
    ],
  },
  {
    id: "ai",
    name: "AI & Modern Engineering",
    description: "Integrating cognitive AI models, embeddings pipelines, and autonomous agent loops.",
    skills: [
      { name: "LLM & Agent Pipelines", category: "AI", proficiency: "Advanced", years: "3+ yrs", tags: ["Tool Calling", "LangGraph", "Multi-Agent"], icon: "Bot" },
      { name: "RAG & Vector Retrieval", category: "AI", proficiency: "Advanced", years: "3+ yrs", tags: ["Embeddings", "HNSW", "Hybrid Search"], icon: "Binary" },
      { name: "Streaming UI & UX", category: "AI", proficiency: "Expert", years: "4+ yrs", tags: ["Token Streaming", "Optimistic State", "Canvas"], icon: "Sparkle" },
      { name: "OpenAI / Anthropic APIs", category: "AI", proficiency: "Expert", years: "3+ yrs", tags: ["Structured Outputs", "Prompt Engineering"], icon: "BrainCircuit" },
    ],
  },
];
