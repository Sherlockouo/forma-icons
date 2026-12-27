// Generated from icons/twitch.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Twitch({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 3h17v12l-5 4h-4l-4 3v-3H4ZM11 8v5m5-5v5" />
    </svg>
  )
}
