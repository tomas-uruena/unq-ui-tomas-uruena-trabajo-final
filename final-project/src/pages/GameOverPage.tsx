import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import type { GameState } from '../types/game'
import Button from '../components/ui/Button'
import GamePanel from '../components/game/GamePanel'
import GameStat from '../components/game/GameStat'
import './GameOverPage.css'

interface GameOverPageProps {
  game: GameState
  onPlayAgain: () => void
}

const formatDuration = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

export default function GameOverPage({ game, onPlayAgain }: GameOverPageProps) {
  const navigate = useNavigate()

  const handlePlayAgain = () => {
    onPlayAgain()
    navigate('/')
  }

  return (
    <main className="app-main app-main--game-over">
      <div className="game-over">
        <header className="game-over__header">
          <h1 className="game-over__title" id="game-over-title">
            ¡Buena cadena!
          </h1>
          <p className="game-over__subtitle">
            Se terminó el tiempo, no las palabras. ¿Una más?
          </p>
        </header>

        <GamePanel
          className="game-over-panel"
          aria-labelledby="game-over-title"
        >
          <GameStat
            className="game-over__score"
            label="PUNTOS TOTALES"
            value={game.score}
            tone="accent"
            reverse
          />

          <div className="game-over__summary">
            <GameStat
              className="game-over__summary-stat"
              label="Palabras encadenadas"
              value={game.words.length.toString().padStart(2, '0')}
              reverse
            />
            <GameStat
              className="game-over__summary-stat"
              label="Tiempo jugado"
              value={formatDuration(game.elapsedSeconds)}
              reverse
            />
            <GameStat
              className="game-over__summary-stat"
              label="Tu mejor marca"
              value={game.bestScore}
              reverse
            />
          </div>

          <section
            className="game-over__chain-section"
            aria-label="Tu cadena de esta partida"
          >
            <h2 className="game-over__chain-label">
              TU CADENA DE ESTA PARTIDA
            </h2>
            <ol className="game-over__chain">
              {game.words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <li className="game-over__chain-word">
                    {word.toLocaleUpperCase('es')}
                  </li>
                  {index < game.words.length - 1 && (
                    <li className="game-over__chain-arrow" aria-hidden="true">
                      →
                    </li>
                  )}
                </Fragment>
              ))}
            </ol>
          </section>

          <div className="game-over__actions">
            <Button
              className="button--primary game-over__action"
              type="button"
              onClick={handlePlayAgain}
            >
              Jugar de nuevo
              <span aria-hidden="true">→</span>
            </Button>
            <Button
              className="button--secondary game-over__action"
              type="button"
              onClick={() => navigate('/ranking')}
            >
              Ranking
            </Button>
          </div>
        </GamePanel>
      </div>
    </main>
  )
}
