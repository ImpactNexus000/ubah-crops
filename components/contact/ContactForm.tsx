'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitContactInquiry } from '@/app/contact/actions';
import { Button } from '@/components/ui/Button';
import { contact } from '@/data/site-config';
import {
  contactSchema,
  productOptions,
  type ContactFormValues,
} from '@/lib/validation/contact';
import { cn } from '@/lib/utils';

const fieldBase =
  'w-full rounded-card border bg-white px-4 py-3 text-base text-charcoal ' +
  'placeholder:text-charcoal-400 transition-colors focus:border-forest';

export function ContactForm({ initialProduct }: { initialProduct?: string }) {
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      product: initialProduct ?? 'general',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    const result = await submitContactInquiry(values);

    if (result.ok) {
      setStatus('sent');
      reset();
      return;
    }

    setStatus('failed');
  };

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="rounded-card border border-forest/15 bg-forest-50 p-8 text-center"
      >
        <h3 className="font-heading text-2xl font-semibold text-forest">
          Thank you — we&rsquo;ve got your inquiry
        </h3>
        <p className="mx-auto mt-3 max-w-md text-charcoal-600">
          A member of our team will get back to you shortly. If it&rsquo;s
          urgent, WhatsApp is the fastest way to reach us.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={contact.whatsapp.href}>Message us on WhatsApp</Button>
          <Button
            variant="ghost"
            onClick={() => setStatus('idle')}
            type="button"
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {status === 'failed' && (
        <div
          role="alert"
          className="rounded-card border-l-2 border-ochre bg-cream-200 p-4 text-[0.9375rem] text-charcoal-600"
        >
          <p className="font-semibold text-charcoal">
            Sorry — we couldn&rsquo;t send that.
          </p>
          <p className="mt-1">
            Please email us directly at{' '}
            <a
              href={`mailto:${contact.email}`}
              className="font-medium text-ochre underline underline-offset-4"
            >
              {contact.email}
            </a>{' '}
            or{' '}
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ochre underline underline-offset-4"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          required
          error={errors.name?.message}
        >
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={cn(fieldBase, borderFor(!!errors.name))}
            {...register('name')}
          />
        </Field>

        <Field
          label="Email address"
          name="email"
          required
          error={errors.email?.message}
        >
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={cn(fieldBase, borderFor(!!errors.email))}
            {...register('email')}
          />
        </Field>

        <Field label="Phone / WhatsApp" name="phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 …"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={cn(fieldBase, borderFor(!!errors.phone))}
            {...register('phone')}
          />
        </Field>

        <Field
          label="Company / organisation"
          name="company"
          error={errors.company?.message}
        >
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? 'company-error' : undefined}
            className={cn(fieldBase, borderFor(!!errors.company))}
            {...register('company')}
          />
        </Field>
      </div>

      <Field label="Product of interest" name="product">
        {/*
          defaultValue is set on the element as well as in RHF's defaultValues
          so the correct product is selected in the server-rendered HTML, not
          only after hydration — otherwise a buyer arriving from a "Request a
          Quote" button sees "General inquiry" flash first.
        */}
        <select
          id="product"
          defaultValue={initialProduct ?? 'general'}
          className={cn(fieldBase, borderFor(false), 'appearance-none')}
          {...register('product')}
        >
          {productOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Message"
        name="message"
        required
        error={errors.message?.message}
        hint="Quantities, delivery location, and timelines help us quote accurately."
      >
        <textarea
          id="message"
          rows={6}
          placeholder="Tell us what you need…"
          aria-invalid={!!errors.message}
          aria-describedby={
            errors.message ? 'message-error' : 'message-hint'
          }
          className={cn(fieldBase, borderFor(!!errors.message), 'resize-y')}
          {...register('message')}
        />
      </Field>

      {/* Honeypot — hidden from users, catches bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send Inquiry'}
        </Button>
        <p className="text-sm text-charcoal-400">
          We typically reply within one business day.
        </p>
      </div>
    </form>
  );
}

function borderFor(hasError: boolean): string {
  return hasError ? 'border-ochre' : 'border-cream-300';
}

function Field({
  label,
  name,
  required = false,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-forest"
      >
        {label}
        {required && (
          <span className="ml-1 text-ochre" aria-hidden="true">
            *
          </span>
        )}
        {!required && (
          <span className="ml-1.5 font-normal text-charcoal-400">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-sm text-charcoal-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-ochre-700">
          {error}
        </p>
      )}
    </div>
  );
}
