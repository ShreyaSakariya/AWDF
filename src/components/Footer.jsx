function Footer({ email, githubUrl, linkedInUrl, rollNo }) {
  return (
    <footer className="footer" id="footer">
      <div><p>Let&apos;s build something meaningful.</p><small>© 2026 Shreya Sakariya {rollNo && `(${rollNo})`} · Built with React, Vite & CSS</small></div>
      <div className="footer-links"><a href={`mailto:${email}`}>{email}</a><a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn</a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a></div>
    </footer>
  )
}

export default Footer
