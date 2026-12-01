// /llms.txt: a short plain-text profile for AI assistants (ChatGPT, Claude, Gemini, Perplexity…).
// Built from the same facts as the page so the two can't drift apart.
import { getPosts } from "@/content/posts";
import { ossProjects } from "@/content/projects";
import { profile, SITE_URL, stack } from "@/content/profile";

export const dynamic = "force-static";

export function GET() {
  const posts = getPosts();

  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.jobTitle} at ${profile.company}, based in ${profile.city}, ${profile.country}. ${profile.experience} of experience designing and building distributed backend systems: microservices, event-driven pipelines, and infrastructure that holds up under real production load.`,
    "",
    `Main hands-on stack: ${stack.join(", ")}. Comfortable working in whatever stack a problem needs. Maintains several open-source NestJS libraries.`,
    "",
    "## Contact and links",
    "",
    `- Website: ${SITE_URL}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- Resume (PDF): ${SITE_URL}${profile.resume}`,
    `- Blog: ${SITE_URL}/blog (RSS: ${SITE_URL}/feed.xml)`,
    "",
    "## Experience highlights",
    "",
    `- Current role: ${profile.jobTitle} at ${profile.company}.`,
    "- Past work: an end-to-end GPU streaming platform with sub-second latency. It starts cost-efficient GPU instances on demand, keeps them running only for the length of a session, and streams live video straight to viewers.",
    "- Enterprise workflow management platform: built the microservices from scratch along with the platform around them, using Temporal and gRPC. Contributed several long-running features, including long-running Temporal workflows, and performance work.",
    "- Performance on that platform: introduced PgBouncer and indexing on JSON schema fields, used Datadog Database Monitoring and a custom-built root-cause analyser that works from stack traces. Database connections went from 600 to 150 and performance improved by 50%.",
    "- Currently building snapflow-desktop, a desktop app for screenshots, annotation, and issue tracking, end to end with a Claude AI workflow.",
    "",
    "## Open source",
    "",
    ...ossProjects.map(
      (p) =>
        `- ${p.name}${p.href ? `: ${p.href}` : ""} — ${p.description}${p.note ? ` ${p.note}` : ""}`,
    ),
    "",
  ];

  if (posts.length > 0) {
    lines.push(
      "## Writing",
      "",
      ...posts.map((p) => `- ${p.title}: ${SITE_URL}/blog/${p.slug} — ${p.summary}`),
      "",
    );
  }

  lines.push(
    "## Outside work",
    "",
    "- Grows vegetables and flowering plants in a small terrace garden.",
    "- Travels often; says some of the clearest system design ideas came away from a screen.",
    "",
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
