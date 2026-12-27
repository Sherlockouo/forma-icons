// Generated from icons/crop-ratio.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CropRatio({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 5h13q3 0 3 3v8q0 3 -3 3h-13q-3 0 -3 -3v-8q0 -3 3 -3ZM7 12V9h3m4 6h3v-3" />
    </svg>
  )
}
