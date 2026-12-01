// src/app/page.tsx
import Image from "next/image";
import Footer from "@/components/Footer";
import OssShowcase from "@/components/OssShowcase";
import PostList from "@/components/PostList";
import SectionHeading from "@/components/SectionHeading";
import SocialLinks from "@/components/SocialLinks";
import { getPosts } from "@/content/posts";
import { headline, profile, seoDescription, seoTitle, SITE_URL } from "@/content/profile";

// ProfilePage + Person structured data: tells Google and AI search who this page is about.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: seoTitle,
      description: seoDescription,
      inLanguage: "en",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      givenName: profile.givenName,
      familyName: profile.familyName,
      alternateName: profile.username,
      url: SITE_URL,
      image: `${SITE_URL}${profile.image}`,
      email: `mailto:${profile.email}`,
      jobTitle: profile.jobTitle,
      description: seoDescription,
      worksFor: { "@type": "Organization", name: profile.company },
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.city,
        addressCountry: profile.countryCode,
      },
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: [
        "Node.js",
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "MongoDB",
        "RabbitMQ",
        "gRPC",
        "Temporal",
        "AWS",
        "Streaming Systems",
        "Distributed Systems",
        "Microservices",
        "Event-Driven Architecture",
        "System Design",
        "Workflow Orchestration",
        "PgBouncer",
        "Datadog",
        "Database Performance Optimization",
      ],
    },
  ],
};

export default function Home() {
  const recentPosts = getPosts().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-border-primary border-b pt-[22px] pb-[22px] sm:pt-9 sm:pb-7">
        <h1 className="text-text-primary text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[40px]">
          I’m Harsh Makwana
        </h1>
        <p className="text-text-secondary mt-3.5 max-w-[66ch]">
          Senior Backend Engineer based in Ahmedabad, India. {headline}
        </p>
      </header>

      <div className="grid gap-7 pt-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        <aside className="text-center lg:sticky lg:top-7 lg:self-start">
          <Image
            src={profile.image}
            alt="Harsh Makwana, Senior Backend Engineer"
            width={260}
            height={300}
            sizes="(min-width: 1024px) 260px, (min-width: 640px) 180px, 150px"
            className="border-border-primary mx-auto h-[175px] w-[150px] rounded-md border object-cover object-[50%_25%] contrast-[1.05] grayscale sm:h-[210px] sm:w-[180px] lg:h-[300px] lg:w-[260px]"
            priority
          />
          <p className="text-text-primary mt-3.5 text-base font-semibold">{profile.name}</p>
          <p className="text-text-secondary text-[13px] leading-[1.6]">{profile.jobTitle}</p>
          <p className="text-text-secondary mb-3.5 text-[13px] leading-[1.6]">{profile.company}</p>
          <SocialLinks />
        </aside>

        <main className="min-w-0 space-y-10">
          <section aria-labelledby="intro">
            <SectionHeading id="intro">A brief intro</SectionHeading>
            <div className="text-text-secondary grid gap-3.5">
              <p>
                I’m a Senior Backend Engineer at Simform Solutions, with more than six years of
                experience building backend systems.
              </p>
              <p>
                I’m happy to work in whatever stack a problem needs. Most of my hands-on experience
                is with Node.js, NestJS, Prisma, PostgreSQL, MongoDB, RabbitMQ, gRPC, Temporal, AWS,
                and streaming systems.
              </p>
              <p>
                One example from past work is an end-to-end GPU streaming platform with sub-second
                latency. It starts cost-efficient GPU instances on demand, keeps them running only
                for the length of a session, and streams live video straight to viewers.
              </p>
              <p>
                I’ve also worked on an enterprise workflow management platform, where I built the
                microservices from scratch along with the platform around them, using Temporal and
                gRPC. I contributed several long-running features, including long-running Temporal
                workflows, as well as performance work.
              </p>
              <p>
                On the performance side, I introduced PgBouncer and indexing on JSON schema fields,
                and used Datadog Database Monitoring together with a custom root-cause analyser I
                built to trace problems from stack traces. Database connections dropped from 600 to
                150, and performance improved by 50%.
              </p>
              <p>
                Right now I’m building{" "}
                <a
                  href="https://github.com/hmake98/snapflow-desktop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-primary decoration-accent-primary underline underline-offset-4"
                >
                  snapflow-desktop
                </a>
                , a desktop app for taking screenshots, annotating them, and tracking issues. I’m
                building it end to end with a Claude AI workflow.
              </p>
              <p>I also maintain several open-source NestJS libraries, listed below.</p>
            </div>
          </section>

          <section aria-labelledby="outside-of-work">
            <SectionHeading id="outside-of-work">Outside of work</SectionHeading>
            <div className="text-text-secondary grid gap-3.5">
              <p>
                I grow vegetables and flowering plants in a small terrace garden 🌱. It’s a good way
                to switch off after days of designing systems that move fast.
              </p>
              <p>
                I also travel often. A new place resets how I think about problems, and some of my
                clearest ideas about system design came to me far away from a screen.
              </p>
            </div>
          </section>

          <section aria-labelledby="open-source">
            <SectionHeading id="open-source">Open source</SectionHeading>
            <OssShowcase />
          </section>

          {recentPosts.length > 0 && (
            <section aria-labelledby="recent-writing">
              <SectionHeading id="recent-writing">Recent writing</SectionHeading>
              <PostList posts={recentPosts} />
            </section>
          )}
        </main>
      </div>

      <Footer />
    </>
  );
}
