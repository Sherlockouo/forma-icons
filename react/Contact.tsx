// Generated from icons/contact.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Contact({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 3h9q3 0 3 3v12q0 3 -3 3h-9q-3 0 -3 -3v-12q0 -3 3 -3ZM3 8h3m-3 8h3M9 17q3.5-5 7 0M10 9.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z" />
    </svg>
  )
}
