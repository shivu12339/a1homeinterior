import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckIcon } from '@heroicons/react/24/outline'
import SEO from '../components/SEO'

const ServiceDetailLayout = ({ title, image, description, features, icon }) => {
  return (
    <>
      <SEO
        title={`${title} - A1 Home Interior | Bangalore`}
        description={description}
        url={`/services/${title.toLowerCase().replace(/\s+/g, '-')}`}
      />

      {/* ✅ Hero Section */}
      <section className="pt-32 pb-12 text-white text-center bg-gradient-to-r from-[#d4af37] via-[#b79540] to-[#f5d76e]">
        <div className="container mx-auto px-4">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h1>
          <p
            className="text-xl text-white/90 max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {description}
          </p>
        </div>
      </section>

      {/* ✅ Service Details Section */}
      <motion.section
        className="py-20 bg-white"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12 items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2 overflow-hidden rounded-2xl shadow-[0_8px_30px_rgba(212,175,55,0.25)] group">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <div className="text-6xl mb-6 text-[#b79540]">{icon}</div>

            <h2
              className="text-3xl font-bold mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                backgroundImage:
                  'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {title}
            </h2>

            <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>

            {/* ✅ Features List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-2 bg-[#fffaf2] border border-[#f1e6c4] rounded-xl p-3 shadow-sm hover:shadow-[0_5px_20px_rgba(212,175,55,0.15)] transition-all"
                >
                  <CheckIcon className="h-5 w-5 text-[#b79540] mt-0.5" />
                  <span className="text-gray-800">{feature}</span>
                </div>
              ))}
            </div>

            {/* ✅ Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-[#d4af37] hover:bg-[#b79540] text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-all duration-300"
              >
                Request a Quote
              </Link>
              <a
                href="tel:+918660090946"
                className="bg-white border-2 border-[#b79540] text-[#b79540] px-6 py-3 rounded-lg font-semibold hover:bg-[#b79540] hover:text-white transition-all duration-300 shadow-md"
              >
                Call +91 86600 90946
              </a>
            </div>

            {/* ✅ Back Link */}
            <div className="mt-10">
              <Link
                to="/services"
                className="text-[#b79540] font-semibold hover:text-[#8f772d] transition-all duration-300"
              >
                ← Back to All Services
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  )
}

export default ServiceDetailLayout
