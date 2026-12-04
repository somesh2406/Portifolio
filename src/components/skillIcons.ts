import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight, Archive, Atom, BadgeCheck, BookOpen, Box, Boxes, Brain, Cable, ChartColumn, ChartLine,
  Circle, Cloud, CloudDownload, CloudLightning, Coffee, Cog, Container, Cpu, Database, DatabaseBackup,
  Feather, FileCode, FileSearch, Fingerprint, Flame, FlaskConical, FolderTree, Gauge, GitBranch, Inbox,
  Infinity as InfinityIcon, KeyRound, Leaf, Link, LockKeyhole, MailWarning, MemoryStick, Moon, MountainSnow,
  Network, Package, PackageCheck, PackageOpen, Plug, Puzzle, Rabbit, Radio, RefreshCw, Repeat, Repeat2,
  Rocket, Route, Router, Server, Ship, Smartphone, SquareTerminal, Table, Telescope, Terminal, Ticket,
  Users, Vault, Waypoints, Wind, Wrench, Zap,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Go: Rabbit, TypeScript: FileCode, SQL: Table, Python: Terminal, Java: Coffee,
  Microservices: Boxes, "Modular Monolith": Box, Monorepo: FolderTree, "Event-Driven": Zap, "Distributed Systems": Network,
  "Spring Boot": Leaf, "Spring Data JPA": DatabaseBackup, Hibernate: Moon, REST: ArrowLeftRight, gRPC: Cable, WebSockets: Radio, Swagger: BookOpen,
  "Apache Kafka": Waypoints, CloudEvents: CloudLightning, "Outbox Pattern": Inbox, "Dead-Letter Queues": MailWarning, Idempotency: Repeat, Redis: MemoryStick,
  "SQL Server": Server, PostgreSQL: Database, ClickHouse: ChartColumn, "Apache Iceberg": MountainSnow, MinIO: Archive, "Query Optimization": Gauge,
  SSO: KeyRound, "OAuth 2.0": LockKeyhole, OIDC: Fingerprint, "SAML 2.0": BadgeCheck, JWT: Ticket, RBAC: Users, "HashiCorp Vault": Vault,
  React: Atom, "React Native": Smartphone, Vite: Rocket, "TanStack Query": RefreshCw, "Tailwind CSS": Wind, "Redux Toolkit": Repeat2, "RTK Query": CloudDownload,
  "Rust FFI": Cog, JNI: Link, WebAssembly: Cpu, Maven: Feather, npm: Package, "Go modules": Puzzle, NuGet: PackageOpen, PyPI: PackageCheck,
  Docker: Container, Kubernetes: Ship, NGINX: Router, "Jenkins CI/CD": InfinityIcon, Git: GitBranch, "Azure DevOps": Cloud, Linux: SquareTerminal, "JUnit 5": FlaskConical,
  OpenTelemetry: Telescope, Prometheus: Flame, Grafana: ChartLine, "Distributed Tracing": Route, LLMs: Brain, RAG: FileSearch, "Tool Calling": Wrench, MCP: Plug,
};

export const iconFor = (skill: string): LucideIcon => map[skill] ?? Circle;
