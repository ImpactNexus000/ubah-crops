import Link from 'next/link';
import { contact, footerLinks, siteConfig } from '@/data/site-config';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-auto bg-forest text-cream/75">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-heading text-xl font-semibold text-cream">
            Ubah Crops<span className="text-ochre">.</span>
          </p>
          <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed">
            Nigerian-owned agro-processing across {siteConfig.states.join(', ')}
            {' '}— turning raw crops into products the market actually needs.
          </p>
        </div>

        <div>
          <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Company
          </h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {footerLinks.company.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-ochre"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Products
          </h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {footerLinks.products.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-ochre"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Get in Touch
          </h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="transition-colors hover:text-ochre"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.phoneNG.href}
                className="transition-colors hover:text-ochre"
              >
                {contact.phoneNG.display}{' '}
                <span className="text-cream/50">(NG)</span>
              </a>
            </li>
            <li>
              <a
                href={contact.phoneUK.href}
                className="transition-colors hover:text-ochre"
              >
                {contact.phoneUK.display}{' '}
                <span className="text-cream/50">(UK)</span>
              </a>
            </li>
            <li>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-ochre transition-colors hover:text-cream"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.5 9.5 0 0 1-4.83-1.32l-.35-.2-3.59.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.06c0-5.23 4.27-9.5 9.51-9.5 2.54 0 4.92.99 6.71 2.79a9.44 9.44 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5zM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .18 5.32.17 11.87c0 2.09.55 4.13 1.59 5.93L.07 24l6.34-1.66a11.86 11.86 0 0 0 5.63 1.44h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.24-6.15-3.48-8.4z" />
                </svg>
                Chat on WhatsApp
              </a>
            </li>
          </ul>

          {contact.offices.map((office) => (
            <address key={office.label} className="mt-6 not-italic">
              <p className="text-xs font-semibold uppercase tracking-wider text-cream/50">
                {office.label}
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed">
                {office.lines.join(', ')}
              </p>
            </address>
          ))}
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-cream/50">
            Registered in England &amp; Wales &middot; Operating in Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
