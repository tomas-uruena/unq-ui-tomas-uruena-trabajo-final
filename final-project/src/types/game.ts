export interface ValidateWordResponse {
  exists: boolean
}

export interface ApiErrorBody {
  error?: string
}

export type GameStatus = 'idle' | 'playing' | 'finished'

export interface GameState {
  status: GameStatus
  words: string[]
  score: number
  bestScore: number
  remainingSeconds: number
  elapsedSeconds: number
  error: string | null
  isValidating: boolean
}
