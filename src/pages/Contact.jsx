import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [showHelp, setShowHelp] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email || !message) {
      alert('Please fill out all fields!')
      return
    }
    alert(`Thank you, ${name}! Your message has been sent.\n\nMessage preview:\n"${message}"`)
    // Reset form fields
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section className="section" id="contact-page">
      <div className="section-heading"><span /> Contact Me</div>
      <div className="contact-grid">
        <div className="contact-info-column">
          <div className="bento-card connect-card" style={{ height: '100%', padding: '30px' }}>
            <h2>Let&apos;s work <span className="gradient-text">together.</span></h2>
            <p>I&apos;m currently looking for internship opportunities in Software/Web Development. Feel free to reach out via the form, or email me directly.</p>
            <div className="divider" />
            <div style={{ display: 'grid', gap: '12px' }}>
              <p>📍 <strong>Gujarat, India</strong></p>
              <p>✉️ <strong>shreyasakariya@example.com</strong></p>
              <p>💼 <strong>CHARUSAT University</strong></p>
            </div>
            
            <button 
              className="help-toggle-btn"
              onClick={() => setShowHelp(!showHelp)}
            >
              {showHelp ? 'Hide Info' : 'Need Help?'}
            </button>

            {showHelp && (
              <div className="help-box">
                <h4>Frequently Asked Questions</h4>
                <p><strong>Response Time:</strong> I usually reply within 24-48 hours.</p>
                <p><strong>Internships:</strong> Yes, I am open to summer/winter internships starting from 2026/2027.</p>
                <p><strong>Collaboration:</strong> I am interested in full-stack web dev and AI projects!</p>
              </div>
            )}
          </div>
        </div>

        <div className="bento-card" style={{ padding: '30px' }}>
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                id="name"
                type="text" 
                className="form-input" 
                placeholder="Shreya Sakariya" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                id="email"
                type="email" 
                className="form-input" 
                placeholder="shreyasakariya@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor="message">Message</label>
                <span className="char-count">Characters: {message.length}</span>
              </div>
              <textarea 
                id="message"
                className="form-textarea" 
                placeholder="Write your message here..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="button button-primary" style={{ alignSelf: 'flex-start' }}>
              Send Message <span>→</span>
            </button>
          </form>

          {/* Live Preview Section */}
          {message.trim() && (
            <div className="live-preview">
              <h3>Live Message Preview</h3>
              <p>{message}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
