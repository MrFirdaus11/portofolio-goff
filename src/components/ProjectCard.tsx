import Image from 'next/image';
import { Project } from '@/lib/portfolio';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const href = project.url || project.github || undefined;

  return (
    <a
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      className="project-card"
      style={{ pointerEvents: href ? 'auto' : 'none' }}
      aria-label={`View project: ${project.title}`}
    >
      <div className="project-thumbnail" aria-hidden="true">
        {project.image ? (
          <Image src={project.image} alt={project.title} width={320} height={200} style={{ objectFit: 'cover' }} unoptimized={!project.image.startsWith('/')} />
        ) : (
          <div className="project-thumbnail-placeholder">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
          </div>
        )}
      </div>
      <div>
        <div className="proj-title">
          {project.title}
          <span className="arrow-icon" aria-hidden="true">↗</span>
        </div>
        <p className="proj-desc">{project.description}</p>
        <div className="tech-badges">
          {project.tech.map((t) => (
            <span key={t} className="badge">
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
