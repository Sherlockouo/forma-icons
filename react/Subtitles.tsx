// Generated from icons/subtitles.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Subtitles({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 5h13q3 0 3 3v8q0 3 -3 3h-13q-3 0 -3 -3v-8q0 -3 3 -3ZM7 11h1m4 0h5M7 15h6m4 0h.1" />
    </svg>
  )
}
