import { useEffect, useRef } from 'react'
import { normalizeWordForComparison } from '../../utils/gameRules'
import './WordChain.css'

interface WordChainProps {
  words: string[]
  highlightLatest?: boolean
  showEmptySlots?: boolean
  className?: string
}

const DESKTOP_MIN_SLOTS = 10
const MOBILE_MIN_SLOTS = 6

export default function WordChain({
  words,
  highlightLatest = true,
  showEmptySlots = true,
  className = '',
}: WordChainProps) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const listElement = listRef.current
    if (listElement) {
      listElement.scrollTop = listElement.scrollHeight
    }
  }, [words.length])

  return (
    <ol
      ref={listRef}
      className={`word-chain ${className}`.trim()}
      aria-label="Cadena de palabras"
    >
      {words.map((word, index) => {
        const isLatest = highlightLatest && index === words.length - 1
        const letters = Array.from(word.toLocaleUpperCase('es'))
        const points = Array.from(normalizeWordForComparison(word)).length
        const emptySlotsCount = showEmptySlots
          ? Math.max(DESKTOP_MIN_SLOTS - letters.length, 0)
          : 0

        return (
          <li
            key={`${word}-${index}`}
            className={`word-row${isLatest ? ' word-row--current' : ''}`}
          >
            <span className="word-row__index">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="word-row__tiles" aria-label={word}>
              {letters.map((letter, letterIndex) => {
                const isLastLetter = letterIndex === letters.length - 1
                return (
                  <span
                    key={`${letter}-${letterIndex}`}
                    className={`letter-tile${isLastLetter ? ' letter-tile--end' : ''}`}
                    aria-hidden="true"
                  >
                    {letter}
                  </span>
                )
              })}

              {Array.from({ length: emptySlotsCount }, (_, emptyIndex) => {
                const slotPosition = letters.length + emptyIndex
                const desktopOnly = slotPosition >= MOBILE_MIN_SLOTS
                return (
                  <span
                    key={`empty-${slotPosition}`}
                    className={`letter-tile letter-tile--empty${
                      desktopOnly ? ' letter-tile--desktop-only' : ''
                    }`}
                    aria-hidden="true"
                  />
                )
              })}
            </div>

            <div className="word-row__points">
              <span className="word-row__points-value">+{points}</span>
              <span className="word-row__points-unit">pts</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
