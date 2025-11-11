import { Link } from 'react-router-dom'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'

const Footer = () => {
  const services = [
    'Modular Kitchen',
    'Wardrobes',
    'Wall Units',
    'TV Units',
    'Crockery Unit',
    'POP Work',
  ]

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy' },
  ]

  return (
    <footer className="bg-[#0a0a0a] text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <h3
              className="text-2xl font-extrabold mb-4 text-[#f9e4b7]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A1 Home Interior
            </h3>
            <p className="text-sm leading-relaxed mb-4 text-gray-400">
              End-to-end home interior solutions in Bangalore. We deliver
              high-quality craftsmanship, creative design, and on-time
              completion to transform your space beautifully.
            </p>
            <div className="flex items-start space-x-2 text-sm">
              <ClockIcon className="h-5 w-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-white">Business Hours:</p>
                <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                <p>Sunday: By Appointment</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-lg font-semibold mb-4 text-white"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-[#d4af37] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-lg font-semibold mb-4 text-white"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Our Services
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm hover:text-[#d4af37] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="text-lg font-semibold mb-4 text-white"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPinIcon className="h-5 w-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <p>
                  Ahad Serenity, Flat No. W4-001, Rayasandra Village,
                  Hobli, Sarjapura, Anekal, Bangalore - 560099
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <PhoneIcon className="h-5 w-5 text-[#d4af37]" />
                <div>
                  <a
                    href="tel:+919742341870"
                    className="hover:text-[#d4af37] transition-colors block"
                  >
                    +91 97423 41870 (Ranjith - CEO)
                  </a>
                  <a
                    href="tel:+918660090946"
                    className="hover:text-[#d4af37] transition-colors block"
                  >
                    +91 86600 90946 (Mubarak - COO)
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <EnvelopeIcon className="h-5 w-5 text-[#d4af37]" />
                <a
                  href="mailto:a1homeinterior@gmail.com"
                  className="hover:text-[#d4af37] transition-colors"
                >
                  a1homeinterior@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} A1 Home Interior. All rights reserved.
          </p>
          <p className="mt-2 text-gray-500">
            Designed & Developed with ❤️ by A1 Home Interior Team
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
