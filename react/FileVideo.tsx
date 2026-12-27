// Generated from icons/file-video.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FileVideo({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 3h7l5 5v10q0 3-3 3H7q-3 0-3-3V6q0-3 3-3ZM10 9l5 4-5 4Z" />
    </svg>
  )
}
