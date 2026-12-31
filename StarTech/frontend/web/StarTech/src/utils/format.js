// Use these for every price and date so both languages look right.
const locale = (lang) => (lang === 'ar' ? 'ar-EG' : 'en-EG');

export function formatPrice(value, lang) {
  return new Intl.NumberFormat(locale(lang), {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value, lang) {
  return new Intl.DateTimeFormat(locale(lang), { dateStyle: 'medium' }).format(new Date(value));
}
