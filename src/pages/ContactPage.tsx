import { site } from '../config/site.ts';
import { getProduct } from '../lib/catalog.ts';
import { normalizeHandle, orderLinks, profileLinks, type Platform } from '../lib/order.ts';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PLATFORM_ICON, PLATFORM_NAME } from '../components/ui/BrandIcons.tsx';
import { Peel } from '../components/journal/Peel.tsx';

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

  const cat = getProduct('cat-drated-sticker');

  return (
    <div data-desk className="page pb-[var(--spacing-section)] pt-9 sm:pt-12">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-page">Say hi</h1>
          <p className="mt-4 max-w-[38ch] text-lead">Order and pay in the chat.</p>
        </div>
        {cat && (
          <div className="w-44 sm:w-56">
            <Peel src={cat.cutout ?? cat.images[0].src} snug eager loose tilt={-4} className="w-full" />
          </div>
        )}
      </div>

      <ul aria-label="Message us" className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-6">
        {channels.map((c) => {
          const Icon = PLATFORM_ICON[c.key];
          return (
            <li key={c.key}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn min-h-16 w-full justify-start gap-3.5 px-5 py-3 sm:min-h-44 sm:flex-col sm:justify-center sm:gap-2 sm:py-8 ${
                  c.primary ? 'btn-primary' : ''
                }`}
              >
                <Icon className="size-6 shrink-0 sm:size-[34px]" />
                <span className="font-display text-[1.5rem] leading-tight sm:text-[1.875rem]">{PLATFORM_NAME[c.key]}</span>
                {handle(c.key) && <span className="ml-auto text-sm font-medium sm:ml-0 sm:text-base">{handle(c.key)}</span>}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>

      {site.demoMode && <p className="mt-6 text-sm font-medium">Preview: the chats aren’t connected yet.</p>}

      {(site.contact.email || site.contact.location || site.contact.replyTime) && (
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {site.contact.email && (
            <div>
              <dt className="text-sm font-bold">Email</dt>
              <dd>
                <a href={`mailto:${site.contact.email}`} className="text-link inline-flex min-h-11 items-center">
                  {site.contact.email}
                </a>
              </dd>
            </div>
          )}
          {site.contact.location && (
            <div>
              <dt className="text-sm font-bold">Based in</dt>
              <dd>{site.contact.location}</dd>
            </div>
          )}
          {site.contact.replyTime && (
            <div>
              <dt className="text-sm font-bold">Replies</dt>
              <dd>{site.contact.replyTime}</dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );
}
