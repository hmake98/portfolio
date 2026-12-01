"use client";

import { FiMoon, FiSun } from "react-icons/fi";

/** Flips <html data-theme> between dark (default) and light and remembers the choice. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="text-text-secondary hover:text-accent-primary grid cursor-pointer place-items-center p-1"
    >
      <FiSun size={18} aria-hidden="true" className="light:hidden" />
      <FiMoon size={18} aria-hidden="true" className="light:block hidden" />
    </button>
  );
}
