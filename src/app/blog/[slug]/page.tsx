import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { formatPostDate, getPost, getPosts } from "@/content/posts";
import { ogImage, profile, SITE_URL } from "@/content/profile";

// Only slugs listed in src/content/posts.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      siteName: profile.name,
      images: [ogImage],
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.summary,
      images: [profile.image],
      creator: `@${profile.username}`,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { Body } = post;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    inLanguage: "en",
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: profile.name, url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="max-w-[660px] pt-6 sm:pt-9">
        <Link href="/blog" className="text-text-muted hover:text-accent-primary text-xs">
          ← All posts
        </Link>
        <article>
          <h1 className="text-text-primary mt-4 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[34px]">
            {post.title}
          </h1>
          <p className="text-text-muted mt-2.5 text-[12.5px]">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes}{" "}
            min read
          </p>
          <div className="post-body mt-7">
            <Body />
          </div>
        </article>
      </main>

      <Footer withSocial />
    </>
  );
}
