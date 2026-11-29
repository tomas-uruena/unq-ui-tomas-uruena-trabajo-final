export interface ValidateWordResponse {
  exists: boolean
}

export interface ApiErrorBody {
  error?: string
}

export interface GameRecord {
  id: string
  score: number
  wordCount: number
  playedAt: number
}

export type GameStatus = 'idle' | 'playing' | 'finished'

export interface GameState {
  status: GameStatus
  words: string[]
  score: number
  bestScore: number
  lastGameId: string | null
  remainingSeconds: number
  elapsedSeconds: number
  error: string | null
  isValidating: boolean
}
