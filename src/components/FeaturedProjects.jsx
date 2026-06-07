import { projects } from '../data/siteData.js'
import Icon from './Icon.jsx'

function FeaturedProjects() {
  return (
    <section className="section-shell project-section" id="projets">
      <div className="section-heading">
        <p className="eyebrow">Portfolio</p>
        <h2>Projets mis en avant.</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card-header">
              <span>{project.type}</span>
              <span>{project.status}</span>
            </div>
            <Icon name={project.icon} className="card-icon" />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-list">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <a className="card-link" href="#contact">
              <Icon name="arrow" />
              Détails à venir
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeaturedProjects
