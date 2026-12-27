// Generated from icons/vs-code.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function VSCode({ size = 24, color = 'currentColor', strokeWidth = 2.35, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8l3-2 10 11V7L6 18l-3-2 13-13 5 2v14l-5 2Z" />
    </svg>
  )
}
