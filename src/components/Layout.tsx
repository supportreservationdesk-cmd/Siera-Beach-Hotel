import { ReactNode, useEffect, useState } from 'react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { SITE_INFO } from '../data/hotelData';
import { buildWhatsAppBookingUrl } from '../utils/booking';
import { SieraLogo } from './SieraLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

const PRIMARY_NAV = [
  { label: 'Rooms', path: '/rooms' },
  { label: 'Amenities', path: '/amenities' },
  { label: 'Attractions', path: '/attractions' },
  { label: 'Activities', path: '/activities' },
  { label: 'Gallery', path: '/gallery' },
];

const ALL_PAGES_NAV = [
  { label: 'Home', path: '/' },
  { label: 'About the Hotel', path: '/about' },
  { label: 'Rooms & Suites', path: '/rooms' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Amenities & Facilities', path: '/amenities' },
  { label: 'Nearby Attractions', path: '/attractions' },
  { label: 'Activities & Experiences', path: '/activities' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFloatingWa, setShowFloatingWa] = useState(false);
  const whatsappUrl = buildWhatsAppBookingUrl();

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingWa(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFA] text-[#11242B]">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-14 lg:h-16 bg-white/95 backdrop-blur-md border-b border-[#E2EAEC]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark & Emblem */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            aria-label="SIERA BEACH HOTEL Home"
            className="whitespace-nowrap shrink-0"
          >
            <SieraLogo variant="compact" tone="dark" />
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3D5760]">
            {PRIMARY_NAV.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/rooms' && currentPath.startsWith('/rooms/'));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#0B6E75] border-[#0B6E75] font-semibold'
                      : 'border-transparent hover:text-[#11242B] hover:border-[#BFD0D5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action on desktop + mobile drawer button */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#0B6E75] hover:bg-[#08545A] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#DCE4E6] text-[#11242B] hover:bg-[#F2F6F7] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 bottom-14 z-30 bg-white overflow-y-auto border-b border-[#DCE4E6]">
          <nav aria-label="Mobile menu" className="px-4 py-5 space-y-1">
            {ALL_PAGES_NAV.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/rooms' && currentPath.startsWith('/rooms/'));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#ECF6F7] text-[#0B6E75] font-semibold'
                      : 'text-[#2B4B55] hover:bg-[#F4F7F8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-4 mt-4 border-t border-[#E6ECEE] space-y-2.5 px-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B6E75] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <a
                href={SITE_INFO.frontDeskTel}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE4E6] text-[#11242B] text-sm font-medium inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#0B6E75]" aria-hidden="true" />
                <span>Front Desk: {SITE_INFO.frontDeskDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-16 md:pb-0">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0F2933] text-[#E6EFF1] mt-16 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <div className="space-y-3">
              <SieraLogo variant="full" tone="light" />
              <p className="text-xs text-[#B7CBD1] leading-relaxed">
                {SITE_INFO.category} · Rated {SITE_INFO.googleRating}/5 on Google (approx. {SITE_INFO.googleReviewCountApprox} reviews)
              </p>
              <p className="text-xs text-[#B7CBD1] leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#6EC8CE] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </p>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-medium text-[#7FD6DC] hover:text-white underline underline-offset-4"
              >
                View Location on Google Maps
              </a>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white mb-3">Explore the Hotel</h2>
              <ul className="space-y-2 text-xs text-[#C7D7DC]">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About the Hotel', path: '/about' },
                  { label: 'Rooms & Suites', path: '/rooms' },
                  { label: 'Amenities & Facilities', path: '/amenities' },
                  { label: 'Photo Gallery', path: '/gallery' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.path);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white mb-3">Rushikonda & Vizag</h2>
              <ul className="space-y-2 text-xs text-[#C7D7DC]">
                {[
                  { label: 'Nearby Attractions (12)', path: '/attractions' },
                  { label: 'Activities & Experiences', path: '/activities' },
                  { label: 'Contact & Directions', path: '/contact' },
                  { label: 'Privacy Policy', path: '/privacy-policy' },
                  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.path);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-white">Reservations & Help</h2>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#0B6E75] hover:bg-[#0D838C] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <div className="space-y-2 pt-1 text-xs text-[#C7D7DC]">
                <a
                  href={SITE_INFO.frontDeskTel}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#6EC8CE] shrink-0" aria-hidden="true" />
                  <span>Front Desk: {SITE_INFO.frontDeskDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="flex items-center gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#6EC8CE] shrink-0" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9DB6BE]">
            <p>© {new Date().getFullYear()} SIERA BEACH HOTEL, Rushikonda, Visakhapatnam.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="/sitemap.xml" className="hover:text-white transition-colors">
                Sitemap
              </a>
              <a href="/robots.txt" className="hover:text-white transition-colors">
                Robots.txt
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Booking Button (visible once scrolled past hero/top booking card) */}
      {showFloatingWa && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex fixed bottom-24 right-6 z-40 items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp Booking</span>
        </a>
      )}

      {/* Sticky Bottom Mobile Booking Bar (56px height, keeping header + bar <= 15% mobile viewport cap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#DCE4E6] px-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="block text-[11px] text-[#4A636C] leading-none">Rooms from</span>
          <span className="block text-sm font-bold text-[#11242B] tabular-nums mt-0.5">₹5,000/ night</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className="min-h-[44px] px-3 rounded-xl border border-[#0B6E75] text-[#0B6E75] text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            Enquire
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3.5 rounded-xl bg-[#0B6E75] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>
    </div>
  );
}
