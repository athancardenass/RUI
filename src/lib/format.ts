import { site } from '../config/site.ts';

const whole = new Intl.NumberFormat(site.currency.locale, { style: 'currency', currency: site.currency.code, maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat(site.currency.locale, { style: 'currency', currency: site.currency.code, minimumFractionDigits: 2 });

export const formatPrice = (n: number) => (Number.isInteger(n) ? whole : cents).format(n);
