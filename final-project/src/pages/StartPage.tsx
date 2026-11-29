import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import Button from '../components/ui/Button'
import TextInput from '../components/ui/TextInput'
import GamePanel from '../components/game/GamePanel'
import GameStat from '../components/game/GameStat'
import { sanitizeWordInput } from '../utils/gameRules'
import './StartPage.css'

interface StartPageProps {
  error: string | null
  isValidating: boolean
  onStart: (word: string) => Promise<void>
  onClearError: () => void
}

export default function StartPage({
  error,
  isValidating,
  onStart,
  onClearError,
}: StartPageProps) {
  const [word, setWord] = useState('')
  const [emptyError, setEmptyError] = useState(false)
  const location = useLocation()

  useEffect(() => {
    onClearError()
  }, [location.key, onClearError])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!word) {
      setEmptyError(true)
      onClearError()
      return
    }

    setEmptyError(false)
    void onStart(word)
  }
  const message = emptyError ? 'Ingresá una palabra.' : error

  return (
    <main className="app-main">
      <GamePanel aria-labelledby="start-title">
        <div className="start-panel__header">
          <h1 className="start-panel__title" id="start-title">
            ¿Con qué palabra empezamos?
          </h1>
          <GameStat
            className="start-panel__timer"
            label="TIEMPO"
            value="00:15"
            tone="accent"
            aria-label="Tiempo por palabra: 15 segundos"
          />
        </div>

        <hr className="start-panel__divider" />

        <form className="start-form" onSubmit={handleSubmit}>
          <div className="start-form__row">
            <TextInput
              id="starting-word"
              label="Escribe tu primera palabra"
              labelHidden
              className="start-form__input"
              value={word}
              aria-invalid={Boolean(message)}
              aria-describedby={message ? 'starting-word-error' : undefined}
              onChange={(event) => {
                setWord(sanitizeWordInput(event.target.value))
                setEmptyError(false)
                onClearError()
              }}
              disabled={isValidating}
              autoComplete="off"
              autoCapitalize="none"
              placeholder="Escribe tu primera palabra…"
            />
            <Button
              className="button--primary start-form__submit"
              type="submit"
              disabled={isValidating}
            >
              {isValidating ? 'Validando…' : 'Empezar'}
              {!isValidating && <span aria-hidden="true">→</span>}
            </Button>
          </div>

          {message && (
            <p
              className="start-form__message"
              id="starting-word-error"
              role="alert"
            >
              {message}
            </p>
          )}
        </form>
      </GamePanel>
    </main>
  )
}
