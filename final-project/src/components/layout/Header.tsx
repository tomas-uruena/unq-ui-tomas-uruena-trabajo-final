import { NavLink, useMatch } from 'react-router-dom'
import TrophyIcon from '../ui/TrophyIcon'
import './Header.css'

export default function Header() {
  const isStartRoute = Boolean(useMatch('/'))
  const isGameRoute = Boolean(useMatch('/game'))
  const isGameOverRoute = Boolean(useMatch('/game-over'))
  const isRankingRoute = Boolean(useMatch('/ranking'))
  const isPlayActive = isStartRoute || isGameRoute || isGameOverRoute

  return (
    <header className="app-header">
      <NavLink className="brand" to="/" aria-label="Palabra a palabra, inicio">
        <span className="brand-mark" aria-hidden="true">p</span>
        <span>palabra a palabra</span>
      </NavLink>
      <nav className="header-nav" aria-label="Navegación principal">
        <NavLink
          className={`nav-link nav-link--play${isPlayActive ? ' is-active' : ''}`}
          to="/"
          end
        >
          Jugar
        </NavLink>
        <NavLink
          className={`nav-link nav-icon-button nav-icon-button--trophy${isRankingRoute ? ' is-active' : ''}`}
          to="/ranking"
          aria-label="Ranking"
        >
          <TrophyIcon />
        </NavLink>
      </nav>
    </header>
  )
}
