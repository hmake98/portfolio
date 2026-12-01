// Single source for profile facts used by metadata, JSON-LD, llms.txt and the page.
// Keep the hand-written copy in src/app/page.tsx consistent with these.

export const SITE_URL = "https://hmake.dev";

export const profile = {
  name: "Harsh Makwana",
  givenName: "Harsh",
  familyName: "Makwana",
  username: "hmake98",
  jobTitle: "Senior Backend Engineer",
  company: "Simform Solutions",
  city: "Ahmedabad",
  country: "India",
  countryCode: "IN",
  experience: "6+ years",
  email: "harsh.make1998@gmail.com",
  github: "https://github.com/hmake98",
  linkedin: "https://linkedin.com/in/hmake98",
  resume: "/resume.pdf",
  image: "/avatar.jpg",
} as const;

/** Main hands-on stack, in the order the bio lists it. */
export const stack = [
  "Node.js",
  "NestJS",
  "Prisma",
  "PostgreSQL",
  "MongoDB",
  "RabbitMQ",
  "gRPC",
  "Temporal",
  "AWS",
  "streaming systems",
] as const;

/** One-line summary shown under the name on the home page. */
export const headline =
  "I design and build distributed backend systems: microservices, event-driven pipelines, and infrastructure that holds up under real production load.";

/** <title> and social-card title. ~60 characters so search results don't truncate it. */
export const seoTitle = "Harsh Makwana — Senior Backend Engineer (Node.js, NestJS, AWS)";

/** Meta / Open Graph / X description. ~155 characters. */
export const seoDescription =
  "Harsh Makwana is a Senior Backend Engineer in Ahmedabad, India, with 6+ years building distributed systems and microservices in Node.js, NestJS and AWS.";

/** Open Graph / X card image, shared by every page's social metadata. */
export const ogImage = {
  url: profile.image,
  width: 800,
  height: 800,
  alt: `${profile.name}, ${profile.jobTitle}`,
  type: "image/jpeg",
};
