// Generated from icons/signpost.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Signpost({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3v18" />
        <path d="M7 5.5h11l2.5 2.2L18 10H7Z" />
        <path d="M17 13H6l-2.5 2.2L6 17.5h11Z" />
    </svg>
  )
}
