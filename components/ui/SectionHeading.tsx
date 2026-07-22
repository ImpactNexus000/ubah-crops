import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  /** Small uppercase label above the headline. */
  eyebrow?: string;
  children: ReactNode;
  subtitle?: ReactNode;
  /** Heading level — keep one h1 per page and don't skip levels. */
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  /** Inverts colours for use on a forest-green section. */
  tone?: 'default' | 'inverse';
  className?: string;
  id?: string;
};

const sizes = {
  h1: 'text-4xl leading-[1.1] sm:text-5xl lg:text-[3.5rem]',
  h2: 'text-3xl leading-[1.15] sm:text-4xl',
  h3: 'text-2xl leading-[1.2]',
};

export function SectionHeading({
  eyebrow,
  children,
  subtitle,
  as: Tag = 'h2',
  align = 'left',
  tone = 'default',
  className,
  id,
}: Props) {
  const inverse = tone === 'inverse';

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow', inverse && 'text-ochre')}>{eyebrow}</p>
      )}
      <Tag
        id={id}
        className={cn(
          sizes[Tag],
          eyebrow && 'mt-3',
          inverse && 'text-cream',
          'font-heading font-semibold tracking-[-0.01em]'
        )}
      >
        {children}
      </Tag>
      {subtitle && (
        <p
          className={cn(
            'mt-5 text-lg',
            inverse ? 'text-cream/80' : 'text-charcoal-600',
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
