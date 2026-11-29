import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameState } from '../types/game'
import {
  calculateScore,
  getLocalWordError,
  normalizeWordInput,
} from '../utils/gameRules'
import {
  getBestScore,
  getLastGameId,
  saveGameRecord,
} from '../utils/scoreStorage'
import { validateWord } from '../services/wordApi'

const TURN_DURATION_SECONDS = 15
const TIMER_UPDATE_INTERVAL_MS = 100

const createInitialState = (): GameState => ({
  status: 'idle',
  words: [],
  score: 0,
  bestScore: getBestScore(),
  lastGameId: getLastGameId(),
  remainingSeconds: TURN_DURATION_SECONDS,
  elapsedSeconds: 0,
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
  const startedAtRef = useRef<number | null>(null)
  const isSubmittingRef = useRef(false)
  const sessionIdRef = useRef(0)

  const updateGame = useCallback((update: (current: GameState) => GameState) => {
    const nextGame = update(gameRef.current)
    gameRef.current = nextGame
    setGame(nextGame)
  }, [])

  const finishGame = useCallback(
    (words?: string[], score?: number) => {
      deadlineRef.current = null
      const elapsedSeconds =
        startedAtRef.current === null
          ? 0
          : Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000))
      startedAtRef.current = null

      updateGame((current) => {
        const finalWords = words ?? current.words
        const finalScore = score ?? current.score
        const { bestScore, lastGameId } = saveGameRecord(
          finalScore,
          finalWords.length,
        )

        return {
          ...current,
          status: 'finished',
          words: finalWords,
          score: finalScore,
          bestScore,
          lastGameId,
          remainingSeconds: 0,
          elapsedSeconds,
          error: null,
        }
      })
    },
    [updateGame],
  )

  const resetGame = useCallback(() => {
    sessionIdRef.current += 1
    deadlineRef.current = null
    startedAtRef.current = null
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
    if (isSubmittingRef.current || currentGame.status === 'finished') {
      return false
    }

    if (currentGame.status === 'playing') {
      const deadline = deadlineRef.current
      if (
        deadline === null ||
        Date.now() >= deadline ||
        currentGame.remainingSeconds === 0
      ) {
        finishGame()
        return false
      }
    }

    const word = normalizeWordInput(input)
    const localError = getLocalWordError(word, currentGame.words)

    if (localError) {
      updateGame((current) => ({ ...current, error: localErrorMessages[localError] }))
      return false
    }

    const requestSessionId = sessionIdRef.current
    isSubmittingRef.current = true
    updateGame((current) => ({ ...current, error: null, isValidating: true }))

    const hasTimeExpiredDuringValidation = (): boolean => {
      if (gameRef.current.status !== 'playing') {
        return false
      }

      const deadline = deadlineRef.current
      return deadline === null || Date.now() >= deadline
    }

    try {
      const response = await validateWord(word)

      if (
        requestSessionId !== sessionIdRef.current ||
        gameRef.current.status === 'finished'
      ) {
        return false
      }

      if (!response.exists) {
        if (hasTimeExpiredDuringValidation()) {
          finishGame()
          return false
        }

        updateGame((current) => ({
          ...current,
          error: 'La palabra no existe en el diccionario.',
        }))
        return false
      }

      const words = [...gameRef.current.words, word]
      const score = calculateScore(words)

      if (hasTimeExpiredDuringValidation()) {
        finishGame(words, score)
        return true
      }

      if (startedAtRef.current === null) {
        startedAtRef.current = Date.now()
      }
      deadlineRef.current = Date.now() + TURN_DURATION_SECONDS * 1000
      updateGame((current) => ({
        ...current,
        status: 'playing',
        words,
        score,
        remainingSeconds: TURN_DURATION_SECONDS,
        error: null,
      }))
      return true
    } catch (error: unknown) {
      if (
        requestSessionId !== sessionIdRef.current ||
        gameRef.current.status === 'finished'
      ) {
        return false
      }

      if (hasTimeExpiredDuringValidation()) {
        finishGame()
        return false
      }

      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo validar la palabra. Intentá nuevamente.'
      updateGame((current) => ({
        ...current,
        error: `Error de validación: ${message}`,
      }))
      return false
    } finally {
      if (requestSessionId === sessionIdRef.current) {
        isSubmittingRef.current = false
        updateGame((current) => ({ ...current, isValidating: false }))
      }
    }
  }, [finishGame, updateGame])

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
        if (isSubmittingRef.current) {
          updateGame((current) =>
            current.remainingSeconds === 0
              ? current
              : { ...current, remainingSeconds: 0 },
          )
          return
        }

        finishGame()
        return
      }

      updateGame((current) =>
        current.remainingSeconds === secondsLeft
          ? current
          : { ...current, remainingSeconds: secondsLeft },
      )
    }, TIMER_UPDATE_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [finishGame, game.status, updateGame])

  return {
    game,
    submitWord,
    resetGame,
    clearError,
  }
}
