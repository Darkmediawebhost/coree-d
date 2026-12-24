import { arContent } from './ar';
import { enContent } from './en';
import type { Locale, SiteContent } from './types';

export * from './types';

export function getContent(locale: Locale): SiteContent {
  return locale === 'ar' ? arContent : enContent;
}
