import { ossProjects } from "@/content/projects";

/** Bordered list of open-source repositories. */
export default function OssShowcase() {
  return (
    <div className="border-border-primary overflow-hidden rounded-lg border">
      <div className="border-border-primary bg-bg-tertiary text-text-muted flex justify-between border-b px-3.5 py-2 text-xs">
        <span>Repositories</span>
        <span>{ossProjects.length}</span>
      </div>
      <ul className="divide-border-primary divide-y">
        {ossProjects.map((project) => (
          <li key={project.name}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block px-3.5 py-3"
            >
              <span className="text-text-primary group-hover:text-accent-primary block font-medium">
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
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
