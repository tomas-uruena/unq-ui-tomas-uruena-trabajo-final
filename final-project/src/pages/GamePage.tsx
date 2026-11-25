import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { GameState } from '../types/game'
import { getExpectedStartingLetter } from '../utils/gameRules'
import Button from '../components/ui/Button'
import TextInput from '../components/ui/TextInput'
import GamePanel from '../components/game/GamePanel'
import GameStat from '../components/game/GameStat'
import WordChain from '../components/game/WordChain'
import './GamePage.css'

interface GamePageProps {
  game: GameState
  onSubmitWord: (word: string) => Promise<boolean>
  onClearError: () => void
}

const TURN_DURATION_SECONDS = 15

const formatTime = (seconds: number): string =>
  `00:${seconds.toString().padStart(2, '0')}`

export default function GamePage({
  game,
  onSubmitWord,
  onClearError,
}: GamePageProps) {
  const [wordSuffix, setWordSuffix] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const wasValidatingRef = useRef(false)

  const expectedStartingLetter = getExpectedStartingLetter(
    game.words.at(-1) ?? '',
  )
  const displayStartingLetter = expectedStartingLetter.toLocaleUpperCase('es')
  const progressPercent = Math.max(
    0,
    Math.min(100, (game.remainingSeconds / TURN_DURATION_SECONDS) * 100),
  )

  useEffect(() => {
    if (
      wasValidatingRef.current &&
      !game.isValidating &&
      game.remainingSeconds > 0
    ) {
      inputRef.current?.focus()
    }

    wasValidatingRef.current = game.isValidating
  }, [game.isValidating, game.remainingSeconds])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const word = `${expectedStartingLetter}${wordSuffix}`
    void onSubmitWord(word).then((accepted) => {
      if (accepted) {
        setWordSuffix('')
      }
    })
  }

  return (
    <main className="app-main">
      <GamePanel aria-label="Partida en curso">
        <div className="game-panel__stats">
          <GameStat label="PUNTOS" value={game.score} />
          <GameStat
            label="PALABRAS"
            value={game.words.length.toString().padStart(2, '0')}
          />
          <GameStat
            label="TIEMPO"
            value={formatTime(game.remainingSeconds)}
            tone="accent"
            aria-label={`Tiempo restante: ${game.remainingSeconds} segundos`}
          />
        </div>

        <div className="panel-progress" aria-hidden="true">
          <div
            className="panel-progress__bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <WordChain words={game.words} />

        <form className="game-form" onSubmit={handleSubmit}>
          <div className="game-form__row">
            <div
              className="game-form__input-box"
              onClick={() => inputRef.current?.focus()}
            >
              <span className="game-form__prefix" aria-hidden="true">
                {displayStartingLetter}
              </span>
              <TextInput
                id="next-word"
                inputRef={inputRef}
                label={`Siguiente palabra (empieza con ${displayStartingLetter})`}
                labelHidden
                className="game-form__input"
                value={wordSuffix}
                autoFocus
                onChange={(event) => {
                  setWordSuffix(event.target.value)
                  onClearError()
                }}
                disabled={game.isValidating || game.remainingSeconds === 0}
                autoComplete="off"
                autoCapitalize="none"
              />
            </div>
            <Button
              className="button--primary game-form__submit"
              type="submit"
              disabled={game.isValidating || game.remainingSeconds === 0}
            >
              {game.isValidating ? 'Validando…' : 'Enviar'}
              {!game.isValidating && <span aria-hidden="true">→</span>}
            </Button>
          </div>

          <p className="game-form__help">
            Empieza con {displayStartingLetter} · Pulsa Intro para enviar · No
            repitas palabras.
          </p>

          {game.isValidating && (
            <p className="game-form__message" role="status" aria-live="polite">
              Consultando el diccionario…
            </p>
          )}
          {game.error && (
            <p
              className="game-form__message game-form__message--error"
              role="alert"
            >
              {game.error}
            </p>
          )}
        </form>
      </GamePanel>
    </main>
  )
}
