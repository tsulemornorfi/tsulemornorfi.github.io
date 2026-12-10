import { portfolio, type Project } from './data/portfolio';

const profilePhotos = import.meta.glob<string>(
  './assets/profile.{jpg,jpeg,png,webp,avif}',
  { eager: true, query: '?url', import: 'default' },
);
const profilePhoto = Object.values(profilePhotos)[0];
const initials = portfolio.name
  .split(' ')
  .map((name) => name[0])
  .join('');

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="skills project-technologies" aria-label="Technologies">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      {project.url ? (
        <a href={project.url}>
          View project <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <span className="project-status">Details coming soon</span>
      )}
    </article>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header container">
        <a className="site-name" href="#home">
          {portfolio.name}
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" className="container">
        <section id="home" className="hero" aria-labelledby="intro-title">
          <div className="hero-content">
            <p className="eyebrow">{portfolio.name} · Software engineering</p>
            <h1 id="intro-title">{portfolio.headline}</h1>
            <p className="introduction">{portfolio.introduction}</p>
            <div className="hero-actions">
              <a className="button" href="#projects">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Tee-Wen-Rui-Resume.pdf"
                type="application/pdf"
              >
                Download resume (PDF) <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          {profilePhoto ? (
            <img
              className="profile-photo"
              src={profilePhoto}
              alt={portfolio.name}
              width={280}
              height={280}
            />
          ) : (
            <div
              className="profile-photo profile-photo-placeholder"
              role="img"
              aria-label={`Profile photo placeholder for ${portfolio.name}`}
            >
              <span aria-hidden="true">{initials}</span>
            </div>
          )}
        </section>

        <section
          id="projects"
          className="section"
          aria-labelledby="projects-title"
        >
          <div className="section-heading">
            <h2 id="projects-title">Projects</h2>
          </div>
          <div className="project-grid">
            {portfolio.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="section"
          aria-labelledby="experience-title"
        >
          <h2 id="experience-title">Experience</h2>
          {portfolio.experience.map((experience) => (
            <article className="experience" key={experience.company}>
              <h3>
                {experience.role} · {experience.company}
              </h3>
              <p className="period">{experience.period}</p>
              <ul className="experience-highlights">
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section
          id="education"
          className="section"
          aria-labelledby="education-title"
        >
          <h2 id="education-title">Education</h2>
          <p className="education-school">{portfolio.education.school}</p>
          <p>
            {portfolio.education.degree}
            <br />
            {portfolio.education.period}
          </p>
          <p>Specialisation: {portfolio.education.specialisation}</p>
          <h4 className="skills-title">Relevant coursework</h4>
          <ul className="coursework">
            {portfolio.education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
          <h3 className="subheading">Technical skills</h3>
          {portfolio.skills.map((group) => (
            <div key={group.category}>
              <h4 className="skills-title">{group.category}</h4>
              <ul className="skills">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section
          id="contact"
          className="section contact"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title">Contact</h2>
          <div className="contact-links">
            {portfolio.email ? (
              <p className="contact-link">{portfolio.email}</p>
            ) : (
              <p>Add your email address to share the best way to reach you.</p>
            )}
            <a href={portfolio.linkedin}>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <a href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}

export default App;
