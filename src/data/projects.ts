export interface CaseStudy {
  overview: string;
  challenge: string;
  approach: string;
  architectureDetails: string[];
  techHighlights: { label: string; value: string }[];
  keyOutcomes: string[];
  systemFlow: { step: string; title: string; desc: string }[];
  codeSnippet?: { language: string; filename: string; code: string };
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  category: "Distributed Systems" | "AI & Cloud Platform" | "FinTech Infrastructure" | "Modern Frontend & WebGL";
  description: string;
  featured: boolean;
  year: string;
  role: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  gradient: string;
  accentColor: string;
  caseStudy: CaseStudy;
}

export const projectsData: Project[] = [
  {
    id: "proj-1",
    slug: "neural-cloud-platform",
    number: "01",
    title: "Aetherial AI — Distributed Agent Orchestration Engine",
    tagline: "High-concurrency LLM agent workflow engine with sub-50ms vector retrieval",
    category: "AI & Cloud Platform",
    description:
      "Architected and engineered an enterprise multi-agent workflow platform capable of coordinating autonomous LLM workflows, real-time streaming tokens, and distributed knowledge retrieval across heterogeneous cloud clusters.",
    featured: true,
    year: "2025 – 2026",
    role: "Lead Systems Architect & Full Stack Engineer",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "Node.js",
      "Python / FastAPI",
      "Redis Vector Store",
      "PostgreSQL",
      "Docker / K8s",
      "Server-Sent Events",
    ],
    metrics: [
      { label: "Token Throughput", value: "2.4M tokens/min" },
      { label: "Vector Latency", value: "38ms p95" },
      { label: "Concurrency", value: "10k+ active agents" },
      { label: "Uptime", value: "99.98%" },
    ],
    liveUrl: "https://example.com/demo/aetherial",
    githubUrl: "https://github.com/example/aetherial-orchestrator",
    gradient: "from-cyan-500/20 via-blue-600/10 to-transparent",
    accentColor: "#00F0FF",
    caseStudy: {
      overview:
        "Aetherial AI is a next-generation distributed platform engineered to orchestrate long-running autonomous AI agents, tool-calling pipelines, and multimodal document indexing. The system resolves complex dependency graphs between collaborative agent swarms in real time.",
      challenge:
        "Managing state synchronization across asynchronous agent loops while maintaining low-latency streaming responses to frontend clients. Standard HTTP polling caused severe memory leaks and backpressure bottlenecks under heavy vector ingestion loads.",
      approach:
        "Designed an event-driven microservices architecture using Redis Streams as an intermediate message broker, WebSocket / SSE channels for progressive token delivery, and an optimized Rust/C-bindings vector index for embedding similarity search.",
      architectureDetails: [
        "Edge Gateway: Distributed Cloudflare Workers handling authentication, rate-limiting, and payload sanitization.",
        "Agent Execution Pool: Containerized Python workers orchestrated via Kubernetes with auto-scaling based on queue depth.",
        "State Engine: PostgreSQL + Prisma with Redis cluster caching for sub-millisecond thread state recovery.",
        "Streaming Frontend: Next.js App Router with optimistic UI updates and Web Workers for zero-jank markdown/syntax rendering.",
      ],
      techHighlights: [
        { label: "Agent Coordination", value: "LangGraph + Custom DAG Scheduler" },
        { label: "Vector Pipeline", value: "pgvector + HNSW indexing" },
        { label: "Frontend State", value: "Zustand + TanStack Query" },
        { label: "Infrastructure", value: "Terraform + AWS EKS" },
      ],
      keyOutcomes: [
        "Reduced end-to-end agent decision latency from 1.8s down to 340ms.",
        "Scaled architecture to sustain 10,000+ simultaneous agent sessions without message loss.",
        "Engineered visual node-based workflow builder with smooth 60fps pan/zoom canvas.",
      ],
      systemFlow: [
        { step: "01", title: "Client Intent Ingestion", desc: "User triggers structured goal; payload validated at edge with JWT and schema validation." },
        { step: "02", title: "DAG Plan Generation", desc: "Planner model decomposes goal into parallel and sequential execution nodes." },
        { step: "03", title: "Vector Search & Retrieval", desc: "Context retrieved from multi-tenant vector store in under 40ms." },
        { step: "04", title: "Stream & Reconciliation", desc: "Tokens stream back over SSE with live rollback protection on tool errors." },
      ],
      codeSnippet: {
        language: "typescript",
        filename: "orchestrator/agent-stream.ts",
        code: `export async function* streamAgentWorkflow(
  graph: ExecutionGraph,
  context: SessionContext
): AsyncGenerator<StreamChunk> {
  const planner = new DAGPlanner(graph);
  const eventBus = new RedisEventBus(context.sessionId);

  for await (const node of planner.getExecutableNodes()) {
    yield { type: 'NODE_START', nodeId: node.id, timestamp: Date.now() };
    
    const nodeResult = await node.execute({
      embeddings: context.vectorCache,
      tools: registeredTools,
      streamCallback: (token) => eventBus.emit('token', token)
    });

    yield { type: 'NODE_COMPLETE', nodeId: node.id, result: nodeResult };
  }
}`,
      },
    },
  },
  {
    id: "proj-2",
    slug: "nexus-fintech-engine",
    number: "02",
    title: "Nexus Core — High-Throughput Ledger & Settlement System",
    tagline: "Sub-millisecond double-entry ledger with distributed consensus and ACID compliance",
    category: "FinTech Infrastructure",
    description:
      "Designed a fault-tolerant, double-entry financial ledger and transaction processing system capable of processing 25,000+ TPS with zero-drift reconciliations, automated audit trails, and multi-currency exchange routes.",
    featured: false,
    year: "2024 – 2025",
    role: "Principal Backend Architect",
    technologies: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Apache Kafka",
      "Redis",
      "Docker",
      "Prometheus & Grafana",
      "Tailwind CSS",
    ],
    metrics: [
      { label: "Throughput", value: "25,000+ TPS" },
      { label: "Audit Accuracy", value: "100.00% Zero-drift" },
      { label: "Settlement Time", value: "< 120ms" },
      { label: "Availability", value: "99.999%" },
    ],
    liveUrl: "https://example.com/demo/nexus",
    githubUrl: "https://github.com/example/nexus-ledger",
    gradient: "from-emerald-500/20 via-teal-600/10 to-transparent",
    accentColor: "#10B981",
    caseStudy: {
      overview:
        "Nexus Core is an institutional-grade financial ledger engine built for real-time transaction clearing, instant settlement, and continuous balance reconciliation without distributed locks.",
      challenge:
        "Preventing race conditions and balance overdrafts during high-frequency concurrent balance deductions across distributed multi-region databases without introducing crippling lock contention.",
      approach:
        "Implemented event sourcing combined with deterministic single-writer partitioned ledger actors. Every balance mutation is modeled as an immutable entry in a partitioned Kafka topic and committed via idempotent PostgreSQL stored procedures.",
      architectureDetails: [
        "Partitioned Ingestion: Kafka topics partitioned by Account ID ensure ordered processing per balance account.",
        "Deterministic State Machine: In-memory balance trackers backed by Redis snapshotting and Write-Ahead Logging (WAL).",
        "Reconciliation Daemons: Background workers continuously validating dual-entry invariants across total debits and credits.",
        "Real-time Telemetry: Custom Prometheus counters capturing latency percentiles and queue depths.",
      ],
      techHighlights: [
        { label: "Consistency Model", value: "Strict Serializable + Event Sourced" },
        { label: "Message Queue", value: "Apache Kafka with Exactly-Once Semantics" },
        { label: "Observability", value: "OpenTelemetry + Grafana Mimir" },
        { label: "API Protocol", value: "gRPC + Protocol Buffers" },
      ],
      keyOutcomes: [
        "Handled 25,000 TPS peak load during stress simulations with zero data discrepancies.",
        "Reduced multi-currency conversion calculation time to under 8ms.",
        "Implemented real-time compliance alerting and automated anti-fraud pattern filters.",
      ],
      systemFlow: [
        { step: "01", title: "Transaction Submission", desc: "Incoming transaction authenticated with cryptographic HMAC signature." },
        { step: "02", title: "Account Lockless Ingestion", desc: "Request routed to specific Kafka partition mapped to sender account." },
        { step: "03", title: "Double-Entry Verification", desc: "Debit and Credit legs evaluated simultaneously ensuring net-zero balance invariant." },
        { step: "04", title: "Persistence & Audit Log", desc: "Committed to ledger with immutable timestamp and hash-linked chain block." },
      ],
    },
  },
  {
    id: "proj-3",
    slug: "omni-data-pipeline",
    number: "03",
    title: "OmniStream — Real-Time IoT & Telemetry Analytics Engine",
    tagline: "Petabyte-scale distributed streaming analytics platform with WebGL visualization dashboard",
    category: "Distributed Systems",
    description:
      "Engineered an end-to-end real-time stream ingestion and analytics architecture handling millions of sensor telemetry events per second with live WebGL hardware-accelerated time-series visualization.",
    featured: false,
    year: "2023 – 2024",
    role: "Full Stack Infrastructure Engineer",
    technologies: [
      "React",
      "Three.js / WebGL",
      "TypeScript",
      "Go / Golang",
      "ClickHouse",
      "Apache Kafka",
      "Tailwind CSS",
      "WebSockets",
    ],
    metrics: [
      { label: "Data Ingest", value: "1.2M events/sec" },
      { label: "Query Speed", value: "< 25ms on 10B rows" },
      { label: "UI FPS", value: "Rock-solid 60 FPS" },
      { label: "Compression", value: "88% data footprint" },
    ],
    liveUrl: "https://example.com/demo/omnistream",
    githubUrl: "https://github.com/example/omnistream-engine",
    gradient: "from-violet-500/20 via-purple-600/10 to-transparent",
    accentColor: "#8B5CF6",
    caseStudy: {
      overview:
        "OmniStream delivers instant operational intelligence across hundreds of thousands of industrial IoT endpoints. It pairs a high-throughput Go ingestion pipeline with ClickHouse columnar storage and a 60fps WebGL telemetry viewer.",
      challenge:
        "Rendering over 500,000 live data points simultaneously in a web browser without freezing the main thread or causing garbage collection stutter.",
      approach:
        "Offloaded time-series data unpacking to Web Workers with SharedArrayBuffers and rendered millions of vertex points directly using instanced Three.js shaders on the GPU.",
      architectureDetails: [
        "Ingestion Pipeline: High-performance Go microservices processing incoming MQTT/TCP packets.",
        "Columnar Storage: ClickHouse cluster with LZ4 compression and tiered storage.",
        "Web Worker Aggregator: Computes min/max/LTTB downsampling off the main UI thread.",
        "GPU Visualizer: Custom GLSL line and heat-map shaders with dynamic level-of-detail (LOD).",
      ],
      techHighlights: [
        { label: "Storage Engine", value: "ClickHouse Columnar Database" },
        { label: "Streaming Backend", value: "Golang with Goroutine Worker Pools" },
        { label: "Frontend Graphics", value: "Three.js + GLSL Custom Shaders" },
        { label: "Data Transport", value: "Binary WebSockets via Protobuf" },
      ],
      keyOutcomes: [
        "Enabled operators to visually diagnose sensor anomalies across 10-billion-point datasets instantly.",
        "Saved 70% infrastructure cost through columnar compression algorithms.",
        "Zero-drop event guarantees with automatic dead-letter queue recovery.",
      ],
      systemFlow: [
        { step: "01", title: "Edge Telemetry Broadcast", desc: "Sensors transmit compressed binary metrics via MQTT broker." },
        { step: "02", title: "Go Ingestion Stream", desc: "Microservices decode protobuf frames and batch insert into ClickHouse." },
        { step: "03", title: "Dynamic Downsampling", desc: "LTTB algorithm compresses viewport metrics dynamically." },
        { step: "04", title: "Hardware-Accelerated Render", desc: "WebGL canvas renders million-point heatmaps at 60 FPS." },
      ],
    },
  },
  {
    id: "proj-4",
    slug: "aether-design-system",
    number: "04",
    title: "Vortex Design System & Component Studio",
    tagline: "Enterprise UI/UX component library with token engine, fluid physics, and accessibility compliance",
    category: "Modern Frontend & WebGL",
    description:
      "Crafted a unified, highly accessible design system and component studio used by multiple product teams, featuring design token compilation, fluid micro-interactions, dark mode tokens, and automated visual regression pipelines.",
    featured: false,
    year: "2023",
    role: "Lead Frontend Systems Engineer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Storybook",
      "Radix UI",
      "Playwright",
    ],
    metrics: [
      { label: "Adoption Rate", value: "98% across 6 apps" },
      { label: "Bundle Overhead", value: "< 14kB gzipped" },
      { label: "Accessibility", value: "100% WCAG 2.1 AAA" },
      { label: "Velocity Boost", value: "+45% faster shipping" },
    ],
    liveUrl: "https://example.com/demo/vortex-ui",
    githubUrl: "https://github.com/example/vortex-design-system",
    gradient: "from-amber-500/20 via-orange-600/10 to-transparent",
    accentColor: "#F59E0B",
    caseStudy: {
      overview:
        "Vortex is a composable, accessible design system engineered to ensure visual harmony, token synchronization, and high performance across enterprise web applications.",
      challenge:
        "Standardizing UI behavior across disparate multi-repository product teams without creating bloated bundles or brittle CSS overrides.",
      approach:
        "Built a headless component foundation utilizing Radix UI primitives, compiled styling through strict Tailwind CSS plugins, and established an automated CI design-token sync directly from Figma APIs.",
      architectureDetails: [
        "Design Tokens: Automated token compilation generating CSS variables, TypeScript definitions, and Tailwind presets.",
        "Headless Primitives: Radix UI primitives ensuring complete keyboard navigation, ARIA semantics, and screen-reader support.",
        "Motion Primitives: Reusable Motion orchestration hooks for consistent spring physics.",
        "Automated CI: Playwright visual regression testing detecting 1px layout shifts across viewports.",
      ],
      techHighlights: [
        { label: "Design Tokens", value: "Style Dictionary + Figma REST API" },
        { label: "Component Engine", value: "React + Radix UI + CVA" },
        { label: "Testing Suite", value: "Playwright + Vitest + Axe Core" },
        { label: "Distribution", value: "Monorepo with Changesets & Turborepo" },
      ],
      keyOutcomes: [
        "Eliminated visual fragmentation across 6 core product apps.",
        "Achieved 100% WCAG 2.1 AAA accessibility certification score.",
        "Sped up frontend feature release cycles by over 45%.",
      ],
      systemFlow: [
        { step: "01", title: "Figma Token Sync", desc: "Design variables extracted via webhook on Figma publication." },
        { step: "02", title: "Token Generation", desc: "Style Dictionary compiles JSON tokens into CSS vars & TS constants." },
        { step: "03", title: "Tree-shakable Build", desc: "Components compiled into ESM bundles with side-effect free exports." },
        { step: "04", title: "Visual QA Automation", desc: "Playwright snapshots against Chrome, Firefox, and Safari." },
      ],
    },
  },
];
