import type { BusinessConfig } from '../types/business';

export function buildRestaurantJsonLd(business: BusinessConfig): Record<string, unknown> {
  const openingHoursSpecification = business.hours.schedule
    .filter((day) => !day.closed && day.shifts.length > 0)
    .flatMap((day) =>
      day.shifts.map((shift) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${day.schemaDay}`,
        opens: shift.open,
        closes: shift.close,
      })),
    );

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: business.brand.name,
    description: business.seo['/'].description,
    image: business.brand.ogImage,
    url: business.brand.siteUrl,
    telephone: business.contact.phoneDisplay,
    email: business.contact.email,
    priceRange: business.brand.priceRange,
    servesCuisine: business.brand.cuisine,
    acceptsReservations: true,
    hasMenu: `${business.brand.siteUrl}/carta`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.location.street,
      addressLocality: business.location.city,
      addressRegion: business.location.region,
      postalCode: business.location.postalCode,
      addressCountry: business.location.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.location.lat,
      longitude: business.location.lng,
    },
    openingHoursSpecification,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: business.reviews.score,
      reviewCount: business.reviews.totalCount,
      bestRating: '5',
    },
  };
}
