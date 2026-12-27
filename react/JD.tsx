// Generated from icons/jd.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function JD({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 5h6v10a4 4 0 0 1-8 0M14 5v14q7 0 7-7t-7-7Z" />
    </svg>
  )
}
