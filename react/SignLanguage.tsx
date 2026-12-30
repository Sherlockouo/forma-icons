// Generated from icons/sign-language.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function SignLanguage({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 13V8a1.5 1.5 0 0 1 3 0v3V6.5a1.5 1.5 0 0 1 3 0V11V7.5a1.5 1.5 0 0 1 3 0V14q0 5-4.5 5T4 13Z" />
        <path d="M16 7.5q2.5 2 2.5 4.5t-2.5 4.5" />
        <path d="M19 5.5q3 3 3 6.5t-3 6.5" />
    </svg>
  )
}
