import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  /** Adds a lift on hover — only for cards that are themselves interactive. */
  interactive?: boolean;
  className?: string;
  as?: 'div' | 'article' | 'li';
  /** Anchor target — the footer deep-links to individual products. */
  id?: string;
};

/**
 * Soft shadow, 10px radius (the 8-12px range from the brand direction).
 */
export function Card({
  children,
  interactive = false,
  className,
  as: Tag = 'div',
  id,
}: Props) {
  return (
    <Tag
      id={id}
      className={cn(
        'overflow-hidden rounded-card border border-cream-300/70 bg-white shadow-card',
        interactive &&
          'transition-shadow duration-200 hover:shadow-card-hover focus-within:shadow-card-hover',
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('p-6 sm:p-7', className)}>{children}</div>;
}
