import type { ComponentType } from "react";

export interface Post {
  /** URL segment: /blog/<slug> */
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-12-01" */
  date: string;
  /** One line shown on the blog index, in RSS and as the meta description. */
  summary: string;
  readingMinutes: number;
  /** The post itself, written as plain JSX (styled by `.post-body` in globals.css). */
  Body: ComponentType;
}

/*
 * Add a post by writing its Body component (e.g. src/content/posts/my-post.tsx)
 * and appending an entry here. With no entries, the blog index shows an empty
 * state and the home page hides "Recent writing".
 */
const posts: Post[] = [];

/** All posts, newest first. */
export function getPosts(): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
