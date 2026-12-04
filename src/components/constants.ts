export const LINKEDIN_URL = "https://www.linkedin.com/in/someswara-rao-gorle/";
export const GITHUB_URL = "https://github.com/somesh2406/";
export const EMAIL = "someswara879@gmail.com";

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Engineering", id: "engineering" },
  { label: "Stack", id: "stack" },
  { label: "Contact", id: "contact" },
];

export const ARC_CENTER = {
  x: -110,
  y: 300,
};

export const arcData = [
  {
    radius: 330,
    start: -92,
    end: 16,
    dot: -46,
    value: "03",
    suffix: "+",
    label: "YEARS ENGINEERING",
  },
  {
    radius: 395,
    start: -56,
    end: 60,
    dot: 2,
    value: "04",
    suffix: "",
    label: "CORE DOMAINS",
  },
  {
    radius: 460,
    start: -14,
    end: 72,
    dot: 44,
    value: "2023",
    suffix: "",
    label: "CAREER START",
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["Go", "TypeScript", "SQL", "Python", "Java"] },
  { title: "Architecture", items: ["Microservices", "Modular Monolith", "Monorepo", "Event-Driven", "Distributed Systems"] },
  { title: "Backend & APIs", items: ["Spring Boot", "Spring Data JPA", "Hibernate", "REST", "gRPC", "WebSockets", "Swagger"] },
  { title: "Messaging & Caching", items: ["Apache Kafka", "CloudEvents", "Outbox Pattern", "Dead-Letter Queues", "Idempotency", "Redis"] },
  { title: "Data & Storage", items: ["SQL Server", "PostgreSQL", "ClickHouse", "Apache Iceberg", "MinIO", "Query Optimization"] },
  { title: "Security & Identity", items: ["SSO", "OAuth 2.0", "OIDC", "SAML 2.0", "JWT", "RBAC", "HashiCorp Vault"] },
  { title: "Frontend & Mobile", items: ["React", "React Native", "Vite", "TanStack Query", "Tailwind CSS", "Redux Toolkit", "RTK Query"] },
  { title: "SDKs & Packaging", items: ["Rust FFI", "JNI", "WebAssembly", "Maven", "npm", "Go modules", "NuGet", "PyPI"] },
  { title: "DevOps & Testing", items: ["Docker", "Kubernetes", "NGINX", "Jenkins CI/CD", "Git", "Azure DevOps", "Linux", "JUnit 5"] },
  { title: "Observability & AI", items: ["OpenTelemetry", "Prometheus", "Grafana", "Distributed Tracing", "LLMs", "RAG", "Tool Calling", "MCP"] },
];

export const allSkills = skillGroups.flatMap((g) => g.items);

export type Project = {
  id: string;
  category: string;
  title: string;
  stack: string[];
  points: string[];
  color: string;
};

export const projects: Project[] = [
  {
    id: "observa",
    category: "PLATFORM · OBSERVABILITY",
    title: "Observa — User & Application Observability",
    stack: ["Go", "Kafka", "ClickHouse", "Iceberg", "RustFS", "Kubernetes", "React"],
    points: [
      "End-to-end traceability of user actions, sessions and errors across all org apps — Go microservices ingest CloudEvents via Envoy Gateway and stream through Kafka.",
      "Tiered storage: ClickHouse for hot analytics, Iceberg + Apache Polaris for history, RustFS for raw evidence, Redis for caching.",
      "React/TanStack console reconstructing user journeys, sessions and error timelines; SDKs shipped for Maven, Go and npm.",
    ],
    color: "#7c6cff",
  },
  {
    id: "registry",
    category: "PLATFORM · DEVELOPER EXPERIENCE",
    title: "Internal Package Platform",
    stack: ["Go", "React", "TanStack", "MSSQL", "MinIO", "Docker", "Jenkins"],
    points: [
      "In-house artifact registry for 5 ecosystems — Go, Maven, PyPI, npm, NuGet — via protocol adapters on a shared Go gateway.",
      "Maven/npm-style portal with dashboard, metadata onboarding, install commands and download counts.",
      "Owned research → production on on-prem Linux with Docker, Bash automation and Jenkins.",
    ],
    color: "#2fd6b5",
  },
  {
    id: "sso",
    category: "IDENTITY · SECURITY",
    title: "Enterprise SSO & Application Access Portal",
    stack: ["Go", "React", "Vite", "Tailwind", "MSSQL", "Redis", "WebSockets"],
    points: [
      "One-click access to assigned apps with OIDC and SAML 2.0 launching — used by all clients.",
      "Integrated across LOS products: React Native, Angular/React web, Go & Java services, native Android, LMS.",
      "Coordinated logout across instances and launched apps using Redis events + WebSocket notifications.",
    ],
    color: "#ff8a5c",
  },
  {
    id: "crypto",
    category: "SECURITY · SDK",
    title: "Cross-Platform Crypto SDK",
    stack: ["Rust", "JNI", "FFI", "WebAssembly", "Vault", "Jenkins"],
    points: [
      "Rust core for encryption, decryption and hashing exposed via JNI, FFI and WASM for Java, Android, React, Angular and React Native.",
      "HashiCorp Vault integration for centralized key storage and rotation.",
      "Single-install adoption via automated Jenkins publishing to the internal package platform.",
    ],
    color: "#f2c94c",
  },
  {
    id: "los",
    category: "LENDING · MOBILE",
    title: "Vehicle Loan Origination System",
    stack: ["React Native", "TypeScript", "Redux Toolkit", "RTK Query", "Spring Boot"],
    points: [
      "Re-architected the RN codebase with TypeScript, RTK Query, custom hooks and config-driven forms — foundation for all Android app revamps.",
      "Published Loan Journey Visualizer, a reusable npm package for loan stages, status and actors.",
      "REST APIs in Java/Spring Boot; resolved production defects across backend and Android.",
    ],
    color: "#5cb8ff",
  },
  {
    id: "nimble",
    category: "LENDING · INTEGRATIONS",
    title: "Nimble — MSME Loan Origination",
    stack: ["Java", "Spring Boot", "SQL Server", "REST"],
    points: [
      "Automated onboarding & credit checks via CRIF High Mark, Account Aggregator, DigiLocker, Surepass and Karza.",
      "Resilient vendor integrations with mappings, JSON processing and failure handling.",
      "Faster APIs by profiling endpoints and optimizing SQL Server queries and indexes.",
    ],
    color: "#ff6fa8",
  },
];

export const roles = [
  { period: "Apr 2026 — Present", title: "Software Development Engineer (Band E2)" },
  { period: "Dec 2024 — Mar 2026", title: "Associate Software Engineer" },
  { period: "Nov 2023 — Nov 2024", title: "Software Engineering Trainee" },
];

export const awards = [
  "Star Performer Award — Craft Silicon Fintech",
  "First Prize, Tech Stop (company-wide AI challenge) — Go credit-bureau report explainer with RAG + LLM tool calling",
  "Java Full Stack Web Development — Tap Academy",
];

export function polarPoint(
  centerX: number,
  centerY: number,
  radius: number,
  angleDegrees: number,
) {
  const angle = (angleDegrees * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  };
}

export function createArcPath(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarPoint(centerX, centerY, radius, startAngle);
  const end = polarPoint(centerX, centerY, radius, endAngle);

  const delta = Math.abs(endAngle - startAngle);
  const largeArcFlag = delta > 180 ? 1 : 0;

  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}
