import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy — Kyle Rise Car Park',
}

export default function CookiesPage() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold text-brand-dark sm:text-4xl">Cookie Policy</h1>
      <p className="mt-2 text-sm text-gray-400">Last updated: February 2026</p>

      <div className="mt-10 space-y-8 text-gray-700 leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h2]:mb-3 [&_p]:mb-3">

        <section>
          <h2>What are cookies?</h2>
          <p>Cookies are small text files stored on your device by your web browser when you visit a website. They are widely used to make websites work, or work more efficiently, and to provide information to the site owners.</p>
        </section>

        <section>
          <h2>What cookies do we use?</h2>
          <p>We keep things simple. We use <strong>one</strong> cookie:</p>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-700">Cookie</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Purpose</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">next-auth.session-token</td>
                  <td className="px-4 py-3">Keeps you logged in to your account</td>
                  <td className="px-4 py-3">Strictly necessary</td>
                  <td className="px-4 py-3">Session / 30 days</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">This cookie is <strong>strictly necessary</strong> for the App to function. It does not track you, profile you, or collect any analytics data.</p>
        </section>

        <section>
          <h2>What we don&apos;t use</h2>
          <p>We do <strong>not</strong> use:</p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li>Analytics cookies (e.g., Google Analytics)</li>
            <li>Advertising or tracking cookies</li>
            <li>Third-party social media cookies</li>
            <li>Any other non-essential cookies</li>
          </ul>
        </section>

        <section>
          <h2>Managing cookies</h2>
          <p>You can control cookies through your browser settings. Most browsers allow you to block or delete cookies. However, if you block our session cookie, you will not be able to log in to the App.</p>
          <p>For information on managing cookies in your browser:</p>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            <li><a href="https://support.google.com/chrome/answer/95647" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Safari</a></li>
            <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
          </ul>
        </section>

        <section>
          <h2>Contact us</h2>
          <p>If you have any questions about our use of cookies, please contact us at <a href="mailto:info@kylerise.info" className="text-accent hover:underline">info@kylerise.info</a>.</p>
        </section>
      </div>
    </>
  )
}
