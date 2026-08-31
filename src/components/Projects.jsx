function Projects({ projects }) {
  return (
    <section className="section" id="projects">
      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`bento-card project-card ${project.featured ? 'featured' : ''}`} key={project.title}>
            {project.featured && <span className="featured-badge">🚀 Featured repo</span>}
            <span className="project-emoji">{project.emoji}</span>
            <h2>{project.title}</h2>
            <p className="project-subtitle">{project.subtitle}</p>
            <p>{project.description}</p>
            <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            {project.html_url && (
              <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                <a
                  href={project.html_url}
                  className="button button-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                >
                  View on GitHub
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
