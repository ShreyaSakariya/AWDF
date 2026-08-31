function Skills({ skillList }) {
  return (
    <section className="section" id="skills">
      <div className="section-heading"><span /> Technical Skills</div>
      <div className="skills-grid">
        {skillList.map((skillGroup) => (
          <article className={`bento-card skill-card ${skillGroup.wide ? 'wide' : ''}`} key={skillGroup.category}>
            <span className="skill-icon">{skillGroup.icon}</span>
            <h2>{skillGroup.category}</h2>
            <div className="skill-pills">{skillGroup.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
