import { getPortfolioData } from '@/lib/portfolio';
import Image from 'next/image';
import Link from 'next/link';
import ClientSideLogics from '@/components/ClientSideLogics';
import ShowMore from '@/components/ShowMore';

function Icon({ name }: { name: string }) {
  switch (name.toLowerCase()) {
    case 'github':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>;
    case 'linkedin':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
    case 'instagram':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
    case 'twitter':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
    case 'external':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>;
    case 'folder':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>;
    default:
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>;
  }
}

export const dynamic = 'force-dynamic';

export default function Home() {
  const data = getPortfolioData();
  const featuredProjects = data.projects.filter(p => p.featured);
  const otherProjects = data.projects.filter(p => !p.featured);

  return (
    <>
      <header id="header">
        <nav className="nav">
          <div className="logo">
            <Link href="/" aria-label="home">
              <svg viewBox="0 0 84 96" xmlns="http://www.w3.org/2000/svg">
                <title>Logo</title>
                <path fill="currentColor" d="M39.1415 15.3536C40.8988 14.3393 43.1012 14.3393 44.8585 15.3536L70.108 29.9321C71.8653 30.9464 72.9665 32.8536 72.9665 34.8821V64.0402C72.9665 66.0687 71.8653 67.9759 70.108 68.9902L44.8585 83.5687C43.1012 84.583 40.8988 84.583 39.1415 83.5687L13.892 68.9902C12.1347 67.9759 11.0335 66.0687 11.0335 64.0402V34.8821C11.0335 32.8536 12.1347 30.9464 13.892 29.9321L39.1415 15.3536Z" />
                <text x="42" y="58" fill="var(--navy)" fontSize="40" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle">{data.brand.charAt(0).toUpperCase()}</text>
              </svg>
            </Link>
          </div>
          <div className="nav-links">
            <ol>
              <li><a href="#about">About</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
            <a href={data.resumeUrl || '#'} className="resume-button" target="_blank" rel="noopener noreferrer">Resume</a>
          </div>
        </nav>
      </header>

      <div className="fixed-left">
        <ul className="social-list">
          {data.social.map((s) => (
            <li key={s.name}>
              <a href={s.url} aria-label={s.name} target="_blank" rel="noreferrer">
                <Icon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="fixed-right">
        <div className="email-wrap">
          <a href={`mailto:${data.email}`}>{data.email}</a>
        </div>
      </div>

      <main id="content">
        <section id="hero" className="hero">
          <h1>{data.greeting}</h1>
          <h2 className="big-heading">{data.name}.</h2>
          <h3 className="big-heading">{data.title}</h3>
          <p>{data.description}</p>
          <a href="#work" className="email-link">Check out my course!</a>
        </section>

        <section id="about">
          <h2 className="numbered-heading">About Me</h2>
          <div className="about-inner">
            <div className="about-text">
              {data.about.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <ul className="skills-list">
                {data.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="about-pic">
              <div className="wrapper">
                <Image src={data.avatar} alt={data.name} className="img" width={300} height={300} />
              </div>
            </div>
          </div>
        </section>

        <section id="experience">
          <h2 className="numbered-heading">Where I&apos;ve Worked</h2>
          <div className="jobs">
            <ul className="tab-list" role="tablist">
              {data.experience.map((exp, i) => (
                <li key={exp.id}>
                  <button
                    className="tab-button"
                    role="tab"
                    aria-selected={i === 0 ? 'true' : 'false'}
                    tabIndex={i === 0 ? 0 : -1}  
                  >
                    <span>{exp.company}</span>
                  </button>
                </li>
              ))}
              <div className="tab-highlight" />
            </ul>

            <div className="tab-panels">
              {data.experience.map((exp, i) => (
                <div key={exp.id} className="tab-panel" role="tabpanel" hidden={i !== 0}>
                  <h3>
                    <span>{exp.role}</span>
                    <span className="company">
                      &nbsp;@&nbsp;
                      <a href={exp.companyUrl} className="inline-link" target="_blank" rel="noopener noreferrer">
                        {exp.company}
                      </a>
                    </span>
                  </h3>
                  <p className="range">{exp.period}</p>
                  <ul className="job-details">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work">
          <h2 className="numbered-heading">Some Things I&apos;ve Built</h2>
          <ul className="projects-grid">
            {featuredProjects.map((project) => (
              <li key={project.id} className="project">
                <div className="project-content">
                  <div>
                    <p className="project-overline">Featured Project</p>
                    <h3 className="project-title">
                      <a href={project.url || '#'} target="_blank" rel="noopener noreferrer">{project.title}</a>
                    </h3>
                    <div className="project-description">
                      <p>{project.description}</p>
                    </div>
                    <ul className="project-tech-list">
                      {project.tech.map((t, j) => (
                        <li key={j}>{t}</li>
                      ))}
                    </ul>
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} aria-label="GitHub Link" target="_blank" rel="noopener noreferrer">
                          <Icon name="github" />
                        </a>
                      )}
                      {project.url && (
                        <a href={project.url} aria-label="External Link" target="_blank" rel="noopener noreferrer">
                          <Icon name="external" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="project-image">
                  <a href={project.url || '#'} target="_blank" rel="noopener noreferrer">
                    <Image src={project.image || 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+Image'} alt={project.title} className="img" width={600} height={400} unoptimized={!project.image?.startsWith('/')} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects">
          <h2 style={{ textAlign: 'center' }}>Other Noteworthy Projects</h2>
          <a href="#work" className="archive-link">view all projects</a>
          <ul className="projects-grid-small">
            <ShowMore>
              {otherProjects.map((project) => (
                <li key={project.id}>
                  <div className="project-inner">
                    <header>
                      <div className="project-top">
                        <div className="folder">
                          <Icon name="folder" />
                        </div>
                        <div className="links">
                          {project.github && (
                            <a href={project.github} aria-label="GitHub Link" target="_blank" rel="noopener noreferrer">
                              <Icon name="github" />
                            </a>
                          )}
                          {project.url && (
                            <a href={project.url} aria-label="External Link" target="_blank" rel="noopener noreferrer" className="external">
                              <Icon name="external" />
                            </a>
                          )}
                        </div>
                      </div>
                      <h3 className="project-title-small">
                        <a href={project.url || '#'} target="_blank" rel="noopener noreferrer">{project.title}</a>
                      </h3>
                      <div className="project-description-small">
                        <p>{project.description}</p>
                      </div>
                    </header>
                    <footer>
                      <ul className="project-tech-list-small">
                        {project.tech.map((t, j) => (
                          <li key={j}>{t}</li>
                        ))}
                      </ul>
                    </footer>
                  </div>
                </li>
              ))}
            </ShowMore>
          </ul>
        </section>

        <section id="contact" className="contact">
          <h2 className="overline">{data.contact.overline}</h2>
          <h2 className="title">{data.contact.heading}</h2>
          <p>{data.contact.description}</p>
          <a href={`mailto:${data.email}`} className="email-link">{data.contact.cta}</a>
        </section>
      </main>

      <footer>
        <div className="footer-social-links">
          <ul>
            {data.social.map((s, i) => (
              <li key={i}>
                <a href={s.url} aria-label={s.name} target="_blank" rel="noreferrer">
                  <Icon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-credits">
          <a href="https://github.com/bchiang7/v4" target="_blank" rel="noopener noreferrer">
            <div>Built by Brittany Chiang</div>
          </a>
        </div>
      </footer>
      <ClientSideLogics />
    </>
  );
}
