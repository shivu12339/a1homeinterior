import SEO from '../components/SEO'
import ContactForm from '../components/ContactForm'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'

const Contact = () => {
  return (
    <>
      <SEO
        title="Contact Us - A1 Home Interior | Get Free Quote"
        description="Contact A1 Home Interior for a free consultation and quote. Call +91 97423 41870 or visit us at Ahad Serenity, Rayasandra, Bangalore. We’re here to bring your dream home interiors to life."
        keywords="contact A1 Home Interior, interior design consultation, home interiors Bangalore, free quote, modular kitchen, wardrobes, TV unit design"
        url="/contact"
      />

      {/* ✅ Page Header */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef] text-center">
        <div className="container mx-auto px-4">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Contact Us
          </h1>
          <p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Get in touch for a free consultation and personalized quote for your dream interior.
          </p>
        </div>
      </section>

      {/* ✅ Contact Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#fffaf2]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2
                className="text-3xl font-bold mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  backgroundImage:
                    'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Get in Touch
              </h2>
              <p className="text-gray-700 mb-8 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Have questions or want to discuss your interior project?  
                We’d love to connect — fill out the form or reach us directly below.
              </p>

              {/* Contact Cards */}
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start space-x-4 p-4 bg-white border border-[#f1e6c4] rounded-lg shadow-sm hover:shadow-md transition-all">
                  <PhoneIcon className="h-6 w-6 text-[#d4af37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <a
                      href="tel:+919742341870"
                      className="text-gray-700 hover:text-[#b79540] block transition-colors"
                    >
                      +91 97423 41870 (Ranjith - CEO)
                    </a>
                    <a
                      href="tel:+918660090946"
                      className="text-gray-700 hover:text-[#b79540] block transition-colors"
                    >
                      +91 86600 90946 (Mubarak - COO)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4 p-4 bg-white border border-[#f1e6c4] rounded-lg shadow-sm hover:shadow-md transition-all">
                  <EnvelopeIcon className="h-6 w-6 text-[#d4af37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <a
                      href="mailto:a1homeinterior@gmail.com"
                      className="text-gray-700 hover:text-[#b79540] transition-colors"
                    >
                      a1homeinterior@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4 p-4 bg-white border border-[#f1e6c4] rounded-lg shadow-sm hover:shadow-md transition-all">
                  <MapPinIcon className="h-6 w-6 text-[#d4af37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Ahad Serenity, Flat No. W4-001 <br />
                      Rayasandra Village, Hobli, Sarjapura, <br />
                      Anekal, Bangalore - 560099
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4 p-4 bg-white border border-[#f1e6c4] rounded-lg shadow-sm hover:shadow-md transition-all">
                  <ClockIcon className="h-6 w-6 text-[#d4af37] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                    <p className="text-gray-700">
                      Monday - Saturday: 9:00 AM - 7:00 PM <br />
                      Sunday: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-md border border-[#f1e6c4]">
              <h3
                className="text-2xl font-bold mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: '#b79540',
                }}
              >
                Send Us a Message
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Google Map */}
      <section className="py-20 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef]">
        <div className="container mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl font-bold mb-8 text-center"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Find Us Here
          </h2>
          <div className="rounded-xl overflow-hidden shadow-lg border border-[#f1e6c4]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.403045332761!2d77.67619507507486!3d12.88178508742544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae139dff8b1b7f%3A0x503057cec7c3bc90!2sAhad%20Serenity!5e0!3m2!1sen!2sin!4v1762876618382!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="A1 Home Interior - Ahad Serenity, Bangalore"
            ></iframe>
          </div>
          <p className="text-center text-gray-600 mt-4 text-sm">
            📍 Please call before visiting to ensure availability.
          </p>
        </div>
      </section>
    </>
  )
}

export default Contact
