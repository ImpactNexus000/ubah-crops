import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-card font-body font-semibold ' +
  'transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55';

/**
 * Ochre fill for primary actions, forest outline for secondary — per the brand
 * direction. Ochre is confined to buttons and small accents so it stays
 * high-signal; do not add a variant that fills a large area with it.
 */
const variants: Record<Variant, string> = {
  primary: 'bg-ochre text-cream hover:bg-ochre-600 active:bg-ochre-700',
  secondary:
    'border-2 border-forest text-forest hover:bg-forest hover:text-cream',
  ghost: 'text-forest underline-offset-4 hover:text-ochre hover:underline',
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-[0.9375rem]',
  lg: 'px-7 py-3.5 text-base',
};

/** Ghost is a text link — padding would make its hit area read as a box. */
function styles(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], variant !== 'ghost' && sizes[size], className);
}

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  /** Renders a plain <a> instead of next/link — for mailto:, tel:, wa.me. */
  external?: boolean;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  if ('href' in props && props.href) {
    const {
      children,
      variant = 'primary',
      size = 'md',
      className,
      href,
      external,
    } = props;
    const classes = styles(variant, size, className);

    // mailto:/tel:/https: targets bypass the client router.
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith('http')
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    children,
    variant = 'primary',
    size = 'md',
    className,
    ...rest
  } = props as ButtonAsButton;

  return (
    <button className={styles(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
