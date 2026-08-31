import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function NavBar({ githubUrl, darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link className="nav-logo" to="/" onClick={() => setMenuOpen(false)}>
          <span>&lt;</span>SS<span>/&gt;</span>
        </Link>
        
        <button 
          className="menu-button" 
          aria-label="Toggle navigation" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i /><i /><i />
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
            end
          >
            Home
          </NavLink>
          <NavLink 
            to="/projects" 
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            className="theme-toggle-btn" 
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
          
          <a 
            className="github-button" 
            href={githubUrl} 
            target="_blank" 
            rel="noreferrer"
          >
            ⌘ GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
