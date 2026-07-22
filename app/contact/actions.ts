'use server';

import { contactSchema, type ContactFormValues } from '@/lib/validation/contact';

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: 'validation' | 'delivery' };

/**
 * ── DELIVERY IS NOT WIRED UP YET ──────────────────────────────────────────
 * Replace the body of `deliverInquiry` with a real transport (Resend, Postmark,
 * SendGrid, a CRM webhook) and set CONTACT_INBOX in the environment.
 *
 * Until then this deliberately THROWS in production instead of returning
 * success. A stub that quietly resolves would show buyers a "thank you"
 * message while their inquiry goes nowhere — the failure mode is invisible and
 * costs real orders. Failing loudly makes the form surface its email and
 * WhatsApp fallback instead, so the buyer still reaches you.
 *
 * In development it logs to the server console so the form can be exercised
 * end to end.
 * ──────────────────────────────────────────────────────────────────────────
 */
async function deliverInquiry(values: ContactFormValues): Promise<void> {
  const inbox = process.env.CONTACT_INBOX;

  if (!inbox) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'Contact form delivery is not configured: set CONTACT_INBOX and ' +
          'implement deliverInquiry() in app/contact/actions.ts.'
      );
    }

    console.info('[contact] inquiry received (dev — not delivered):', {
      name: values.name,
      email: values.email,
      phone: values.phone || '—',
      company: values.company || '—',
      product: values.product || 'general',
      message: values.message,
    });
    return;
  }

  // TODO: send to `inbox` here. Example shape:
  //
  //   await resend.emails.send({
  //     from: 'website@ubahcrops.com',
  //     to: inbox,
  //     replyTo: values.email,
  //     subject: `Website inquiry — ${values.product || 'general'}`,
  //     text: formatInquiry(values),
  //   });
  throw new Error(
    'CONTACT_INBOX is set but deliverInquiry() has no transport implemented.'
  );
}

export async function submitContactInquiry(
  input: unknown
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, reason: 'validation' };
  }

  // Honeypot tripped — report success so the bot doesn't retry, but send nothing.
  if (parsed.data.website) {
    return { ok: true };
  }

  try {
    await deliverInquiry(parsed.data);
    return { ok: true };
  } catch (error) {
    console.error('[contact] delivery failed:', error);
    return { ok: false, reason: 'delivery' };
  }
}
