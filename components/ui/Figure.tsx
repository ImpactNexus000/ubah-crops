import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  /**
   * Path under /public. When omitted, a branded placeholder panel renders in
   * its place — so swapping in real photography later is a one-prop change
   * rather than a layout rebuild.
   */
  src?: string;
  /** Required whether or not the photo exists yet. */
  alt: string;
  /** Shown inside the placeholder panel: what photo belongs here. */
  needs?: string;
  /** Tailwind aspect-ratio class, e.g. "aspect-[4/5]". */
  aspect?: string;
  /** True for above-the-fold images only (the hero). */
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Every image slot on the site goes through here. Real photography does not
 * exist yet (audit: all current imagery is stock/AI and actively undermines the
 * brand), so an unfilled slot renders as a deliberate brand panel instead of a
 * broken image or a placeholder stock photo.
 */
export function Figure({
  src,
  alt,
  needs,
  aspect = 'aspect-[4/3]',
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className,
}: Props) {
  if (src) {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-card bg-forest-50',
          aspect,
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'relative flex items-center justify-center overflow-hidden rounded-card',
        'bg-forest text-cream',
        aspect,
        className
      )}
    >
      {/* Layered gradients read as a designed panel, not a missing asset. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 85% 10%, rgba(184,114,47,0.55) 0%, transparent 55%), radial-gradient(100% 80% at 0% 100%, rgba(27,74,42,0.9) 0%, transparent 60%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, #FAF7F1 0px, #FAF7F1 1px, transparent 1px, transparent 11px)',
        }}
      />

      <div className="relative px-8 text-center">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto text-cream/55"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m21 15-4.5-4.5L7 20" />
        </svg>
        {needs && (
          <p className="mt-4 font-body text-xs uppercase tracking-[0.16em] text-cream/60">
            {needs}
          </p>
        )}
      </div>
    </div>
  );
}
