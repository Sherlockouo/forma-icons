// Generated from icons/perplexity.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Perplexity({ size = 24, color = 'currentColor', strokeWidth = 2.05, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 2.5v19m0-13L5 3v5h14V3l-7 5M5 16H3V8h18v8h-2M12 9l-6 6v6l6-5 6 5v-6Z" />
    </svg>
  )
}
