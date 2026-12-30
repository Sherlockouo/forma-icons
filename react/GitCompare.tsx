// Generated from icons/git-compare.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GitCompare({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="6.2" cy="6.2" r="2.6" />
        <circle cx="17.8" cy="17.8" r="2.6" />
        <path d="M12.5 6.2H15q2.8 0 2.8 2.8v6" />
        <path d="M14.5 4l-2.3 2.2 2.3 2.2" />
        <path d="M11.5 17.8H9q-2.8 0-2.8-2.8V9" />
        <path d="M9.5 20l2.3-2.2-2.3-2.2" />
    </svg>
  )
}
