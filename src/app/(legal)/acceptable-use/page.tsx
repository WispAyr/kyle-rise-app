import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Acceptable Use Policy — Kyle Rise Car Park',
}

export default function AcceptableUsePage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">Acceptable Use Policy</h1>
      <p className="mt-2 text-sm text-gray-400">Last updated: February 2026</p>

      <div className="mt-10 space-y-8 text-gray-700 leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:mb-3 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ul]:mb-3">

        <section>
          <h2>Permit usage</h2>
          <ul>
            <li>Each parking permit is valid for <strong>one vehicle only</strong>, identified by the vehicle registration mark (VRM) you provide.</li>
            <li>Permits are personal to the account holder and <strong>may not be shared, sold, or transferred</strong> to another person.</li>
            <li>You must ensure your VRM is entered accurately. Incorrect registrations may result in enforcement action.</li>
          </ul>
        </section>

        <section>
          <h2>Vehicle registrations</h2>
          <ul>
            <li>You must only register vehicles you are authorised to use.</li>
            <li>If your vehicle registration changes, you must update it in your account promptly.</li>
            <li>Registering someone else&apos;s vehicle without their knowledge or consent is prohibited.</li>
          </ul>
        </section>

        <section>
          <h2>Retailer discount codes</h2>
          <ul>
            <li>Discount codes must only be used by the intended recipients (e.g., employees of the issuing business).</li>
            <li>You must not share discount codes publicly, sell them, or distribute them to unauthorised individuals.</li>
            <li>Using a discount code you are not entitled to is considered fraudulent use.</li>
          </ul>
        </section>

        <section>
          <h2>Prohibited conduct</h2>
          <p>You must not:</p>
          <ul>
            <li>Attempt to circumvent, disable, or interfere with ANPR enforcement systems.</li>
            <li>Create multiple accounts to abuse the system or evade restrictions.</li>
            <li>Use the App for any unlawful purpose.</li>
            <li>Attempt to gain unauthorised access to the App or its systems.</li>
          </ul>
        </section>

        <section>
          <h2>Consequences of misuse</h2>
          <p>If you breach this Acceptable Use Policy, we may:</p>
          <ul>
            <li><strong>Cancel your permit(s)</strong> without refund.</li>
            <li><strong>Suspend or terminate your account</strong> without notice.</li>
            <li>Take legal action where appropriate.</li>
          </ul>
          <p>We reserve the right to take these actions at our sole discretion.</p>
        </section>

        <section>
          <h2>Contact us</h2>
          <p>If you have questions about this policy, please contact us at <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a>.</p>
        </section>
      </div>
    </>
  )
}
