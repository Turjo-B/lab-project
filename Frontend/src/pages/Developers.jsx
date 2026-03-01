import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_BASE = '/api'

function Developers() {
  const [developers, setDevelopers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_BASE}/developers`)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => { setDevelopers(data); setLoading(false) })
      .catch(() => { setError('Failed to load developers'); setLoading(false) })
  }, [])

  if (loading) return <div className="page-container"><p className="loading">Loading developers...</p></div>
  if (error) return <div className="page-container"><p className="error">{error}</p></div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>💻 Developers</h1>
        <Link to="/" className="btn btn-secondary">← Back to Home</Link>
      </div>
      
      {developers.length === 0 ? (
        <div className="empty-state">No developers found.</div>
      ) : (
        <div className="card-grid">
          {developers.map(d => (
            <div key={d._id} className="card">
              <div className="card-title">{d.name}</div>
              <div className="card-field"><strong>Email:</strong> {d.email}</div>
              <div className="card-field">
                <strong>Specializations:</strong> 
                {Array.isArray(d.specializations) && d.specializations.length > 0 
                  ? d.specializations.map((spec, idx) => (
                      <span key={idx} style={{
                        display: 'inline-block',
                        background: '#667eea',
                        color: 'white',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        marginLeft: '0.5rem',
                        marginTop: '0.25rem'
                      }}>
                        {spec}
                      </span>
                    ))
                  : ' None'}
              </div>
              <div className="card-field"><strong>Experience:</strong> {d.experienceYears} years</div>
              <div className="card-field"><strong>Hourly Rate:</strong> <span style={{ color: '#28a745', fontWeight: 'bold' }}>${d.hourlyRate}</span></div>
              <div className="card-field">
                <strong>Available:</strong> 
                <span style={{ color: d.available ? '#28a745' : '#dc3545', marginLeft: '0.5rem' }}>
                  {d.available ? '✓ Yes' : '✗ No'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Developers
