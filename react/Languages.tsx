// Generated from icons/languages.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Languages({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h11M8 3v3M12 7q-1 7-9 10m2-7 5 5m2 6 5-12 4.5 12M14 18h6" />
    </svg>
  )
}
