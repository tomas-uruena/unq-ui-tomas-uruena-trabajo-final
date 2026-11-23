import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <nav aria-label="Navegacion principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/">Jugar</NavLink>
        <NavLink to="/ranking">Ranking</NavLink>
        <span>Informacion</span>
      </nav>
    </header>
  )
}
