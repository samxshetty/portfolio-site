import { projectUrl, type Project } from "@/content/site";

// Wraps a project's picture in a link to its live site, LinkedIn post or code.
export default function ProjectImage({ project, className, children }:
  { project: Project; className: string; children: React.ReactNode }) {
  const { href, label } = projectUrl(project);
  return (
    <a className={className} href={href} target="_blank" rel="noopener"
      aria-label={`${project.title}: ${label}`} title={label}>
      {children}
    </a>
  );
}
