import { Link } from 'react-router-dom'

export default function GameOverPage() {
  return (
    <div>
      <p>Juego terminado</p>
      <Link to="/">Jugar de nuevo</Link>
      <Link to="/ranking">Ranking</Link>
    </div>
  )
}
