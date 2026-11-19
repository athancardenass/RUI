import { Link } from 'react-router';
import { site } from '../../config/site.ts';
import { orderLinks, profileLinks } from '../../lib/order.ts';
import { products } from '../../lib/catalog.ts';
import { Band } from '../layout/Band.tsx';
import { PLATFORM_ICON, PLATFORM_NAME } from '../ui/BrandIcons.tsx';
import { Stick } from '../journal/Stick.tsx';
import { Tape, type TapePrint } from '../journal/Tape.tsx';

export function BrandNote() {
  return (
    <section aria-labelledby="note-title" className="page relative py-[var(--spacing-section-l)]">
      <h2 id="note-title" className="max-w-[22ch] text-[clamp(2.25rem,3.4vw+1rem,4.25rem)] leading-[1.08]">
        {site.name} makes small paper goods for slow mornings, long letters and pages worth keeping.
      </h2>
      <Link to="/about" viewTransition className="text-link mt-8 inline-flex min-h-11 items-center text-lg">
        Read our story
      </Link>
    </section>
  );
}

// Three different kinds of picture (in use, a charm, a tape) rather than one drawing repeated.
const MOSAIC = [
  { slug: 'fruit-stand-sticker-sheet', shot: 2 },
  { slug: 'sleepy-moon-keychain', shot: 0 },
  { slug: 'gingham-picnic-washi-tape', shot: 0 },
];

// Each picture is put down like a print in a journal: its own tilt, its own strip of tape.
const PRINT_TILT = [-3, 2, -2];
const PRINT_TAPE: TapePrint[] = ['dots', 'check', 'candy'];

export function SocialBand() {
  const hello = orderLinks(site.social, `${site.orderGreeting} I have a question.`);
  const profiles = profileLinks(site.social);
  const shots = MOSAIC.flatMap(({ slug, shot }) => {
    const p = products.find((x) => x.slug === slug);
    const img = p?.images[shot] ?? p?.images[0];
    return img ? [img] : [];
  });
  const buttons = [
    { key: 'messenger' as const, href: hello.messenger.href, primary: true },
    { key: 'instagram' as const, href: profiles.instagram.href, primary: false },
    { key: 'facebook' as const, href: profiles.facebook.href, primary: false },
  ];

  return (
    <Band tone="peach" aria-labelledby="social-title" className="mb-[var(--spacing-section)] py-[var(--spacing-section)]">
      <div className="page grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="social-title" className="text-section">
            Say hi in a message
          </h2>
          <p className="mt-5 max-w-[34ch] text-lead">Questions, custom requests or just hello. Every order starts in a chat.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:max-w-[19rem] lg:grid-cols-1">
            {buttons.map(({ key, href, primary }) => {
              const Icon = PLATFORM_ICON[key];
              return (
                <li key={key}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={`btn w-full ${primary ? 'btn-primary' : ''}`}>
                    <Icon />
                    {PLATFORM_NAME[key]}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <a href={profiles.instagram.href} target="_blank" rel="noopener noreferrer" className="group block rounded-card no-underline">
            <div className="grid grid-cols-3 gap-4 pt-3 sm:gap-6">
              {shots.map((img, i) => (
                <Stick key={img.src} delay={i * 0.12} tilt={PRINT_TILT[i % PRINT_TILT.length]} className="relative">
                  <img src={img.src} alt="" width={800} height={1000} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-lg object-cover shadow-sticker ring-[5px] ring-ivory" />
                  <Tape print={PRINT_TAPE[i % PRINT_TAPE.length]} delay={0.45 + i * 0.12} className="absolute -top-3 left-1/2 h-5 w-[48%] -translate-x-1/2 -rotate-3" />
                </Stick>
              ))}
            </div>
            <span className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold">
              <span className="swipe underline decoration-ink/40 decoration-2 underline-offset-4">Follow along on Instagram</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
          {site.demoMode && <p className="text-sm">Sample pictures until the shop’s own posts are connected.</p>}
        </div>
      </div>
    </Band>
  );
}
