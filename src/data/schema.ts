// Données structurées (schema.org) pour les moteurs de recherche.
import { site } from '../config/site';
import { href, route, type Lang } from '../i18n/ui';

const abs = (path: string) => new URL(path, import.meta.env.SITE).href;

export const organizationLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': abs(route('home', 'fr')) + '#organisation',
  name: 'Voomenglish Academy',
  alternateName: 'VEA',
  url: abs(route('home', lang)),
  logo: abs(href('images/logo-vea-480.png')),
  image: abs(href('og-image.jpg')),
  telephone: site.phoneLink,
  ...(site.email ? { email: site.email } : {}),
  address: {
    '@type': 'PostalAddress',
    ...(site.address.street ? { streetAddress: site.address.street } : {}),
    addressLocality: `${site.address.district}, ${site.address.city}`,
    addressCountry: 'CI',
  },
  areaServed: { '@type': 'City', name: 'Abidjan' },
  sameAs: Object.values(site.socials).filter(Boolean),
});
