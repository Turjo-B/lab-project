import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_BASE = '/api'

function Players() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_BASE}/players`)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => { setPlayers(data); setLoading(false) })
      .catch(() => { setError('Failed to load players'); setLoading(false) })
  }, [])

  if (loading) return <div className="page-container"><p className="loading">Loading players...</p></div>
  if (error) return <div className="page-container"><p className="error">{error}</p></div>

  const getMembershipColor = (level) => {
    switch(level) {
      case 'elite': return '#ffd700'
      case 'premium': return '#c0c0c0'
      default: return '#cd7f32'
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>👥 Players</h1>
        <Link to="/" className="btn btn-secondary">← Back to Home</Link>
      </div>
      
      {players.length === 0 ? (
        <div className="empty-state">No players found.</div>
      ) : (
        <div className="card-grid">
          {players.map(p => (
            <div key={p._id} className="card">
              <div className="card-title">{p.name}</div>
              <div className="card-field"><strong>Email:</strong> {p.email}</div>
              <div className="card-field"><strong>Age:</strong> {p.age ?? 'Not specified'}</div>
              <div className="card-field">
                <strong>Membership:</strong> 
                <span style={{ 
                  color: getMembershipColor(p.membershipLevel),
                  fontWeight: 'bold',
                  marginLeft: '0.5rem',
                  textTransform: 'capitalize'
                }}>
                  {p.membershipLevel}
                </span>
              </div>
              <div className="card-field">
                <strong>Status:</strong> 
                <span style={{ color: p.active ? '#28a745' : '#dc3545', marginLeft: '0.5rem' }}>
                  {p.active ? '✓ Active' : '✗ Inactive'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Players
