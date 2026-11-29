import type { GameRecord } from '../types/game'

const BEST_SCORE_STORAGE_KEY = 'best-score'
const GAME_RECORDS_STORAGE_KEY = 'game-records'
const LAST_GAME_STORAGE_KEY = 'last-game-id'
const MAX_GAME_RECORDS = 10

const isGameRecord = (value: unknown): value is GameRecord => {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const record = value as Partial<GameRecord>
  return (
    typeof record.id === 'string' &&
    typeof record.score === 'number' &&
    Number.isFinite(record.score) &&
    record.score >= 0 &&
    typeof record.wordCount === 'number' &&
    Number.isInteger(record.wordCount) &&
    record.wordCount >= 0 &&
    typeof record.playedAt === 'number' &&
    Number.isFinite(record.playedAt)
  )
}

const sortGameRecords = (records: GameRecord[]): GameRecord[] =>
  records.sort(
    (first, second) =>
      second.score - first.score || second.playedAt - first.playedAt,
  )

export const getGameRecords = (): GameRecord[] => {
  try {
    const raw = window.localStorage.getItem(GAME_RECORDS_STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return sortGameRecords(parsed.filter(isGameRecord)).slice(
      0,
      MAX_GAME_RECORDS,
    )
  } catch (error) {
    console.warn('No se pudo leer el ranking desde localStorage.', error)
    return []
  }
}

export const getLastGameId = (): string | null => {
  try {
    return window.localStorage.getItem(LAST_GAME_STORAGE_KEY)
  } catch (error) {
    console.warn('No se pudo leer la última partida desde localStorage.', error)
    return null
  }
}

export const saveGameRecord = (
  score: number,
  wordCount: number,
): { bestScore: number; lastGameId: string } => {
  const record: GameRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    score,
    wordCount,
    playedAt: Date.now(),
  }
  const records = sortGameRecords([...getGameRecords(), record]).slice(
    0,
    MAX_GAME_RECORDS,
  )

  try {
    window.localStorage.setItem(GAME_RECORDS_STORAGE_KEY, JSON.stringify(records))
  } catch (error) {
    console.warn('No se pudo guardar el ranking en localStorage.', error)
  }

  try {
    window.localStorage.setItem(LAST_GAME_STORAGE_KEY, record.id)
  } catch (error) {
    console.warn('No se pudo guardar la última partida en localStorage.', error)
  }

  return {
    bestScore: saveBestScore(Math.max(score, records[0]?.score ?? 0)),
    lastGameId: record.id,
  }
}

export const getBestScore = (): number => {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_STORAGE_KEY)
    if (!raw) {
      return 0
    }
    const parsed = Number.parseInt(raw, 10)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch (error) {
    console.warn('No se pudo leer la mejor marca desde localStorage.', error)
    return 0
  }
}

export const saveBestScore = (score: number): number => {
  const nextBest = Math.max(getBestScore(), score)
  try {
    window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(nextBest))
  } catch (error) {
    console.warn('No se pudo guardar la mejor marca en localStorage.', error)
  }
  return nextBest
}
