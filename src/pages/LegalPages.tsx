import React from 'react';
import { COMPANY } from '../data/company';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-steel-50 py-12 ltr-keep">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-3xl border border-steel-200 bg-white p-8 shadow-industrial sm:p-10">
          <h1 className="font-display text-3xl font-extrabold text-navy">Privacy Policy</h1>
          <div className="mt-4 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
            <strong>Draft Notice:</strong> Rack Storage Solutions has not published an official
            privacy policy online yet. This summary describes how this website handles browser
            storage and WhatsApp messages, and should be reviewed by {COMPANY.name} before final
            production launch.
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-steel-700">
            <section>
              <h2 className="font-bold text-navy">What this website collects</h2>
              <p className="mt-1">
                Your selected language preference, active 3D rack configuration, and quotation
                order list are stored locally in your browser&apos;s <code>localStorage</code> so
                your work is preserved across reloads and language switches. This website does not
                run hidden tracking databases or payment processors.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">When you message us on WhatsApp</h2>
              <p className="mt-1">
                When you click &ldquo;Send Order on WhatsApp&rdquo;, your configured rack
                specifications and contact details (name, phone number, city, installation
                preference, and notes) are formatted into a WhatsApp message addressed to{' '}
                <strong>{COMPANY.phoneDisplay}</strong>. Nothing is transmitted until you confirm
                and press Send inside WhatsApp.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">Other services</h2>
              <p className="mt-1">
                This site loads typography from Google Fonts (Archivo, Inter, Noto Nastaliq Urdu)
                and opens WhatsApp links via <code>wa.me</code>.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">Questions</h2>
              <p className="mt-1">
                Contact {COMPANY.name} at{' '}
                <a href={`mailto:${COMPANY.email}`} className="font-semibold text-safety underline">
                  {COMPANY.email}
                </a>{' '}
                or call {COMPANY.phoneDisplay}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-steel-50 py-12 ltr-keep">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-3xl border border-steel-200 bg-white p-8 shadow-industrial sm:p-10">
          <h1 className="font-display text-3xl font-extrabold text-navy">Terms &amp; Conditions</h1>
          <div className="mt-4 rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
            <strong>Draft Notice:</strong> No official terms were published online for{' '}
            {COMPANY.name}. Payment, warranty, and return policies must be confirmed directly with
            the company on quotation before finalizing any order.
          </div>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-steel-700">
            <section>
              <h2 className="font-bold text-navy">Prices and quotations</h2>
              <p className="mt-1">
                All products are priced on quotation according to current steel specifications,
                custom dimensions, finish, quantity, and delivery city.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">Custom sizes &amp; 3D visualization</h2>
              <p className="mt-1">
                The 3D Rack Configurator provides an interactive visual and dimensional reference
                in millimetres. Final fabrication tolerances, steel gauges, and load-bearing safety
                ratings are confirmed in writing by {COMPANY.name} on the official quotation.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">Delivery and installation</h2>
              <p className="mt-1">
                Racks are manufactured in Gujranwala and delivered nationwide across Pakistan.
                Delivery schedules and on-site installation terms are agreed upon order
                confirmation.
              </p>
            </section>
            <section>
              <h2 className="font-bold text-navy">Safe use</h2>
              <p className="mt-1">
                Racks must be installed on level floors, anchored where advised, and never loaded
                beyond the official load rating specified by {COMPANY.name} for your quoted unit.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
