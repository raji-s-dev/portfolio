import type { ReactNode } from 'react'
import SmartLink from './SmartLink'

interface ButtonLinkProps {
  href: string
  variant?: 'primary' | 'ghost'
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'

const variants = {
  primary: 'bg-indigo-500 text-white hover:bg-indigo-400',
  ghost: 'border border-white/15 text-white/80 hover:border-white/40 hover:text-white',
}

export default function ButtonLink({ href, variant = 'ghost', children }: ButtonLinkProps) {
  return (
    <SmartLink href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </SmartLink>
  )
}