export interface OssProject {
  name: string;
  description: string;
  /** Repository URL. Omitted when the source isn't public right now. */
  href?: string;
  /** Optional short status note shown under the description. */
  note?: string;
}

const UNAVAILABLE =
  "Source and npm package are unavailable for now due to circumstances outside my control.";

/** Open-source projects, shown on the home page and listed in llms.txt. */
export const ossProjects: OssProject[] = [
  {
    name: "snapflow-desktop",
    description:
      "Electron app for capturing screenshots, annotating them, and tracking issues. Works across multiple monitors and syncs with GitHub, Zoho, and the cloud.",
    href: "https://github.com/hmake98/snapflow-desktop",
  },
  {
    name: "nestjs-grpc",
    description:
      "Production-ready gRPC framework for NestJS, with CLI type generation, connection pooling, and full streaming support.",
    note: UNAVAILABLE,
  },
  {
    name: "nest-mcp",
    description:
      "NestJS library for integrating Model Context Protocol (MCP) servers that expose prompts, resources, and tools.",
    href: "https://github.com/hmake98/nest-mcp",
  },
  {
    name: "nestjs-temporal-core",
    description:
      "Production-ready Temporal.io integration for NestJS, with automatic workflow discovery and enterprise monitoring.",
    note: `${UNAVAILABLE} It had around 100,000 weekly downloads on npm, and I plan to rebuild and republish it.`,
  },
  {
    name: "nestjs-starter",
    description:
      "Production-ready NestJS boilerplate with JWT auth, Prisma, Redis, BullMQ, Swagger, i18n, and AI workflows.",
    href: "https://github.com/hmake98/nestjs-starter",
  },
  {
    name: "nestjs-microservices",
    description:
      "Production-ready NestJS monorepo for scalable microservices, with gRPC, a Kong API gateway, and shared database packages.",
    href: "https://github.com/BackendWorks/nestjs-microservices",
  },
];
