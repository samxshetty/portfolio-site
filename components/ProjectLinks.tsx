import type { Project } from "@/content/site";

export default function ProjectLinks({ project }: { project: Project }) {
  if (!project.links.length) return null;
  return (
    <p className="links">
      {project.links.map((link) => (
        <a className="btn" key={link.href} href={link.href} target="_blank" rel="noopener"
          aria-label={`${link.label}: ${project.title}`}>
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </p>
  );
}
