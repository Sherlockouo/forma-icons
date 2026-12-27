// Generated from icons/gallery-view.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GalleryView({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 3h3q2 0 2 2v6q0 2 -2 2h-3q-2 0 -2 -2v-6q0 -2 2 -2ZM16 3h3q2 0 2 2v1q0 2 -2 2h-3q-2 0 -2 -2v-1q0 -2 2 -2ZM4.7 17h3.6q1.7 0 1.7 1.7v0.6000000000000001q0 1.7 -1.7 1.7h-3.6q-1.7 0 -1.7 -1.7v-0.6000000000000001q0 -1.7 1.7 -1.7ZM16 12h3q2 0 2 2v5q0 2 -2 2h-3q-2 0 -2 -2v-5q0 -2 2 -2Z" />
    </svg>
  )
}
