// Generated from icons/net-ease-music.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function NetEaseMusic({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M13 3q-4 0-3 4l4 7a2.6 2.6 0 1 1-4-2Q20 3 21 13a9 8 0 1 1-16-5" />
    </svg>
  )
}
