import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/Navigation.css'

export default function Navigation({ user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    setMenuOpen(false)
    setUser(null)
    navigate('/')
  }

  const initials = (user?.username || 'U')
    .split(' ')
    .map((s) => s[0]?.toUpperCase())
    .slice(0, 2)
    .join('')

  const homePath = user
    ? user.role === 'docente'
      ? '/dashboard-docente'
      : '/bienvenido'
    : '/'

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to={homePath} className="nav-logo" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">📚</span>
          <span>EduPro</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Alternar menú"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          <li className="nav-item">
            <Link to={homePath} className="nav-link" onClick={() => setMenuOpen(false)}>
              Inicio
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/cursos" className="nav-link" onClick={() => setMenuOpen(false)}>
              Cursos
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/tareas" className="nav-link" onClick={() => setMenuOpen(false)}>
              Tareas
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/calificaciones" className="nav-link" onClick={() => setMenuOpen(false)}>
              Calificaciones
            </Link>
          </li>
          {user?.role === 'docente' && (
            <li className="nav-item">
              <Link to="/dashboard-docente" className="nav-link" onClick={() => setMenuOpen(false)}>
                Panel Docente
              </Link>
            </li>
          )}
          {user && (
            <li className="nav-item">
              <Link to="/chat" className="nav-link" onClick={() => setMenuOpen(false)}>
                💬 Chat
              </Link>
            </li>
          )}
        </ul>

        <div className="nav-profile">
          <button className="profile-avatar" aria-label="Perfil" onClick={() => setMenuOpen(false)}>
            {initials}
          </button>

          <div className="profile-dropdown">
            <Link to="/perfil" className="dropdown-item" onClick={() => setMenuOpen(false)}>
              Mi Perfil
            </Link>
            <Link to="/configuracion" className="dropdown-item" onClick={() => setMenuOpen(false)}>
              Configuración
            </Link>
            <button onClick={handleLogout} className="dropdown-item logout">
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

