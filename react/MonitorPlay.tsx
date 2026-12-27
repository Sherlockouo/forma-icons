// Generated from icons/monitor-play.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MonitorPlay({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 3h12q3 0 3 3v8q0 3 -3 3h-12q-3 0 -3 -3v-8q0 -3 3 -3ZM9 21h6M10 7l5 3-5 3Z" />
    </svg>
  )
}
