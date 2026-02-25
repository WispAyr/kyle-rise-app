import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions — Kyle Rise Car Park',
}

export default function TermsPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-gray-400">Last updated: February 2026</p>

      {/* Table of Contents */}
      <nav className="mt-8 rounded-xl border border-gray-100 bg-gray-50 p-5">
        <p className="mb-3 text-sm font-semibold text-gray-700">Contents</p>
        <ol className="list-decimal list-inside space-y-1 text-sm text-accent">
          {[
            ['about', 'About these terms'],
            ['account', 'Your account'],
            ['permits', 'Purchasing permits'],
            ['pricing', 'Pricing and payment'],
            ['refunds', 'Refunds and cancellations'],
            ['vehicles', 'Vehicle registrations'],
            ['enforcement', 'Permit validity and enforcement'],
            ['retailer-codes', 'Retailer discount codes'],
            ['acceptable-use', 'Acceptable use'],
            ['liability', 'Limitation of liability'],
            ['governing-law', 'Governing law'],
            ['changes', 'Changes to these terms'],
            ['contact', 'Contact us'],
          ].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="hover:underline">{label}</a></li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 space-y-10 text-gray-700 leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:mb-3 [&_h3]:font-display [&_h3]:font-semibold [&_h3]:text-brand-dark [&_h3]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_ol]:mb-3">

        <section id="about">
          <h2>1. About these terms</h2>
          <p>These terms and conditions govern your use of the Kyle Rise Car Park application (&ldquo;the App&rdquo;) operated by LCPM (Local Car Park Management Ltd) (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;).</p>
          <p>By creating an account or purchasing a permit, you agree to be bound by these terms. If you do not agree, please do not use the App.</p>
        </section>

        <section id="account">
          <h2>2. Your account</h2>
          <ul>
            <li>You must provide accurate and complete information when registering.</li>
            <li>You are responsible for keeping your login credentials secure.</li>
            <li>You must be at least 17 years old to create an account (the minimum UK driving age).</li>
            <li>You are responsible for all activity that occurs under your account.</li>
            <li>We reserve the right to suspend or terminate accounts that breach these terms.</li>
          </ul>
        </section>

        <section id="permits">
          <h2>3. Purchasing permits</h2>
          <p>We offer the following digital parking permits for Kyle Rise Car Park:</p>
          <ul>
            <li><strong>Daily</strong> — £5 (valid for the day of purchase)</li>
            <li><strong>Weekly (5-day)</strong> — £20 (Monday to Friday)</li>
            <li><strong>Weekly (7-day)</strong> — £25 (7 consecutive days)</li>
            <li><strong>Monthly</strong> — £60 (calendar month)</li>
            <li><strong>Annual</strong> — £500 (12 months from purchase)</li>
          </ul>
          <p>All permits are digital only. There is no physical ticket or pass. Permits <strong>activate immediately</strong> upon successful payment.</p>
          <p>Each permit is linked to a specific vehicle registration number. One permit covers one vehicle only.</p>
        </section>

        <section id="pricing">
          <h2>4. Pricing and payment</h2>
          <p>All prices are in British Pounds (£) and are inclusive of VAT where applicable.</p>
          <p>Payments are processed securely by <strong>Stripe</strong>. We never see, store, or have access to your card details. Stripe is PCI DSS Level 1 compliant.</p>
          <p>We reserve the right to change our prices at any time. Price changes will not affect permits already purchased.</p>
        </section>

        <section id="refunds">
          <h2>5. Refunds and cancellations</h2>
          <p>Under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, you normally have a 14-day cooling-off period for online purchases.</p>
          <p>However, because parking permits are digital content that <strong>activates immediately</strong> upon purchase, you acknowledge and consent at checkout that:</p>
          <ul>
            <li>The permit begins immediately and you expressly consent to this.</li>
            <li>You acknowledge that you lose your right to cancel once the permit has been activated.</li>
          </ul>
          <p><strong>Refund policy:</strong></p>
          <ul>
            <li><strong>Daily permits</strong> — no refunds once activated.</li>
            <li><strong>Weekly permits</strong> — no refunds once activated.</li>
            <li><strong>Monthly and Annual permits</strong> — if you contact us, we may at our discretion offer a partial refund for unused days remaining. This is not guaranteed and will be assessed on a case-by-case basis.</li>
          </ul>
          <p>To request a refund, please email <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a>.</p>
        </section>

        <section id="vehicles">
          <h2>6. Vehicle registrations</h2>
          <p>You are solely responsible for entering the correct vehicle registration mark (VRM) when purchasing a permit.</p>
          <p>If your VRM is entered incorrectly, your vehicle may not be recognised by our enforcement cameras and could receive a parking charge notice. We are not liable for penalties arising from incorrectly entered registrations.</p>
          <p>You may update your vehicle registrations through your account at any time.</p>
        </section>

        <section id="enforcement">
          <h2>7. Permit validity and enforcement</h2>
          <p>Kyle Rise Car Park uses <strong>ANPR (Automatic Number Plate Recognition) cameras</strong> to verify that parked vehicles hold a valid permit.</p>
          <p>Vehicles without a valid, active permit linked to their registration may be subject to a parking charge notice in accordance with the car park&apos;s signage and conditions of entry.</p>
          <p>A valid permit entitles you to park at Kyle Rise Car Park only. It does not guarantee the availability of a parking space.</p>
        </section>

        <section id="retailer-codes">
          <h2>8. Retailer discount codes</h2>
          <p>Businesses operating near Kyle Rise may provide discount codes for their staff or customers.</p>
          <ul>
            <li>Discount codes are intended for the specified recipients only (e.g., employees of the issuing business).</li>
            <li>Codes must not be shared publicly, sold, or transferred.</li>
            <li>We reserve the right to revoke discount codes at any time without notice.</li>
            <li>The issuing business is responsible for distributing codes to eligible individuals.</li>
            <li>Misuse of discount codes may result in permit cancellation without refund.</li>
          </ul>
        </section>

        <section id="acceptable-use">
          <h2>9. Acceptable use</h2>
          <p>You agree to use the App and your permits in accordance with our <a href="/acceptable-use" className="text-accent hover:underline">Acceptable Use Policy</a>. In summary:</p>
          <ul>
            <li>One permit per vehicle — permits are not transferable.</li>
            <li>Vehicle registrations must be accurate and kept up to date.</li>
            <li>You must not attempt to circumvent our enforcement systems.</li>
            <li>You must not use the App for any unlawful purpose.</li>
          </ul>
        </section>

        <section id="liability">
          <h2>10. Limitation of liability</h2>
          <p>To the fullest extent permitted by law:</p>
          <ul>
            <li>The App is provided &ldquo;as is&rdquo;. We do not guarantee uninterrupted or error-free service.</li>
            <li>We are not liable for any loss or damage to vehicles parked at Kyle Rise Car Park.</li>
            <li>We are not liable for indirect, consequential, or incidental losses arising from your use of the App.</li>
            <li>Our total liability to you for any claim shall not exceed the amount you paid for the relevant permit.</li>
          </ul>
          <p>Nothing in these terms excludes or limits our liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be excluded by law.</p>
        </section>

        <section id="governing-law">
          <h2>11. Governing law</h2>
          <p>These terms are governed by and construed in accordance with the laws of Scotland. Any disputes shall be subject to the exclusive jurisdiction of the Scottish courts.</p>
        </section>

        <section id="changes">
          <h2>12. Changes to these terms</h2>
          <p>We may update these terms from time to time. Changes will be posted on this page with an updated date. Continued use of the App after changes constitutes acceptance of the revised terms.</p>
          <p>For significant changes, we will make reasonable efforts to notify you by email.</p>
        </section>

        <section id="contact">
          <h2>13. Contact us</h2>
          <p>If you have any questions about these terms, please contact us:</p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a></li>
            <li><strong>Operator:</strong> LCPM (Local Car Park Management Ltd)</li>
            <li><strong>Address:</strong> Kyle Rise, Ayr, Scotland, KA7</li>
          </ul>
        </section>
      </div>
    </>
  )
}
