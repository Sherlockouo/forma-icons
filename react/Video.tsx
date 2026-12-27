// Generated from icons/video.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Video({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6.2 5h5q3.5 0 3.5 3.5v7q0 3.5 -3.5 3.5h-5q-3.5 0 -3.5 -3.5v-7q0 -3.5 3.5 -3.5ZM15 10l6-4v12l-6-4" />
    </svg>
  )
}
