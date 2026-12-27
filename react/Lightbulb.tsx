// Generated from icons/lightbulb.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Lightbulb({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 16q-7-7 0-12a7 7 0 0 1 6 0q7 5 0 12Zm1 5h4" />
    </svg>
  )
}
