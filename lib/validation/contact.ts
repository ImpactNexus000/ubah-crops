import { z } from 'zod';
import { products } from '@/data/products';

/**
 * Shared between the client form and the server action — the server re-validates
 * with this same schema rather than trusting anything the browser sends.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(100, 'That name is too long.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .max(30, 'That phone number is too long.')
    .optional()
    .or(z.literal('')),
  company: z
    .string()
    .trim()
    .max(120, 'That organisation name is too long.')
    .optional()
    .or(z.literal('')),
  /** Product slug, or 'general' for a non-product inquiry. */
  product: z.string().optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little more — at least 10 characters.')
    .max(2000, 'Please keep your message under 2000 characters.'),
  /**
   * Honeypot. Hidden from real users; bots fill every field they find, so a
   * non-empty value marks the submission as spam.
   *
   * Deliberately NOT constrained to an empty string. A `.max(0)` here would
   * reject the submission at validation time, which (a) tells a bot exactly
   * what to fix and (b) traps any real user whose browser autofills the hidden
   * field behind a validation error on a field they cannot see. The server
   * action inspects this value instead and silently discards spam.
   */
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const productOptions = [
  { value: 'general', label: 'General inquiry' },
  ...products.map((product) => ({
    value: product.slug,
    label: product.name,
  })),
];

/** True when `?product=` on the contact URL names a real product. */
export function isValidProductSlug(slug: string | undefined): boolean {
  if (!slug) return false;
  return productOptions.some((option) => option.value === slug);
}
