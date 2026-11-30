import { HERO_IMAGE, ROOM_CATEGORIES, SITE_INFO } from '../data/hotelData';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  breadcrumbName: string;
  ogImage?: string;
}

export const STATIC_ROUTES_SEO: Record<string, PageSeoMeta> = {
  '/': {
    path: '/',
    title: 'SIERA BEACH HOTEL | Resort Hotel in Rushikonda, Visakhapatnam',
    description:
      'Official website of SIERA BEACH HOTEL on Beach Rd near IT SEZ, Pedda Rushikonda, Visakhapatnam. View rooms, pool & breakfast amenities, nearby beaches, and WhatsApp booking enquiries.',
    breadcrumbName: 'Home',
    ogImage: HERO_IMAGE,
  },
  '/about': {
    path: '/about',
    title: 'About SIERA BEACH HOTEL | Rushikonda Coastal Stay, Visakhapatnam',
    description:
      'Discover the coastal location and Rushikonda holiday experience at SIERA BEACH HOTEL, steps from IT SEZ and minutes from Rushikonda Beach in Visakhapatnam.',
    breadcrumbName: 'About the Hotel',
    ogImage: HERO_IMAGE,
  },
  '/rooms': {
    path: '/rooms',
    title: 'Rooms & Suites Tariff | SIERA BEACH HOTEL Rushikonda, Vizag',
    description:
      'Compare published room tariffs from ₹5,000/night at SIERA BEACH HOTEL Rushikonda: Non-AC, AC Deluxe, AC Double, AC Family, AC Suites & Private Pool Loft Suites.',
    breadcrumbName: 'Rooms & Suites',
    ogImage: '/images/rooms/loft-1.jpg',
  },
  '/gallery': {
    path: '/gallery',
    title: 'Photo Gallery | SIERA BEACH HOTEL Rushikonda, Visakhapatnam',
    description:
      'Explore photos of SIERA BEACH HOTEL rooms, private cottages, swimming pool courtyard, coastal dining, and nearby Rushikonda & Visakhapatnam landmarks.',
    breadcrumbName: 'Gallery',
    ogImage: HERO_IMAGE,
  },
  '/amenities': {
    path: '/amenities',
    title: 'Amenities & Facilities | SIERA BEACH HOTEL Rushikonda, Vizag',
    description:
      'Verified resort facilities at SIERA BEACH HOTEL in Rushikonda: outdoor swimming pool, free on-site parking, complimentary Wi-Fi, daily breakfast, and private cottages.',
    breadcrumbName: 'Amenities & Facilities',
    ogImage: '/src/assets/images/resort_pool_courtyard_1796015572473.jpg',
  },
  '/attractions': {
    path: '/attractions',
    title: '12 Nearby Attractions in Vizag | SIERA BEACH HOTEL Rushikonda',
    description:
      'Explore Rushikonda Beach, Thotlakonda Monastery, Kailasagiri, INS Kursura Submarine Museum, RK Beach, ISKCON & more near SIERA BEACH HOTEL Visakhapatnam.',
    breadcrumbName: 'Nearby Attractions',
    ogImage: '/src/assets/images/rushikonda_beach_coastline_1796015572637.jpg',
  },
  '/activities': {
    path: '/activities',
    title: 'Activities & Coastal Experiences | SIERA BEACH HOTEL Rushikonda',
    description:
      'Plan beach walks, sunrise viewing, heritage photography, temple visits, and nearby Rushikonda water recreation around SIERA BEACH HOTEL Visakhapatnam.',
    breadcrumbName: 'Activities & Experiences',
    ogImage: '/src/assets/images/vizag_coastal_drive_1796015575030.jpg',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact & Booking Enquiry | SIERA BEACH HOTEL Rushikonda, Vizag',
    description:
      'Contact SIERA BEACH HOTEL at Beach Rd, Pedda Rushikonda, Visakhapatnam via WhatsApp Booking, Front Desk phone, email, or interactive directions map.',
    breadcrumbName: 'Contact Us',
    ogImage: HERO_IMAGE,
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | SIERA BEACH HOTEL Rushikonda, Visakhapatnam',
    description:
      'Read how SIERA BEACH HOTEL handles guest booking enquiries, live chat support, and personal contact information.',
    breadcrumbName: 'Privacy Policy',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | SIERA BEACH HOTEL Rushikonda, Visakhapatnam',
    description:
      'Review reservation guidelines, advance payment confirmation terms, and booking policies for SIERA BEACH HOTEL, Rushikonda.',
    breadcrumbName: 'Terms & Conditions',
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function resolveHttpsOrigin(rawOrigin?: string): string {
  if (!rawOrigin || rawOrigin.includes('localhost') || rawOrigin.includes('127.0.0.1')) {
    return rawOrigin ? rawOrigin.replace(/^http:/, 'https:') : SITE_INFO.canonicalDomainPlaceholder;
  }
  return rawOrigin.replace(/^http:/, 'https:').replace(/\/$/, '');
}

export function getSeoForPath(pathname: string): PageSeoMeta {
  const clean = normalizePathname(pathname);
  if (STATIC_ROUTES_SEO[clean]) {
    return STATIC_ROUTES_SEO[clean];
  }
  if (clean.startsWith('/rooms/')) {
    const slug = clean.replace('/rooms/', '');
    const room = ROOM_CATEGORIES.find((r) => r.slug === slug);
    if (room) {
      return {
        path: `/rooms/${room.slug}`,
        title: `${room.name} (${room.priceLabel}) | SIERA BEACH HOTEL Rushikonda`,
        description: `${room.name} for ${room.occupancy} at SIERA BEACH HOTEL, Rushikonda, Visakhapatnam. ${room.shortDescription}`,
        breadcrumbName: room.name,
        ogImage: room.images[0],
      };
    }
  }
  return STATIC_ROUTES_SEO['/'];
}

export function buildHotelJsonLd(origin: string) {
  const baseUrl = resolveHttpsOrigin(origin);
  return {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LodgingBusiness'],
    name: SITE_INFO.hotelName,
    description:
      'Resort hotel located on Beach Rd near IT SEZ, Pedda Rushikonda, Visakhapatnam, offering rooms and suites, swimming pool, complimentary Wi-Fi, parking, and breakfast.',
    url: baseUrl,
    telephone: SITE_INFO.frontDeskDisplay,
    email: SITE_INFO.email,
    image: `${baseUrl}${HERO_IMAGE}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Beach Rd, near IT SEZ, Pedda Rushikonda',
      addressLocality: 'Rushikonda, Visakhapatnam',
      addressRegion: 'Andhra Pradesh',
      postalCode: '530045',
      addressCountry: 'IN',
    },
    hasMap: SITE_INFO.mapsUrl,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.2',
      bestRating: '5',
      ratingCount: '1100',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Breakfast', value: true },
    ],
    priceRange: '₹5,000 - ₹25,000',
  };
}

export function buildBreadcrumbJsonLd(pathname: string, origin: string) {
  const baseUrl = resolveHttpsOrigin(origin);
  const clean = normalizePathname(pathname);
  const items: Array<{ name: string; item: string }> = [{ name: 'Home', item: `${baseUrl}/` }];

  if (clean.startsWith('/rooms/')) {
    items.push({ name: 'Rooms & Suites', item: `${baseUrl}/rooms` });
    const seo = getSeoForPath(clean);
    items.push({ name: seo.breadcrumbName, item: `${baseUrl}${clean}` });
  } else if (clean !== '/') {
    const seo = getSeoForPath(clean);
    items.push({ name: seo.breadcrumbName, item: `${baseUrl}${clean}` });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function getAllCanonicalPaths(): string[] {
  const staticPaths = Object.keys(STATIC_ROUTES_SEO);
  const roomPaths = ROOM_CATEGORIES.map((r) => `/rooms/${r.slug}`);
  return [...staticPaths, ...roomPaths];
}

export function buildSitemapXml(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const paths = getAllCanonicalPaths();
  const urls = paths
    .map((p) => {
      const priority = p === '/' ? '1.0' : p.startsWith('/rooms') ? '0.9' : '0.8';
      return `  <url>\n    <loc>${cleanBase}${p}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobotsTxt(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${cleanBase}/sitemap.xml\n`;
}
