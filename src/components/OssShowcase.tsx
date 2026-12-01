import { ossProjects } from "@/content/projects";

/** Bordered list of open-source repositories. Entries without a public repo render as plain text. */
export default function OssShowcase() {
  return (
    <div className="border-border-primary overflow-hidden rounded-lg border">
      <div className="border-border-primary bg-bg-tertiary text-text-muted flex justify-between border-b px-3.5 py-2 text-xs">
        <span>Repositories</span>
        <span>{ossProjects.length}</span>
      </div>
      <ul className="divide-border-primary divide-y">
        {ossProjects.map((project) => {
          const content = (
            <>
              <span
                className={`text-text-primary block font-medium ${project.href ? "group-hover:text-accent-primary" : ""}`}
              >
                {project.name}
              </span>
              <span className="text-text-secondary mt-0.5 block text-[13px] leading-[1.65]">
                {project.description}
              </span>
              {project.note && (
                <span className="text-text-muted mt-1 block text-xs leading-[1.6]">
                  {project.note}
                </span>
              )}
            </>
          );
          return (
            <li key={project.name}>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block px-3.5 py-3"
                >
                  {content}
                </a>
              ) : (
                <div className="px-3.5 py-3">{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
