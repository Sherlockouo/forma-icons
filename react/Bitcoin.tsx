// Generated from icons/bitcoin.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bitcoin({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 5h7a3.5 3.5 0 0 1 0 7H7Zm0 7h8a3.5 3.5 0 0 1 0 7H7ZM9 3v2m5-2v2M9 19v2m5-2v2" />
    </svg>
  )
}
