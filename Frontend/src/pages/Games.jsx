import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_BASE = '/api'

function Games() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_BASE}/games`)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => { setGames(data); setLoading(false) })
      .catch(() => { setError('Failed to load games'); setLoading(false) })
  }, [])

  if (loading) return <div className="page-container"><p className="loading">Loading games...</p></div>
  if (error) return <div className="page-container"><p className="error">{error}</p></div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🎮 Games</h1>
        <Link to="/" className="btn btn-secondary">← Back to Home</Link>
      </div>
      
      {games.length === 0 ? (
        <div className="empty-state">No games found.</div>
      ) : (
        <div className="card-grid">
          {games.map(g => (
            <div key={g._id} className="card">
              <div className="card-title">{g.title}</div>
              <div className="card-field"><strong>Genre:</strong> {g.genre}</div>
              <div className="card-field"><strong>Rating:</strong> {g.rating ?? 'Not rated'}</div>
              <div className="card-field">
                <strong>Multiplayer:</strong> 
                <span style={{ color: g.multiplayer ? '#28a745' : '#dc3545', marginLeft: '0.5rem' }}>
                  {g.multiplayer ? '✓ Yes' : '✗ No'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Games
