import { NavLink, useMatch } from 'react-router-dom'
import './Header.css'

export default function Header() {
  const isStartRoute = Boolean(useMatch('/'))
  const isGameRoute = Boolean(useMatch('/game'))
  const isGameOverRoute = Boolean(useMatch('/game-over'))
  const isPlayActive = isStartRoute || isGameRoute || isGameOverRoute

  return (
    <header className="app-header">
      <NavLink className="brand" to="/" aria-label="Proyecto, inicio">
        <span className="brand-mark" aria-hidden="true">p</span>
        <span>proyecto</span>
      </NavLink>
      <nav className="header-nav" aria-label="Navegación principal">
        <NavLink
          className={`nav-link nav-link--play${isPlayActive ? ' is-active' : ''}`}
          to="/"
          end
        >
          Jugar
        </NavLink>
        <NavLink className="nav-link nav-icon-button nav-icon-button--trophy" to="/ranking" aria-label="Ranking">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 2h12v2h4v4a4 4 0 0 1-4 4h-.5a6 6 0 0 1-4.5 3.9V19h4v3H7v-3h4v-3.1A6 6 0 0 1 6.5 12H6a4 4 0 0 1-4-4V4h4V2Zm0 4H4v2a2 2 0 0 0 2 2V6Zm12 0v4a2 2 0 0 0 2-2V6h-2Z" />
          </svg>
        </NavLink>
        <button className="nav-icon-button" type="button" aria-label="Cómo jugar" title="Cómo jugar">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5m0-8h.01" />
          </svg>
        </button>
      </nav>
    </header>
  )
}
