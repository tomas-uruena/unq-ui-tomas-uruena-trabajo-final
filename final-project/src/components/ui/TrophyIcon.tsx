import type { SVGProps } from 'react'

export default function TrophyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6 2h12v2h4v4a4 4 0 0 1-4 4h-.5a6 6 0 0 1-4.5 3.9V19h4v3H7v-3h4v-3.1A6 6 0 0 1 6.5 12H6a4 4 0 0 1-4-4V4h4V2Zm0 4H4v2a2 2 0 0 0 2 2V6Zm12 0v4a2 2 0 0 0 2-2V6h-2Z" />
    </svg>
  )
}
