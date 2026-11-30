import { SITE_INFO } from '../data/hotelData';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        onNavigate={onNavigate}
      />

      <header className="space-y-2 pb-6 border-b border-[#DCE4E6]">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#11242B]">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-[#4A636C]">
          SIERA BEACH HOTEL · {SITE_INFO.address}
        </p>
      </header>

      <article className="space-y-6 text-sm sm:text-base text-[#2B4B55] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            1. Information You Share During Booking Enquiries
          </h2>
          <p>
            When you prepare a booking enquiry on this website, we ask for your guest name, preferred check-in and check-out dates, adult and child guest counts, chosen room category, and any optional special requests. Submitting an enquiry opens a pre-filled WhatsApp Booking message so you can communicate directly with our reservation desk.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            2. Live Chat & Direct Communication
          </h2>
          <p>
            This website integrates Tawk.to live chat to assist visitors with room availability questions and local travel information. Any details voluntarily entered into live chat, sent via WhatsApp Booking, or emailed to{' '}
            <a href={SITE_INFO.emailHref} className="text-[#0B6E75] underline">
              {SITE_INFO.email}
            </a>{' '}
            are used solely to respond to your reservation or guest support request.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            3. Third-Party Links & Maps
          </h2>
          <p>
            Our website contains outbound links to Google Maps directions for the property and nearby Visakhapatnam attractions, as well as WhatsApp for direct booking communication. Once you leave our website, the privacy practices of those third-party platforms apply.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            4. Contact for Privacy Questions
          </h2>
          <p>
            For questions regarding guest enquiry data or updates, contact our Reservation Front Desk at{' '}
            <a href={SITE_INFO.frontDeskTel} className="text-[#0B6E75] underline">
              {SITE_INFO.frontDeskDisplay}
            </a>{' '}
            or email{' '}
            <a href={SITE_INFO.emailHref} className="text-[#0B6E75] underline">
              {SITE_INFO.email}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
