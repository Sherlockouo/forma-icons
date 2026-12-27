// Generated from icons/home.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Home({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3.5 11q0-1.8 1.4-3L10 3.9q2-1.6 4 0L19.1 8q1.4 1.2 1.4 3v6.5q0 3.5-3.5 3.5H7q-3.5 0-3.5-3.5ZM12 21v-5.5" />
    </svg>
  )
}
