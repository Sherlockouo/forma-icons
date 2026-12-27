// Generated from icons/graduation-cap.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GraduationCap({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 9 12 4l9.5 5-9.5 5ZM6 12v5q6 5 12 0v-5M21.5 9v7" />
    </svg>
  )
}
