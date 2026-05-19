import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import {
  contentTypeLabels,
  platformLabels,
  platforms,
  statusLabels,
  statuses,
} from '../data/platformOptions'

function Dashboard({ posts }) {
  const publishedPosts = posts.filter((post) => post.status === 'Published').length
  const readyPosts = posts.filter((post) => post.status === 'Ready').length
  const ideaPosts = posts.filter((post) => post.status === 'Idea').length
  const inProgressPosts = posts.filter((post) => post.status === 'In Progress').length

  const upcomingPosts = [...posts]
    .filter((post) => post.status !== 'Published')
    .sort((a, b) => {
      const firstDate = `${a.publishDate}T${a.publishTime}`
      const secondDate = `${b.publishDate}T${b.publishTime}`
      return firstDate.localeCompare(secondDate)
    })
    .slice(0, 3)

  return (
    <main className="page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Planifikues i Përmbajtjes për Rrjete Sociale</p>
          <p className="hero-tagline">Planifiko më zgjuar. Publiko më qetë.</p>
          <h1>PostPilot mban çdo postim social në orar.</h1>
          <p className="hero-copy">
            PostPilot ndihmon krijuesit dhe studentët e marketingut të menaxhojnë
            idetë, përshkrimet, datat e publikimit dhe statuset e postimeve.
          </p>
        </div>
        <div className="hero-actions">
          <Link to="/planner" className="primary-button">
            Hap planifikuesin
          </Link>
          <Link to="/about" className="secondary-button">
            Shiko projektin
          </Link>
        </div>
      </section>

      <section className="stats-grid" aria-label="Statistikat e postimeve">
        <div className="stat-card">
          <span>{posts.length}</span>
          <p>Postime gjithsej</p>
        </div>
        <div className="stat-card">
          <span>{readyPosts}</span>
          <p>Gati</p>
        </div>
        <div className="stat-card">
          <span>{ideaPosts + inProgressPosts}</span>
          <p>Ide në proces</p>
        </div>
        <div className="stat-card">
          <span>{publishedPosts}</span>
          <p>Publikuar</p>
        </div>
      </section>

      <section className="workflow-grid" aria-label="Procesi i PostPilot">
        <div className="workflow-card">
          <span>01</span>
          <h3>Planifiko</h3>
          <p>Shto titullin, platformën, llojin e përmbajtjes, përshkrimin dhe orarin.</p>
        </div>
        <div className="workflow-card">
          <span>02</span>
          <h3>Organizo</h3>
          <p>Filtro sipas platformës ose statusit që lista të lexohet më lehtë.</p>
        </div>
        <div className="workflow-card">
          <span>03</span>
          <h3>Publiko</h3>
          <p>Lëvizi postimet nga Ide, Në proces dhe Gati deri te Publikuar.</p>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Orari</p>
              <h2>Postimet e ardhshme</h2>
            </div>
            <Link to="/planner" className="text-link">
              Menaxho të gjitha
            </Link>
          </div>

          {upcomingPosts.length === 0 ? (
            <EmptyState
              title="Nuk ka postime të ardhshme"
              message="Shto postimin tënd të parë të planifikuar nga faqja e planifikuesit."
              actionLabel="Krijo një postim"
              actionTo="/planner"
            />
          ) : (
            <div className="compact-list">
              {upcomingPosts.map((post) => (
                <div key={post.id} className="compact-item">
                  <div>
                    <h3>{post.title}</h3>
                    <p>
                      {platformLabels[post.platform]} - {contentTypeLabels[post.contentType]}
                    </p>
                  </div>
                  <span>
                    {post.publishDate} {post.publishTime}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Kanalet</p>
              <h2>Postime sipas platformës</h2>
            </div>
          </div>

          <div className="platform-list">
            {platforms.map((platform) => {
              const total = posts.filter((post) => post.platform === platform).length
              return (
                <div key={platform} className="platform-row">
                  <span>{platformLabels[platform]}</span>
                  <strong>{total}</strong>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Procesi</p>
            <h2>Përmbledhje e statuseve</h2>
          </div>
        </div>

        <div className="status-grid">
          {statuses.map((status) => (
            <div key={status} className="status-summary">
              <span>{posts.filter((post) => post.status === status).length}</span>
              <p>{statusLabels[status]}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Dashboard
