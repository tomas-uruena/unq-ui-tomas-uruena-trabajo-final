import api from './api'
import type { ValidateWordResponse } from '../types/game'
import { normalizeWordInput } from '../utils/gameRules'

export const validateWord = (word: string): Promise<ValidateWordResponse> => {
  const normalizedWord = normalizeWordInput(word)

  return api.get('/api/validate', {
    params: { word: normalizedWord },
  })
}
