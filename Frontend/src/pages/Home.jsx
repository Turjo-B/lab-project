import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-container">
      <h1>Lab 03 - Schema Viewer</h1>
      <p>Select a schema to view its records:</p>
      <div className="button-grid">
        <Link to="/games" className="schema-button">🎮 Games</Link>
        <Link to="/players" className="schema-button">👥 Players</Link>
        <Link to="/developers" className="schema-button">💻 Developers</Link>
        <Link to="/collaborations" className="schema-button">🤝 Collaborations</Link>
      </div>
    </div>
  )
}

export default Home
