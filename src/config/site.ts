/**
 * RÜI site configuration. Every brand, contact and social setting lives here.
 *
 * Values marked PLACEHOLDER must be replaced before launch. See LAUNCH-CHECKLIST.md.
 * Colors and fonts live in src/index.css (the @theme block), not here.
 */
export const site = {
  name: 'RÜI',
  /** Plain-ASCII spelling, used where the umlaut may not survive (file names, handles). */
  asciiName: 'RUI',
  tagline: 'Die-cut stickers',
  description: 'RÜI die-cut stickers. Browse the stickers, pick three for ₱65, save favorites and order in a message.',

  /** PLACEHOLDER: the live domain, no trailing slash. Used in the sitemap and canonical links. */
  url: 'https://rui-shop.example',

  /**
   * Preview mode. While true, social links point to platform homepages when empty
   * and search engines are asked not to index the preview domain. Set to false at launch.
   */
  demoMode: true,

  currency: { code: 'PHP', locale: 'en-PH' },

  /**
   * PLACEHOLDER: social accounts. Leave a value empty until the account exists;
   * the order buttons then open the platform's home page and say so.
   * Paste a handle ("rui.studio"), an @handle or a full profile URL.
   */
  social: {
    /** Instagram username. DMs open at https://ig.me/m/<username>. */
    instagram: '',
    /** Facebook Page username or ID, as in facebook.com/<page>. */
    facebook: '',
    /** Messenger Page username, as in m.me/<page>. Usually the same as the Facebook Page. Falls back to it when empty. */
    messenger: '',
  },

  /** PLACEHOLDER: shown on the Contact page only when filled in. */
  contact: {
    email: '',
    location: '',
    /** e.g. "We usually reply within a day." Leave empty until the owner confirms. */
    replyTime: '',
  },

  /** First line of every order message. */
  orderGreeting: 'Hi RÜI!',

  /** Announcement bar text when set. Leave empty to hide the bar. */
  announcement: '',
} as const;

export type SiteConfig = typeof site;
