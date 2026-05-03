// Hand-rolled to match the visual look of gp-webapp's primary/outline buttons
// without pulling in the full styleguide. Throwaway prototype only.
import Link from 'next/link'
import { cn } from '@/styleguide/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center font-opensans font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed no-underline'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-primary-contrast hover:bg-primary-dark border border-primary',
  outline:
    'bg-transparent text-primary hover:bg-primary-background border border-primary',
  ghost: 'bg-transparent text-primary hover:bg-gray-100 border border-transparent',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      data-loading={loading || undefined}
      {...rest}
    >
      {loading ? 'Processing...' : children}
    </button>
  )
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: {
  href: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  )
}
