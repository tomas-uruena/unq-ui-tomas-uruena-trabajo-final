import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameState } from '../types/game'
import {
  calculateScore,
  getLocalWordError,
  normalizeWordInput,
} from '../utils/gameRules'
import { validateWord } from '../services/wordApi'

const TURN_DURATION_SECONDS = 15
const TIMER_UPDATE_INTERVAL_MS = 200

const createInitialState = (): GameState => ({
  status: 'idle',
  words: [],
  score: 0,
  remainingSeconds: TURN_DURATION_SECONDS,
  error: null,
  isValidating: false,
})

const localErrorMessages = {
  empty: 'Ingresá una palabra.',
  'already-used': 'Esa palabra ya fue utilizada en esta partida.',
  'does-not-chain': 'La palabra debe comenzar con la última letra de la anterior.',
}

export default function useGame() {
  const [game, setGame] = useState<GameState>(createInitialState)
  const gameRef = useRef(game)
  const deadlineRef = useRef<number | null>(null)
  const isSubmittingRef = useRef(false)

  const updateGame = useCallback((update: (current: GameState) => GameState) => {
    const nextGame = update(gameRef.current)
    gameRef.current = nextGame
    setGame(nextGame)
  }, [])

  const resetGame = useCallback(() => {
    deadlineRef.current = null
    isSubmittingRef.current = false
    updateGame(() => createInitialState())
  }, [updateGame])

  const clearError = useCallback(() => {
    updateGame((current) =>
      current.error ? { ...current, error: null } : current,
    )
  }, [updateGame])

  const submitWord = useCallback(async (input: string): Promise<boolean> => {
    const currentGame = gameRef.current
    if (
      isSubmittingRef.current ||
      currentGame.status === 'finished' ||
      (currentGame.status === 'playing' && currentGame.remainingSeconds === 0)
    ) {
      return false
    }

    const word = normalizeWordInput(input)
    const localError = getLocalWordError(word, currentGame.words)

    if (localError) {
      updateGame((current) => ({ ...current, error: localErrorMessages[localError] }))
      return false
    }

    isSubmittingRef.current = true
    updateGame((current) => ({ ...current, error: null, isValidating: true }))

    try {
      const response = await validateWord(word)

      if (gameRef.current.status === 'finished') {
        return false
      }

      if (!response.exists) {
        updateGame((current) => ({
          ...current,
          error: 'La palabra no existe en el diccionario.',
        }))
        return false
      }

      const words = [...gameRef.current.words, word]
      deadlineRef.current = Date.now() + TURN_DURATION_SECONDS * 1000
      updateGame((current) => ({
        ...current,
        status: 'playing',
        words,
        score: calculateScore(words),
        remainingSeconds: TURN_DURATION_SECONDS,
        error: null,
      }))
      return true
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo validar la palabra. Intentá nuevamente.'
      updateGame((current) =>
        current.status === 'finished'
          ? current
          : { ...current, error: `Error de validación: ${message}` },
      )
      return false
    } finally {
      isSubmittingRef.current = false
      updateGame((current) => ({ ...current, isValidating: false }))
    }
  }, [updateGame])

  useEffect(() => {
    if (game.status !== 'playing') {
      return
    }

    const intervalId = window.setInterval(() => {
      const deadline = deadlineRef.current
      if (deadline === null) {
        return
      }

      const secondsLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      if (secondsLeft === 0) {
        deadlineRef.current = null
        updateGame((current) => ({
          ...current,
          status: 'finished',
          remainingSeconds: 0,
        }))
        return
      }

      updateGame((current) =>
        current.remainingSeconds === secondsLeft
          ? current
          : { ...current, remainingSeconds: secondsLeft },
      )
    }, TIMER_UPDATE_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [game.status, updateGame])

  return {
    game,
    submitWord,
    resetGame,
    clearError,
  }
}
