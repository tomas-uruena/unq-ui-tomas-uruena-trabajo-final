export type LocalWordError =
  | 'empty'
  | 'already-used'
  | 'does-not-chain'
  | null

export const normalizeWordInput = (word: string): string =>
  word.trim().toLocaleLowerCase('es')

export const sanitizeWordInput = (word: string): string =>
  word.normalize('NFC').replace(/[^\p{L}]/gu, '')

export const normalizeWordForComparison = (word: string): string =>
  normalizeWordInput(word)
    .replace(/ñ/g, '\uE000')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z\uE000]/g, '')
    .replace(/\uE000/g, 'ñ')

export const isRepeatedWord = (word: string, words: string[]): boolean => {
  const normalizedWord = normalizeWordForComparison(word)
  return words.some(
    (usedWord) => normalizeWordForComparison(usedWord) === normalizedWord,
  )
}

export const doesWordChain = (word: string, previousWord: string): boolean => {
  const normalizedWord = normalizeWordForComparison(word)
  const normalizedPreviousWord = normalizeWordForComparison(previousWord)

  if (!normalizedWord || !normalizedPreviousWord) {
    return false
  }

  const previousLastLetter = Array.from(normalizedPreviousWord).at(-1)
  const wordFirstLetter = Array.from(normalizedWord).at(0)

  return previousLastLetter === wordFirstLetter
}

export const getExpectedStartingLetter = (previousWord: string): string => {
  const normalizedPreviousWord = normalizeWordForComparison(previousWord)
  return Array.from(normalizedPreviousWord).at(-1) ?? ''
}

export const getLocalWordError = (
  word: string,
  words: string[],
): LocalWordError => {
  const normalizedWord = normalizeWordInput(word)

  if (!normalizedWord) {
    return 'empty'
  }

  if (isRepeatedWord(normalizedWord, words)) {
    return 'already-used'
  }

  if (words.length > 0 && !doesWordChain(normalizedWord, words.at(-1)!)) {
    return 'does-not-chain'
  }

  return null
}

export const calculateScore = (words: string[]): number =>
  words.reduce((score, word) => {
    const normalizedWord = normalizeWordForComparison(word)
    return score + Array.from(normalizedWord).length
  }, 0)
