import { Experience } from '@/lib/portfolio';

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <div className="experience-card">
      <div className="exp-period">{experience.period}</div>
      <div>
        <div className="exp-role">
          {experience.role}{' '}
          {experience.companyUrl && (
            <span style={{ color: 'var(--text-secondary)' }}>·</span>
          )}{' '}
          {experience.companyUrl ? (
            <a
              href={experience.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {experience.company}
            </a>
          ) : (
            <span className="exp-company">{experience.company}</span>
          )}
        </div>
        <ul className="exp-bullets">
          {experience.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
        <div className="tech-badges">
          {experience.tech.map((t) => (
            <span key={t} className="badge">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
