// Generated from icons/heart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Heart({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 7C5 0 0 7.5 3.8 13.4c2 3.1 5.5 5.6 8.2 7.1 2.7-1.5 6.2-4 8.2-7.1C24 7.5 19 0 12 7Z" />
    </svg>
  )
}
