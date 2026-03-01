import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Games from './pages/Games'
import Players from './pages/Players'
import Developers from './pages/Developers'
import Collaborations from './pages/Collaborations'
import './App.css'

function App() {
  return (
    <div>
      <nav>
        <div className="container">
          <Link to="/">🏠 Home</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/players" element={<Players />} />
        <Route path="/developers" element={<Developers />} />
        <Route path="/collaborations" element={<Collaborations />} />
      </Routes>
    </div>
  )
}

export default App
