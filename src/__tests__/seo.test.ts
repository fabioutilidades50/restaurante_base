import { describe, expect, it } from 'vitest';
import { BUSINESS } from '../config/business';
import { buildRestaurantJsonLd } from '../utils/seo';

describe('buildRestaurantJsonLd', () => {
  it('generates valid Schema.org Restaurant JSON-LD from BUSINESS', () => {
    const jsonLd = buildRestaurantJsonLd(BUSINESS);
    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@type']).toBe('Restaurant');
    expect(jsonLd.name).toBe(BUSINESS.brand.name);
    expect(jsonLd.priceRange).toBe('€€€');
    expect(jsonLd.servesCuisine).toEqual(BUSINESS.brand.cuisine);

    const geo = jsonLd.geo as Record<string, unknown>;
    expect(geo.latitude).toBe(BUSINESS.location.lat);
    expect(geo.longitude).toBe(BUSINESS.location.lng);

    const rating = jsonLd.aggregateRating as Record<string, unknown>;
    expect(rating.ratingValue).toBe('4.9');
    expect(rating.reviewCount).toBe(BUSINESS.reviews.totalCount);

    const hours = jsonLd.openingHoursSpecification as Array<Record<string, unknown>>;
    expect(hours.length).toBeGreaterThan(0);
  });
});
