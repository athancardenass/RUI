import { Link } from 'react-router';
import { Plus } from 'lucide-react';
import { site } from '../config/site.ts';
import { normalizeHandle, orderLinks, profileLinks, type Platform } from '../lib/order.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../components/ui/BrandIcons.tsx';
import { Tape } from '../components/journal/Tape.tsx';

const FAQ = [
  {
    q: 'How do I order?',
    a: 'Open any product, choose a variation and tap Messenger, Instagram or Facebook. Your order message is written for you. Send it and we take it from there in the chat.',
  },
  {
    q: 'How do I pay?',
    a: 'Payment is arranged in the chat once your order is confirmed. This website never asks for card numbers or any payment details.',
  },
  {
    q: 'Do you deliver?',
    a: 'Delivery options and rates are confirmed in the chat, based on where you are.',
  },
  {
    q: 'Is my wishlist saved?',
    a: 'It is saved in this browser on this device. There is no account, so it will not appear on another phone or computer.',
  },
];

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description: `Message ${site.name} on Messenger, Instagram or Facebook.`,
  });
  const hello = orderLinks(site.social, `${site.orderGreeting} I have a question.`);
  const profiles = profileLinks(site.social);
  const handle = (p: Platform) => {
    const value = p === 'messenger' ? normalizeHandle(site.social.messenger) || normalizeHandle(site.social.facebook) : normalizeHandle(site.social[p]);
    return value ? (p === 'instagram' ? `@${value}` : value) : '';
  };

  const channels: {
    key: Platform;
    href: string;
    action: string;
    note: string;
    primary?: boolean;
  }[] = [
    {
      key: 'messenger',
      href: hello.messenger.href,
      action: 'Message us',
      note: 'Best for orders. Your first message can be filled in for you.',
      primary: true,
    },
    {
      key: 'instagram',
      href: profiles.instagram.href,
      action: 'Open Instagram',
      note: 'Send a DM, or follow along for new pieces.',
    },
    {
      key: 'facebook',
      href: profiles.facebook.href,
      action: 'Visit our Page',
      note: 'Message the Page, or leave a comment.',
    },
  ];
  const faq = site.demoMode
    ? [
        ...FAQ,
        {
          q: 'Are these products real?',
          a: 'The stickers are. The other products, their prices and photos are samples for now.',
        },
      ]
    : FAQ;

  return (
    <>
      <PageBanner title="Say hello" lead="The quickest way to reach us is a message. Pick the app you already use." />

      <section aria-label="Message us" className="page">
        <ul className="divide-y divide-cut border-y border-cut">
          {channels.map((c) => {
            const Icon = PLATFORM_ICON[c.key];
            return (
              <li key={c.key} className="grid gap-4 py-7 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-8">
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-ivory shadow-sticker ring-[3px] ring-ivory">
                  <Icon width={26} height={26} />
                </span>
                <div>
                  <h2 className="font-display text-title">{PLATFORM_NAME[c.key]}</h2>
                  {handle(c.key) && <p className="mt-1 font-semibold">{handle(c.key)}</p>}
                  <p className="mt-1 text-ink-2">{c.note}</p>
                </div>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={`btn justify-self-start ${c.primary ? 'btn-primary' : ''}`}>
                  {c.action}
                  <span className="sr-only"> on {PLATFORM_NAME[c.key]} (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
        {(site.contact.email || site.contact.location || site.contact.replyTime) && (
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {site.contact.email && (
              <div>
                <dt className="text-sm text-ink-2">Email</dt>
                <dd>
                  <a href={`mailto:${site.contact.email}`} className="text-link inline-flex min-h-11 items-center">
                    {site.contact.email}
                  </a>
                </dd>
              </div>
            )}
            {site.contact.location && (
              <div>
                <dt className="text-sm text-ink-2">Based in</dt>
                <dd>{site.contact.location}</dd>
              </div>
            )}
            {site.contact.replyTime && (
              <div>
                <dt className="text-sm text-ink-2">Replies</dt>
                <dd>{site.contact.replyTime}</dd>
              </div>
            )}
          </dl>
        )}
        {site.demoMode && <p className="mt-6 max-w-[70ch] text-sm text-ink-2">Preview: the shop’s accounts are not connected yet, so these buttons open each app’s home page.</p>}
      </section>

      {/* The answers are a page of the journal, taped to the desk. */}
      <section aria-labelledby="faq-title" className="page py-[var(--spacing-section)]">
        <div className="paper pages relative grid gap-x-10 gap-y-6 px-[clamp(1.25rem,5.2vw,4.75rem)] py-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12">
        <Tape print="candy" className="absolute -top-3.5 left-[9%] h-7 w-32 -rotate-3" />
        <h2 id="faq-title" className="text-section lg:col-span-4">
          Notes in the margin
        </h2>
        <div className="lg:col-span-8">
          <div className="divide-y divide-dashed divide-cut border-y border-dashed border-cut">
            {faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 font-display text-[1.375rem] marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-butter shadow-sticker ring-[3px] ring-ivory transition-transform duration-300 group-open:rotate-45"
                  >
                    <Plus size={18} />
                  </span>
                </summary>
                <p className="max-w-[60ch] pb-6 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="font-display text-title">Rather browse first?</p>
            <Link to="/shop" viewTransition className="btn btn-primary">
              Browse the catalog
            </Link>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}
