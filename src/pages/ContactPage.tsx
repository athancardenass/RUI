import { ShoppingBag, Truck, Wallet, type LucideIcon } from 'lucide-react';
import { site } from '../config/site.ts';
import { normalizeHandle, orderLinks, profileLinks, type Platform } from '../lib/order.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../components/ui/BrandIcons.tsx';
import { Stick } from '../components/journal/Stick.tsx';
import { Tape, type TapePrint } from '../components/journal/Tape.tsx';
import type { Tone } from '../types/catalog.ts';

// Three short notes, each a scrap of colored paper taped down at its own tilt.
const NOTES: { icon: LucideIcon; title: string; line: string; tone: Exclude<Tone, 'ivory'>; tilt: number; print: TapePrint }[] = [
  { icon: ShoppingBag, title: 'Order', line: 'Pick a piece, then message us.', tone: 'butter', tilt: -2, print: 'candy' },
  { icon: Wallet, title: 'Pay', line: 'In the chat, never on this site.', tone: 'sage', tilt: 1.5, print: 'dots' },
  { icon: Truck, title: 'Delivery', line: 'We’ll sort it out in the chat.', tone: 'peach', tilt: -1, print: 'check' },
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

  const channels: { key: Platform; href: string; primary?: boolean }[] = [
    { key: 'messenger', href: hello.messenger.href, primary: true },
    { key: 'instagram', href: profiles.instagram.href },
    { key: 'facebook', href: profiles.facebook.href },
  ];

  return (
    <>
      <PageBanner title="Say hi" />

      <section aria-label="Message us" className="page">
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6">
          {channels.map((c) => {
            const Icon = PLATFORM_ICON[c.key];
            return (
              <li key={c.key}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={`btn min-h-16 w-full justify-start gap-3.5 px-5 py-3 sm:min-h-48 sm:flex-col sm:justify-center sm:gap-2 sm:py-8 ${c.primary ? 'btn-primary' : ''}`}>
                  <Icon className="size-6 shrink-0 sm:size-[34px]" />
                  <span className="font-display text-[1.375rem] leading-tight sm:text-[1.625rem]">{PLATFORM_NAME[c.key]}</span>
                  {handle(c.key) && <span className="ml-auto text-sm font-normal sm:ml-0 sm:text-base">{handle(c.key)}</span>}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
        {site.demoMode && <p className="mt-6 text-sm text-ink-2">Preview: the chats aren’t connected yet.</p>}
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
      </section>

      {/* The notes are a page of the journal, taped to the desk. */}
      <section aria-labelledby="good-title" className="page py-[var(--spacing-section)]">
        <h2 id="good-title" className="sr-only">
          Good to know
        </h2>
        <div className="paper pages relative px-4 py-6 sm:px-[clamp(1.25rem,4vw,3.5rem)] sm:py-[clamp(2rem,4vw,3.5rem)]">
          <Tape print="stripes" className="absolute -top-3.5 left-[calc(34%-4rem)] h-7 w-32 -rotate-3 max-sm:hidden" />
          <ul className="grid gap-5 sm:grid-cols-3 sm:gap-[clamp(1.25rem,3vw,2.5rem)]">
            {NOTES.map(({ icon: Icon, title, line, tone, tilt, print }, i) => (
              <li key={title}>
                <Stick delay={i * 0.08} tilt={tilt} className="relative">
                  <div className={`flex items-center gap-4 rounded-md px-5 py-4 sm:aspect-square sm:flex-col sm:items-stretch sm:justify-center sm:gap-3 sm:p-7 tone-${tone}`}>
                    <Icon strokeWidth={1.75} aria-hidden="true" className="size-8 shrink-0 sm:size-11" />
                    <div className="min-w-0">
                      <h3 className="text-title sm:mt-2 sm:text-[clamp(1.75rem,1.2vw+1.25rem,2.25rem)]">{title}</h3>
                      <p className="mt-0.5 text-base sm:mt-3 sm:max-w-[18ch] sm:text-lg">{line}</p>
                    </div>
                  </div>
                  <Tape print={print} delay={0.3 + i * 0.08} className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-3 sm:w-[44%]" />
                </Stick>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
