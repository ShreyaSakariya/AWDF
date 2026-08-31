function About({ bio }) {
  return (
    <section className="section" id="about">
      <div className="section-heading"><span /> About & Education</div>
      <div className="about-grid">
        <article className="bento-card objective-card">
          <span className="card-icon">🎯</span>
          <h2>Objective</h2>
          <p>{bio}</p>
        </article>
        <article className="bento-card education-card">
          <span className="card-icon">🎓</span>
          <h2>Education</h2>
          <div className="education-item"><strong>B.Tech in Computer Science Engineering</strong><p>Charotar University of Science and Technology (CHARUSAT)</p><small>2nd Year · Expected 2028</small><div className="progress"><span style={{ width: '75.6%' }} /></div><b>CGPA: 7.56 / 10</b></div>
          <div className="divider" />
          <div className="education-item"><strong>Higher Secondary (12th Grade)</strong><small>Percentage: 89%</small><div className="progress cyan"><span style={{ width: '89%' }} /></div><b>89 / 100</b></div>
        </article>
        <article className="bento-card interests-card"><span className="card-icon">💡</span><h2>Interests</h2><div className="tags"><span>Full Stack Development</span><span>AI Technologies</span><span>Generative AI</span><span>Prompt Engineering</span></div></article>
      </div>
    </section>
  )
}

export default About
