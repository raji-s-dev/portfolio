import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface SmartLinkProps {
  href: string
  className?: string
  children: ReactNode
}

export default function SmartLink({ href, className, children }: SmartLinkProps) {
  const isWeb = /^https?:/.test(href)
  const isOtherScheme = /^(mailto:|tel:)/.test(href)
  const isFile = href.endsWith('.pdf')

  if (isWeb || isFile) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
        {children}
      </a>
    )
  }

  if (isOtherScheme) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  )
}