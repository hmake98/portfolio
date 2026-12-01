import Link from "next/link";
import { formatPostDate, type Post } from "@/content/posts";

export default function PostList({
  posts,
  showSummary = false,
}: {
  posts: Post[];
  showSummary?: boolean;
}) {
  return (
    <ul className="space-y-5">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group block">
            <span className="text-text-muted block text-[12.5px]">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes}{" "}
              min read
            </span>
            <span className="text-text-primary group-hover:text-accent-primary mt-0.5 block text-[15px] font-medium">
              {post.title}
            </span>
            {showSummary && (
              <span className="text-text-secondary mt-1.5 block text-[13px]">{post.summary}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
