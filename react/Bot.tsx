// Generated from icons/bot.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bot({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 7h8q4 0 4 4v5q0 4 -4 4h-8q-4 0 -4 -4v-5q0 -4 4 -4ZM12 3v4M9 12v2m6-2v2M2 13h2m16 0h2" />
    </svg>
  )
}
