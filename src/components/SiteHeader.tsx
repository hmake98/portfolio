import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="flex items-center justify-between py-5 sm:py-7">
      <Link href="/" className="text-text-primary text-[15px] font-semibold">
        Hey 👋
      </Link>
      <nav aria-label="Site" className="flex items-center gap-[22px] text-sm">
        <Link href="/blog" className="text-text-secondary hover:text-accent-primary">
          Blog
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
