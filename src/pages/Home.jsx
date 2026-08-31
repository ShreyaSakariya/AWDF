import Header from '../components/Header'
import About from '../components/About'
import Skills from '../components/Skills'

function Home({ studentName, bio, skills, themeColor, linkedInUrl, githubUrl, email }) {
  return (
    <>
      <Header name={studentName} themeColor={themeColor} />
      
      <section className="section connect-section">
        <div className="connect-card bento-card">
          <h2>Let&apos;s connect</h2>
          <div className="connect-links">
            <a href={linkedInUrl} target="_blank" rel="noreferrer">
              <b>in</b><span>LinkedIn<small>Shreya Sakariya</small></span>↗
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer">
              <b>⌘</b><span>GitHub<small>ShreyaSakariya</small></span>↗
            </a>
            <a href={`mailto:${email}`}>
              <b>✉</b><span>Email<small>Get in touch</small></span>↗
            </a>
          </div>
        </div>
        <div className="location-card bento-card">
          <span>📍</span>
          <h2>Gujarat, India</h2>
          <p>CHARUSAT University</p>
          <strong>Open to opportunities</strong>
        </div>
      </section>

      <About bio={bio} />
      <Skills skillList={skills} />

      <section className="section" id="experience">
        <div className="section-heading"><span /> Experience & Achievements</div>
        <div className="experience-grid">
          <article className="bento-card experience-card">
            <span className="card-icon">💼</span>
            <h2>Frontend Developer</h2>
            <p className="project-subtitle">UI/UX & Frontend Development · EVENTO Project</p>
            <ul>
              <li>Developing a centralized University Event Management System</li>
              <li>Responsible for UI/UX design and frontend development</li>
              <li>Using prompt engineering and generative AI tools</li>
              <li>Collaborating through Git, GitHub, and AI-assisted workflows</li>
            </ul>
          </article>
          <article className="bento-card achievement-card">
            <span className="card-icon">🏅</span>
            <h2>Achievements</h2>
            <ul>
              <li>🤖 Developed an autonomous obstacle-avoiding robot</li>
              <li>🥉 Recognized among top teams in a hackathon</li>
              <li>⚔️ Participated in multiple coding competitions</li>
              <li>📈 Consistent DSA practice and problem solving</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  )
}

export default Home
