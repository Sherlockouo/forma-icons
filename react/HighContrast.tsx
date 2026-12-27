// Generated from icons/high-contrast.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HighContrast({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM12 7v10M12 3v-.5m0 19V21M3 12h-.5m19 0H21M5 5l.5.5m13 13 .5.5M5 19l.5-.5m13-13L19 5" />
    </svg>
  )
}
