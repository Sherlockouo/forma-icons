// Generated from icons/hugging-face.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HuggingFace({ size = 24, color = 'currentColor', strokeWidth = 2.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 11a8 8 0 0 1 16 0M3 14l4 2m-2-3 5 5-4 2-3-2m18-4-4 2m2-3-5 5 4 2 3-2M10 12q2 3 4 0M9 8.5h.02M15 8.5h.02" />
    </svg>
  )
}
