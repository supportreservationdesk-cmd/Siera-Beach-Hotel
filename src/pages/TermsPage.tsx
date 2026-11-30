import { RESERVATION_GUIDELINES, SITE_INFO } from '../data/hotelData';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
        onNavigate={onNavigate}
      />

      <header className="space-y-2 pb-6 border-b border-[#DCE4E6]">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#11242B]">
          Terms & Conditions
        </h1>
        <p className="text-xs sm:text-sm text-[#4A636C]">
          SIERA BEACH HOTEL · Rushikonda, Visakhapatnam, Andhra Pradesh 530045
        </p>
      </header>

      <article className="space-y-6 text-sm sm:text-base text-[#2B4B55] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            1. Reservation & Confirmation Policy
          </h2>
          <ul className="list-disc list-inside space-y-1.5">
            <li>{RESERVATION_GUIDELINES[0]}</li>
            <li>{RESERVATION_GUIDELINES[1]}</li>
            <li>
              Submitting an enquiry form or initiating a WhatsApp Booking chat does not constitute a confirmed reservation until availability is verified and advance payment instructions are completed with the hotel.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            2. Published Room Tariffs & Taxes
          </h2>
          <p>
            Room tariffs displayed on this website correspond to our published category rate card. Where indicated as &ldquo;+ Tax/ night&rdquo;, applicable GST and government levies are added at billing. Rates and seasonal availability remain subject to confirmation by the Reservation Front Desk at the time of booking.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            3. Check-in, Identification & Property Conduct
          </h2>
          <p>
            [CHECK-IN & ID POLICY PLACEHOLDER: All guests must present valid government-issued photo identification upon arrival in accordance with local regulations. Confirm exact check-in/check-out hours and cancellation/rescheduling terms directly with the hotel prior to advance payment.]
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            4. Nearby Third-Party Activities
          </h2>
          <p>
            Sightseeing landmarks, parks, temples, and beach water recreation along Rushikonda Beach and Visakhapatnam are operated by independent public bodies or licensed local operators. SIERA BEACH HOTEL is not responsible for third-party operator schedules, weather closures, or external ticketing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#11242B]">
            5. Reservation Desk Contact
          </h2>
          <p>
            For booking clarifications, contact our Front Desk at{' '}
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
