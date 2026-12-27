// Generated from icons/text-input.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TextInput({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 3h5m-5 18h5M12.5 3v18M8 7H5q-2 0-2 2v6q0 2 2 2h3M17 7h2q2 0 2 2v6q0 2-2 2h-2" />
    </svg>
  )
}
