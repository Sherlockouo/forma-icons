// Generated from icons/heart-pulse.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HeartPulse({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 2.3q0 2.5-1.5 4.7" />
        <path d="M4.5 12.5h4l1.5-3 2.5 6 1.5-3h4.5" />
    </svg>
  )
}
