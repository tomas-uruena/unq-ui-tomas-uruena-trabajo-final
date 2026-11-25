import type { HTMLAttributes, ReactNode } from 'react'

interface GamePanelProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
}

export default function GamePanel({
  children,
  className = '',
  ...props
}: GamePanelProps) {
  return (
    <section className={`game-panel ${className}`.trim()} {...props}>
      {children}
    </section>
  )
}
