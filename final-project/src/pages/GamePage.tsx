import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { GameState } from '../types/game'
import { getExpectedStartingLetter } from '../utils/gameRules'

interface GamePageProps {
  game: GameState
  onSubmitWord: (word: string) => Promise<boolean>
  onClearError: () => void
}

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
    <main>
      <section aria-label="Partida en curso">
        <p>Puntos: {game.score}</p>
        <p>Palabras: {game.words.length}</p>
        <p>Tiempo: {formatTime(game.remainingSeconds)}</p>
        <ol aria-label="Cadena de palabras">
          {game.words.map((currentWord, index) => (
            <li key={`${currentWord}-${index}`}>{currentWord}</li>
          ))}
        </ol>
        <form onSubmit={handleSubmit}>
          <label htmlFor="next-word">
            Siguiente palabra (empieza con {expectedStartingLetter})
          </label>
          <div>
            <input
              id="next-word"
              ref={inputRef}
              aria-label={`Palabra que empieza con ${expectedStartingLetter}`}
              value={`${expectedStartingLetter}${wordSuffix}`}
              autoFocus
              onChange={(event) => {
                const enteredWord = event.target.value
                const nextSuffix = enteredWord.startsWith(expectedStartingLetter)
                  ? enteredWord.slice(expectedStartingLetter.length)
                  : enteredWord
                setWordSuffix(nextSuffix)
                onClearError()
              }}
              disabled={game.isValidating || game.remainingSeconds === 0}
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            disabled={game.isValidating || game.remainingSeconds === 0}
          >
            {game.isValidating ? 'Validando...' : 'Enviar'}
          </button>
          {game.isValidating && (
            <p role="status" aria-live="polite">
              Consultando el diccionario...
            </p>
          )}
        </form>
        {game.error && <p role="alert">{game.error}</p>}
      </section>
    </main>
  )
}
