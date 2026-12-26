// Generated from icons/book.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Book({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 6Q9 3 3.9 4Q2.5 4.2 2.5 6V17Q2.5 18.5 4 18.4Q8 18 12 20Q16 18 20 18.4Q21.5 18.5 21.5 17V6Q21.5 4.2 20.1 4Q15 3 12 6V20Z" />
    </svg>
  )
}
