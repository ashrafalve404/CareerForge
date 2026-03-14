import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Cookie Policy</h1>
          <p className="text-gray-500 mb-8">Last updated: March 2026</p>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">1. What Are Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                Cookies are small text files that are placed on your computer or mobile device when you 
                visit a website. They are widely used to make websites work more efficiently and provide 
                information to website owners. Cookies allow websites to recognize your device and remember 
                information about your visit.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">2. How We Use Cookies</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                CareerForge uses cookies for the following purposes:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                <li><strong>Authentication Cookies:</strong> To keep you logged in during your visit</li>
                <li><strong>Preference Cookies:</strong> To remember your settings and preferences</li>
                <li><strong>Analytics Cookies:</strong> To analyze how visitors use our website</li>
                <li><strong>Marketing Cookies:</strong> To track visitors across websites for advertising purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Types of Cookies We Use</h2>
              
              <div className="space-y-4 mt-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Strictly Essential Cookies</h3>
                  <p className="text-sm text-gray-600">
                    These cookies are necessary for the website to function and cannot be switched off. 
                    They are usually only set in response to actions you take, such as logging in or 
                    filling in forms.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Performance/Analytics Cookies</h3>
                  <p className="text-sm text-gray-600">
                    These cookies help us understand how visitors interact with our website by collecting 
                    and reporting information anonymously. This helps us improve the site performance.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Functionality Cookies</h3>
                  <p className="text-sm text-gray-600">
                    These cookies enable enhanced functionality and personalization, such as live chat 
                    support and videos. They may be set by us or third-party providers.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">Targeting/Advertising Cookies</h3>
                  <p className="text-sm text-gray-600">
                    These cookies may be set through our site by advertising partners to build a profile 
                    of your interests and show you relevant advertisements on other sites.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Managing Cookies</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You have the right to decide whether to accept or reject cookies. You can manage your 
                cookie preferences in the following ways:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Browser Settings:</strong> Most web browsers allow you to control cookies 
                    through their settings. You can set your browser to notify you when you receive 
                    a cookie, giving you the choice to accept or reject it.</li>
                <li><strong>Cookie Consent Banner:</strong> When you first visit our site, you can 
                    accept or reject non-essential cookies through our consent banner.</li>
                <li><strong>Third-Party Opt-Out:</strong> You can opt out of specific third-party 
                    advertising cookies through the Digital Advertising Alliance opt-out page.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Cookie Categories</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-600">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-900">Cookie Name</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-900">Purpose</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-900">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="px-4 py-2">session_id</td>
                      <td className="px-4 py-2">User authentication</td>
                      <td className="px-4 py-2">Session</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2">preferences</td>
                      <td className="px-4 py-2">User preferences</td>
                      <td className="px-4 py-2">1 year</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2">analytics</td>
                      <td className="px-4 py-2">Website analytics</td>
                      <td className="px-4 py-2">2 years</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Impact of Disabling Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                If you disable essential cookies, some parts of our website may not function properly. 
                You may not be able to access certain features, and some pages may not display correctly. 
                Disabling non-essential cookies will not affect the core functionality of the website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Updates to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in our practices 
                or for operational, legal, or regulatory reasons. We will post any changes on this 
                page and update the "Last updated" date at the top.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Contact Us</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about our use of cookies, please contact us at{' '}
                <a href="mailto:support@careerforge.com" className="text-orange-600 hover:underline">
                  support@careerforge.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
