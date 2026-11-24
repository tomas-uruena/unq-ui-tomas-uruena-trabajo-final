import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'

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
  const location = useLocation()

  useEffect(() => {
    onClearError()
  }, [location.key, onClearError])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void onStart(word)
  }

  return (
    <main>
      <h1>Con qué palabra empezamos?</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="starting-word">Palabra inicial</label>
        <input
          id="starting-word"
          value={word}
          onChange={(event) => {
            setWord(event.target.value)
            onClearError()
          }}
          disabled={isValidating}
          autoComplete="off"
        />
        <button type="submit" disabled={isValidating}>
          {isValidating ? 'Validando...' : 'Empezar'}
        </button>
      </form>
      {isValidating && (
        <p role="status" aria-live="polite">
          Consultando el diccionario...
        </p>
      )}
      {error && <p role="alert">{error}</p>}
      <p>Tenés 15 segundos por palabra. El reloj comienza con la primera palabra válida.</p>
    </main>
  )
}
