import type { ComponentPropsWithoutRef } from 'react'

export type ContainerSize = 'narrow' | 'default' | 'wide'

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  size?: ContainerSize
}

const maxWidths: Record<ContainerSize, string> = {
  narrow: 'max-w-[var(--container-narrow)]',
  default: 'max-w-[var(--container-default)]',
  wide: 'max-w-[var(--container-wide)]',
}

export function Container({
  size = 'default',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={[
        'mx-auto w-full px-[var(--gutter-x)]',
        maxWidths[size],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}
