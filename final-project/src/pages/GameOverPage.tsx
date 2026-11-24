import { Link } from 'react-router-dom'
import type { GameState } from '../types/game'

interface GameOverPageProps {
  game: GameState
  onPlayAgain: () => void
}

export default function GameOverPage({ game, onPlayAgain }: GameOverPageProps) {
  return (
    <div>
      <p>Juego terminado</p>
      <p>Puntaje final: {game.score}</p>
      <p>Palabras encadenadas: {game.words.length}</p>
      <p>Cadena: {game.words.join(' → ')}</p>
      <Link to="/" onClick={onPlayAgain}>Jugar de nuevo</Link>
      <Link to="/ranking">Ranking</Link>
    </div>
  )
}
