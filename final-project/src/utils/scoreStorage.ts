const BEST_SCORE_STORAGE_KEY = 'best-score'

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
