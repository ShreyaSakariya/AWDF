function Header({ name, themeColor, rollNo }) {
  return (
    <header className="bento-card card-hero" id="home" style={{ '--theme-color': themeColor }}>
      <div className="hero-glow" />
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> Available for internships</p>
        <h1>Hi, I&apos;m <span className="gradient-text">{name}</span>{rollNo && <span style={{ fontSize: '1.5rem', fontWeight: 'normal', opacity: 0.8, marginLeft: '10px' }}>({rollNo})</span>}</h1>
        <p className="hero-tagline">Computer Science Student <span>·</span> Full-Stack Developer <span>·</span> AI Enthusiast</p>
        <p className="hero-description">2nd Year B.Tech CSE student at CHARUSAT with hands-on experience in full-stack development, AI-driven applications, and hardware programming. Passionate about building products that matter.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View projects <span>→</span></a>
          <a className="button button-secondary" href="#contact">Get in touch</a>
        </div>
      </div>
      <div className="hero-profile">
        <div className="avatar"><span>SS</span></div>
        <div className="hero-stats">
          <div><strong>7.56</strong><small>CGPA</small></div>
          <div><strong>4+</strong><small>Projects</small></div>
          <div><strong>2nd</strong><small>Year</small></div>
        </div>
      </div>
    </header>
  )
}

export default Header
