import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_BASE = '/api'

function Collaborations() {
  const [collaborations, setCollaborations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_BASE}/collaborations`)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => { setCollaborations(data); setLoading(false) })
      .catch(() => { setError('Failed to load collaborations'); setLoading(false) })
  }, [])

  if (loading) return <div className="page-container"><p className="loading">Loading collaborations...</p></div>
  if (error) return <div className="page-container"><p className="error">{error}</p></div>

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return '#28a745'
      case 'in-progress': return '#007bff'
      case 'accepted': return '#17a2b8'
      case 'pending': return '#ffc107'
      case 'rejected': return '#dc3545'
      case 'cancelled': return '#6c757d'
      default: return '#6c757d'
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🤝 Collaborations</h1>
        <Link to="/" className="btn btn-secondary">← Back to Home</Link>
      </div>
      
      {collaborations.length === 0 ? (
        <div className="empty-state">No collaborations found.</div>
      ) : (
        <div className="list-container">
          {collaborations.map(c => (
            <div key={c._id} className="list-item">
              <div className="list-item-content">
                <div className="list-item-field">
                  <strong>Player:</strong> {c.playerId?.name ?? (typeof c.playerId === 'string' ? c.playerId : 'N/A')}
                </div>
                <div className="list-item-field">
                  <strong>Developer:</strong> {c.developerId?.name ?? (typeof c.developerId === 'string' ? c.developerId : 'N/A')}
                </div>
                <div className="list-item-field">
                  <strong>Game:</strong> {c.gameId?.title ?? (typeof c.gameId === 'string' ? c.gameId : 'N/A')}
                </div>
                <div className="list-item-field">
                  <strong>Status:</strong> 
                  <span style={{
                    color: getStatusColor(c.status),
                    fontWeight: 'bold',
                    marginLeft: '0.5rem',
                    textTransform: 'capitalize',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    background: getStatusColor(c.status) + '20',
                    display: 'inline-block'
                  }}>
                    {c.status}
                  </span>
                </div>
                <div className="list-item-field">
                  <strong>Description:</strong> {c.requestDescription}
                </div>
                <div className="list-item-field">
                  <strong>Estimated Hours:</strong> {c.estimatedHours} hrs
                </div>
                <div className="list-item-field">
                  <strong>Cost:</strong> <span style={{ color: '#28a745', fontWeight: 'bold' }}>${c.cost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Collaborations
