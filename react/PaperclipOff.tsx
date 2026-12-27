// Generated from icons/paperclip-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PaperclipOff({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3l18 18M6 10q-6 6 0 10 3 2 8-2M10 6l2-2a4 4 0 1 1 6 6l-1 1M8 13l2 2" />
    </svg>
  )
}
