import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiFileText, FiMail } from "react-icons/fi";
import { profile } from "@/content/profile";

const links: { name: string; href: string; Icon: IconType }[] = [
  { name: "Email", href: `mailto:${profile.email}`, Icon: FiMail },
  { name: "GitHub", href: profile.github, Icon: FaGithub },
  { name: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
  { name: "Resume", href: profile.resume, Icon: FiFileText },
];

/** The single row of contact icons. Render it once per page. */
export default function SocialLinks({ size = 22 }: { size?: number }) {
  return (
    <nav aria-label="Elsewhere" className="flex justify-center gap-3.5">
      {links.map(({ name, href, Icon }) => {
        const external = href.startsWith("http") || href.endsWith(".pdf");
        return (
          <a
            key={name}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={name}
            title={name}
            className="text-text-secondary hover:text-accent-primary grid place-items-center"
          >
            <Icon size={size} aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
