import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PostList from "@/components/PostList";
import { getPosts } from "@/content/posts";
import { SITE_URL } from "@/content/profile";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing by Harsh Makwana on backend systems, NestJS, and distributed architecture.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function BlogIndex() {
  const posts = getPosts();

  return (
    <>
      <header className="pt-[22px] pb-[18px] sm:pt-9">
        <h1 className="text-text-primary text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[40px]">
          Blog
        </h1>
      </header>

      <main className="max-w-[720px] pt-2">
        {posts.length > 0 ? (
          <PostList posts={posts} showSummary />
        ) : (
          <p className="text-text-secondary">No posts yet.</p>
        )}
      </main>

      <Footer withSocial />
    </>
  );
}
