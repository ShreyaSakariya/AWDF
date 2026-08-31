import { useEffect, useState } from 'react'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import Projects from '../components/Projects'

function ProjectsPage() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const githubUsername = 'ShreyaSakariya'

  const fetchRepositories = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`https://api.github.com/users/${githubUsername}/repos`)
      if (!response.ok) {
        throw new Error(`Failed to fetch repositories: ${response.status}`)
      }
      const data = await response.json()
      setRepos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Fetch repositories when the Projects page first mounts.
  useEffect(() => {
    fetchRepositories()
  }, [])

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Map GitHub repos to fit the Projects component props structure
  const projectsData = filteredRepos.map((repo) => ({
    title: repo.name,
    emoji: '📁',
    subtitle: repo.language || 'Unknown Language',
    description: repo.description || 'No description available',
    tags: [`⭐ ${repo.stargazers_count} stars`],
    html_url: repo.html_url,
    featured: repo.stargazers_count > 5 // Render popular repositories as featured
  }))

  return (
    <section className="section" id="projects-page">
      <div className="section-heading"><span /> GitHub Repositories</div>
      
      {/* Search Input */}
      {!error && !loading && (
        <div className="search-container" style={{ marginBottom: '24px' }}>
          <input
            type="text"
            className="search-bar form-input"
            placeholder="Search repositories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}

      {/* Conditional Rendering of API States */}
      {loading && <LoadingSpinner />}
      
      {error && (
        <ErrorMessage message={error} onRetry={fetchRepositories} />
      )}

      {!loading && !error && (
        <>
          {repos.length === 0 ? (
            <div className="empty-state bento-card" style={{ padding: '40px', textAlign: 'center' }}>
              <p>No public repositories found.</p>
            </div>
          ) : filteredRepos.length === 0 ? (
            <div className="empty-state bento-card" style={{ padding: '40px', textAlign: 'center' }}>
              <p>No repositories found matching "{searchTerm}".</p>
            </div>
          ) : (
            <Projects projects={projectsData} />
          )}
        </>
      )}
    </section>
  )
}

export default ProjectsPage
