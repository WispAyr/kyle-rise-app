import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Kyle Rise Car Park',
}

export default function PrivacyPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-400">Last updated: February 2026</p>

      {/* Table of Contents */}
      <nav className="mt-8 rounded-xl border border-gray-100 bg-gray-50 p-5">
        <p className="mb-3 text-sm font-semibold text-gray-700">Contents</p>
        <ol className="list-decimal list-inside space-y-1 text-sm text-accent">
          {[
            ['who-we-are', 'Who we are'],
            ['what-we-collect', 'What data we collect'],
            ['how-we-use', 'How we use your data'],
            ['lawful-basis', 'Lawful basis for processing'],
            ['who-we-share', 'Who we share data with'],
            ['data-retention', 'Data retention'],
            ['your-rights', 'Your rights'],
            ['subject-access', 'Subject access requests'],
            ['cookies', 'Cookies'],
            ['changes', 'Changes to this policy'],
            ['complaints', 'Complaints'],
            ['contact', 'Contact us'],
          ].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="hover:underline">{label}</a></li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 space-y-10 text-gray-700 leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:mb-3 [&_h3]:font-display [&_h3]:font-semibold [&_h3]:text-brand-dark [&_h3]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ul]:mb-3">

        <section id="who-we-are">
          <h2>1. Who we are</h2>
          <p>Kyle Rise Car Park is operated by <strong>LCPM (Local Car Park Management Ltd)</strong>. We are the data controller for the personal information collected through this application.</p>
          <p>The app is developed and maintained by <strong>Local Connect</strong> on behalf of LCPM.</p>
          <ul>
            <li><strong>Address:</strong> Kyle Rise, Ayr, Scotland, KA7</li>
            <li><strong>Email:</strong> info@kylerise.info</li>
            <li><strong>Website:</strong> kylerise.info</li>
          </ul>
        </section>

        <section id="what-we-collect">
          <h2>2. What data we collect</h2>
          <p>We collect and process the following personal data:</p>
          <ul>
            <li><strong>Name</strong> — to identify your account</li>
            <li><strong>Email address</strong> — for account login, permit confirmations, and essential communications</li>
            <li><strong>Phone number</strong> (optional) — if you provide one, for contact regarding your account</li>
            <li><strong>Vehicle registration numbers</strong> — to link permits to your vehicles for enforcement purposes</li>
            <li><strong>Payment transaction IDs</strong> — provided by Stripe to record your purchases (we never see or store your card details)</li>
            <li><strong>Account credentials</strong> — a securely hashed password for account access</li>
          </ul>
        </section>

        <section id="how-we-use">
          <h2>3. How we use your data</h2>
          <p>We use your personal data for the following purposes:</p>
          <ul>
            <li><strong>Account management</strong> — creating and maintaining your user account</li>
            <li><strong>Permit fulfilment</strong> — issuing digital parking permits linked to your vehicle registrations</li>
            <li><strong>Parking enforcement</strong> — verifying valid permits via ANPR (Automatic Number Plate Recognition) cameras at Kyle Rise Car Park</li>
            <li><strong>Payment processing</strong> — processing purchases through Stripe</li>
            <li><strong>Communications</strong> — sending permit confirmations and essential account notifications by email</li>
            <li><strong>Customer support</strong> — responding to your queries</li>
          </ul>
        </section>

        <section id="lawful-basis">
          <h2>4. Lawful basis for processing</h2>
          <p>Under UK GDPR, we process your data on the following lawful bases:</p>
          <ul>
            <li><strong>Contract (Article 6(1)(b))</strong> — processing necessary to fulfil our contract with you when you purchase a parking permit (name, email, vehicle registrations, payment transaction IDs)</li>
            <li><strong>Legitimate interests (Article 6(1)(f))</strong> — parking enforcement via ANPR to manage the car park; our legitimate interest in ensuring only valid permit holders use the car park</li>
            <li><strong>Consent (Article 6(1)(a))</strong> — where you optionally provide your phone number</li>
          </ul>
        </section>

        <section id="who-we-share">
          <h2>5. Who we share data with</h2>
          <p>We share your data with the following third parties only as necessary:</p>
          <ul>
            <li><strong>Stripe</strong> — our payment processor, who handles all card payment details. Stripe is PCI DSS compliant. See <a href="https://stripe.com/privacy" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Stripe&apos;s privacy policy</a>.</li>
          </ul>
          <p>We do not sell your data to anyone. We do not share your data with any other third parties, advertisers, or marketing companies.</p>
        </section>

        <section id="data-retention">
          <h2>6. Data retention</h2>
          <p>We retain your personal data for the following periods:</p>
          <ul>
            <li><strong>Account data</strong> — retained while your account is active, and for up to 12 months after you request deletion (to handle any outstanding disputes)</li>
            <li><strong>Transaction records</strong> — retained for 6 years as required by UK tax and accounting regulations</li>
            <li><strong>ANPR data</strong> — vehicle registration plates captured by ANPR cameras are checked against active permits in real-time and are not stored long-term by this application</li>
          </ul>
        </section>

        <section id="your-rights">
          <h2>7. Your rights</h2>
          <p>Under UK GDPR, you have the following rights:</p>
          <ul>
            <li><strong>Right of access</strong> — request a copy of the personal data we hold about you</li>
            <li><strong>Right to rectification</strong> — ask us to correct inaccurate data</li>
            <li><strong>Right to erasure</strong> — ask us to delete your data (subject to legal retention requirements)</li>
            <li><strong>Right to data portability</strong> — receive your data in a structured, machine-readable format</li>
            <li><strong>Right to object</strong> — object to processing based on legitimate interests</li>
            <li><strong>Right to restrict processing</strong> — ask us to limit how we use your data</li>
            <li><strong>Right to withdraw consent</strong> — where processing is based on consent, you may withdraw it at any time</li>
          </ul>
          <p>To exercise any of these rights, please contact us at <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a>.</p>
        </section>

        <section id="subject-access">
          <h2>8. Subject access requests</h2>
          <p>You have the right to request a copy of all personal data we hold about you. This is known as a Subject Access Request (SAR).</p>
          <p>To make a SAR, email <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a> with the subject line &ldquo;Subject Access Request&rdquo;. We will respond within one month, as required by UK GDPR. There is no charge for this.</p>
        </section>

        <section id="cookies">
          <h2>9. Cookies</h2>
          <p>We use a single, strictly necessary session cookie to keep you logged in. We do not use any analytics, tracking, or advertising cookies.</p>
          <p>For full details, see our <a href="/cookies" className="text-accent hover:underline">Cookie Policy</a>.</p>
        </section>

        <section id="changes">
          <h2>10. Changes to this policy</h2>
          <p>We may update this privacy policy from time to time. Any changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date. We encourage you to review this page periodically.</p>
        </section>

        <section id="complaints">
          <h2>11. Complaints</h2>
          <p>If you are unhappy with how we have handled your personal data, you have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO):</p>
          <ul>
            <li><strong>Website:</strong> <a href="https://ico.org.uk" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">ico.org.uk</a></li>
            <li><strong>Phone:</strong> 0303 123 1113</li>
          </ul>
          <p>We would appreciate the chance to address your concerns first — please contact us at <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a> before approaching the ICO.</p>
        </section>

        <section id="contact">
          <h2>12. Contact us</h2>
          <p>If you have any questions about this privacy policy or your personal data, please contact us:</p>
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
