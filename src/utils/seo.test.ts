import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBreadcrumbJsonLd,
  buildHotelJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  getAllCanonicalPaths,
  getSeoForPath,
} from './seo';

test('getSeoForPath resolves static and dynamic room routes cleanly', () => {
  const home = getSeoForPath('/');
  assert.ok(home.title.includes('SIERA BEACH HOTEL'));
  assert.ok(home.description.length >= 100);

  const deluxe = getSeoForPath('/rooms/ac-deluxe-room');
  assert.ok(deluxe.title.includes('AC Deluxe Room'));
  assert.ok(deluxe.title.includes('₹7,500 + Tax/ night'));
});

test('getAllCanonicalPaths includes all 10 static routes and 6 room detail routes', () => {
  const paths = getAllCanonicalPaths();
  assert.equal(paths.length, 16);
  assert.ok(paths.includes('/about'));
  assert.ok(paths.includes('/attractions'));
  assert.ok(paths.includes('/rooms/ac-suites-loft-room'));
});

test('buildSitemapXml generates valid XML with all canonical URLs', () => {
  const xml = buildSitemapXml('https://example.com');
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<loc>https://example.com/rooms/non-ac-room</loc>'));
  assert.ok(xml.includes('<loc>https://example.com/terms-and-conditions</loc>'));
});

test('buildRobotsTxt permits crawling and points to sitemap.xml', () => {
  const robots = buildRobotsTxt('https://example.com');
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Sitemap: https://example.com/sitemap.xml'));
});

test('buildHotelJsonLd and buildBreadcrumbJsonLd produce valid schema structures', () => {
  const hotel = buildHotelJsonLd('https://example.com');
  assert.equal(hotel.name, 'SIERA BEACH HOTEL');
  assert.equal(hotel.address.postalCode, '530045');

  const crumbs = buildBreadcrumbJsonLd('/rooms/ac-family-room', 'https://example.com');
  assert.equal(crumbs.itemListElement.length, 3);
  assert.equal(crumbs.itemListElement[1].name, 'Rooms & Suites');
});
