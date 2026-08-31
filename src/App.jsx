import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  const studentName = 'Shreya Sakariya'
  const rollNo = '' // User did not provide roll number, keeping it empty conditionally. Can be filled here.
  const bio = 'Computer Science undergraduate with strong foundations in Data Structures & Algorithms and full-stack development, with hands-on experience in AI-driven applications. Skilled in prompt engineering and leveraging generative AI to accelerate development workflows, seeking Software/Web Development internship opportunities.'
  const email = 'shreyasakariya@example.com'
  const githubUrl = 'https://github.com/ShreyaSakariya'
  const linkedInUrl = 'https://www.linkedin.com/in/shreya-sakariya-28b651409'
  const themeColor = '#d9ff52'
  
  const [darkMode, setDarkMode] = useState(true)

  const skills = [
    { category: 'Languages', icon: '💻', items: ['C', 'C++', 'Java'] },
    { category: 'Web Development', icon: '🌐', items: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'React'], wide: true },
    { category: 'Database', icon: '🗄️', items: ['MySQL'] },
    { category: 'Core Concepts', icon: '🧠', items: ['DSA', 'Problem Solving'] },
    { category: 'AI & Technologies', icon: '🤖', items: ['Generative AI', 'Prompt Engineering', 'AI-assisted Dev'], wide: true },
    { category: 'Tools', icon: '🛠️', items: ['Git', 'GitHub', 'VS Code'] },
  ]

  const projects = [
    { title: 'Obstacle-Avoiding Robot', emoji: '🚗', subtitle: 'Arduino Uno · Ultrasonic Sensor · Embedded C', description: 'Designed and developed an autonomous robot using Arduino Uno and an HC-SR04 ultrasonic sensor. It detects nearby obstacles and changes direction automatically through motor control and sensor integration.', tags: ['IoT', 'ESP32', 'C++', 'Hardware'] },
    { title: 'Smart Lock System', emoji: '🔒', subtitle: 'Logic Gates · Digital Electronics', description: 'Hardware-based smart lock using digital logic gates, with security logic that restricts access after multiple incorrect attempts. A solo-built demonstration of digital electronics fundamentals.', tags: ['Hardware', 'Logic Gates', 'Security'] },
    { title: 'House Price Estimator & Finder', emoji: '🏡', subtitle: 'AI-Driven Platform · Full Stack · MySQL', description: 'Full-stack platform helping students find budget-friendly housing in Anand–Vidyanagar, with AI-based price estimation using real-world data. Built with Python, HTML, CSS, JavaScript, and MySQL.', tags: ['AI/ML', 'Full Stack', 'Python', 'MySQL', 'Data Analysis'] },
  ]

  return (
    <div className={darkMode ? 'app' : 'app light-mode'}>
      <NavBar githubUrl={githubUrl} darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="page-shell">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                studentName={studentName} 
                bio={bio} 
                skills={skills} 
                themeColor={themeColor} 
                linkedInUrl={linkedInUrl} 
                githubUrl={githubUrl} 
                email={email} 
                rollNo={rollNo}
              />
            } 
          />
          <Route 
            path="/projects" 
            element={<ProjectsPage projects={projects} />} 
          />
          <Route 
            path="/contact" 
            element={<Contact />} 
          />
          <Route 
            path="*" 
            element={<NotFound />} 
          />
        </Routes>
      </main>
      <Footer email={email} githubUrl={githubUrl} linkedInUrl={linkedInUrl} rollNo={rollNo} />
    </div>
  )
}

export default App
