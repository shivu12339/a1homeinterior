import SEO from '../components/SEO'

const Privacy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy - A1 Home Interior"
        description="Privacy Policy for A1 Home Interior. Learn how we collect, use, and protect your personal information."
        url="/privacy"
      />

      {/* Page Header */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-primary-100">Last updated: October 29, 2025</p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
            <p className="text-gray-600 mb-6">
              A1 Home Interior ("we", "our", or "us") is committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, disclose, and safeguard your information
              when you visit our website or use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
              Information We Collect
            </h2>
            <p className="text-gray-600 mb-4">
              We may collect information about you in a variety of ways. The information we may
              collect includes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>
                <strong>Personal Data:</strong> Name, email address, phone number, and mailing
                address that you provide when contacting us or requesting a quote.
              </li>
              <li>
                <strong>Project Information:</strong> Details about your interior design
                requirements, budget, and preferences.
              </li>
              <li>
                <strong>Files and Images:</strong> Photos or documents you upload through our
                contact form.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
              How We Use Your Information
            </h2>
            <p className="text-gray-600 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Respond to your inquiries and provide customer service</li>
              <li>Process your requests for quotes and consultations</li>
              <li>Communicate with you about your projects</li>
              <li>Send you updates, promotional materials, and other information</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
              Disclosure of Your Information
            </h2>
            <p className="text-gray-600 mb-6">
              We do not sell, trade, or otherwise transfer your personal information to third
              parties. We may share information with trusted third parties who assist us in
              operating our website or conducting our business, as long as those parties agree to
              keep this information confidential.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Data Security</h2>
            <p className="text-gray-600 mb-6">
              We implement appropriate technical and organizational security measures to protect
              your personal information. However, no method of transmission over the Internet or
              electronic storage is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Your Rights</h2>
            <p className="text-gray-600 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to processing of your personal information</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Cookies</h2>
            <p className="text-gray-600 mb-6">
              Our website may use cookies to enhance your experience. You can choose to disable
              cookies through your browser settings, but this may affect website functionality.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-600 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new Privacy Policy on this page and updating the "Last
              updated" date.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have questions about this Privacy Policy, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700">
                <strong>A1 Home Interior</strong>
                <br />
                Email:{' '}
                <a
                  href="mailto:a1homeinterior@gmail.com"
                  className="text-primary-600 hover:text-primary-700"
                >
                  a1homeinterior@gmail.com
                </a>
                <br />
                Phone:{' '}
                <a
                  href="tel:+918660090946"
                  className="text-primary-600 hover:text-primary-700"
                >
                  +91 86600 90946
                </a>
                <br />
                Address: Building no 2 Ground, Floor no 2, Balaji Layout 1st Main, Rayasandra,
                Naganathpura, Bangalore - 560100
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Privacy
