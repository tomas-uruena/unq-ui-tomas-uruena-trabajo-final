import type { HTMLAttributes } from 'react'
import './GameStat.css'

interface GameStatProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  tone?: 'default' | 'accent'
  reverse?: boolean
}

export default function GameStat({
  label,
  value,
  tone = 'default',
  reverse = false,
  className = '',
  ...props
}: GameStatProps) {
  const valueClassName =
    tone === 'accent'
      ? 'game-stat__value game-stat__value--accent'
      : 'game-stat__value'

  return (
    <div className={`game-stat ${className}`.trim()} {...props}>
      {reverse ? (
        <>
          <span className={valueClassName}>{value}</span>
          <span className="game-stat__label">{label}</span>
        </>
      ) : (
        <>
          <span className="game-stat__label">{label}</span>
          <span className={valueClassName}>{value}</span>
        </>
      )}
    </div>
  )
}
