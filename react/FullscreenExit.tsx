// Generated from icons/fullscreen-exit.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FullscreenExit({ size = 24, color = 'currentColor', strokeWidth = 3.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 4l6 6M4 10h6V4m10 16-6-6m0 6v-6h6" />
    </svg>
  )
}
