import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, Hammer, Clock, Leaf, ShieldCheck, Wallet, Palette } from 'lucide-react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import PortfolioGrid from '../components/PortfolioGrid'
import Testimonial from '../components/Testimonial'
import SEO from '../components/SEO'
import { generateLocalBusinessSchema } from '../utils/seo'

const Home = () => {
  const services = [
    {
      image: '/images/modular-kitchen1.jpg',
      title: 'Modular Kitchen',
      description:
        'Custom-designed modular kitchens crafted with premium finishes, granite countertops, and intelligent storage solutions.',
    },
    {
      image: '/images/wardrobe1.jpg',
      title: 'Wardrobes',
      description:
        'Elegant wardrobes with sleek finishes, smooth mechanisms, and customizable layouts for maximum functionality.',
    },
    {
      image: '/images/tv-unit1.jpg',
      title: 'TV Units & Wall Units',
      description:
        'Modern entertainment walls and TV units with hidden storage and ambient lighting for a premium living room setup.',
    },
    {
      image: '/images/false-ceiling1.jpg',
      title: 'False Ceiling & Lighting',
      description:
        'Stylish false ceilings with integrated LED lighting and acoustic enhancements that elevate your interiors.',
    },
    {
      image: '/images/texture-paint1.jpg',
      title: 'Texture Painting & Wallpaper',
      description:
        'Transform your walls with elegant texture paints and designer wallpapers that express your style.',
    },
    {
      image: '/images/crockery1.jpg',
      title: 'Crockery Units',
      description:
        'Custom crockery units with glass shutters and LED lighting designed to display your collection beautifully.',
    },
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Whitefield, Bangalore',
      rating: 5,
      image: '/images/modular-kitchen2.jpg',
      text: 'A1 Home Interior transformed our kitchen beyond our expectations! The team was professional, punctual, and the quality of work is outstanding. Highly recommended!',
    },
    {
      name: 'Rajesh Kumar',
      location: 'HSR Layout, Bangalore',
      rating: 5,
      image: '/images/wardrobe3.jpg',
      text: 'We got our entire 3BHK interiors done by A1 Home Interior. From wardrobes to false ceiling, everything was executed perfectly. Ranjith and his team are very cooperative!',
    },
  ]

  const jsonLd = generateLocalBusinessSchema()

  return (
    <>
      <SEO
        title="A1 Home Interior - End to End Interior Work in Bangalore"
        description="A1 Home Interior offers full interior design and execution services in Bangalore. Modular kitchens, wardrobes, TV units, false ceiling, texture painting, wallpaper, and more."
        keywords="interior design bangalore, modular kitchen, wardrobes, tv unit, false ceiling, wallpaper, a1 home interior"
        jsonLd={jsonLd}
      />

      {/* ✅ HERO SECTION */}
      <Hero />

      {/* ✅ FEATURE BAR */}
      <motion.section
        className="py-10 bg-gradient-to-r from-white via-[#fffaf2] to-white border-y border-[#f1e6c4]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: <ShieldCheck className="h-10 w-10 text-[#d4af37]" strokeWidth={1.5} />,
                title: '10 Years Warranty',
                text: 'Every single product we craft comes with a 10-year assurance of quality and durability.',
              },
              {
                icon: <Wallet className="h-10 w-10 text-[#d4af37]" strokeWidth={1.5} />,
                title: 'Fixed Pricing',
                text: 'No hidden costs or escalations — transparent estimates from day one.',
              },
              {
                icon: <Palette className="h-10 w-10 text-[#d4af37]" strokeWidth={1.5} />,
                title: 'Premium Finishes',
                text: 'Choose from a curated selection of world-class materials and finishes.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center justify-center text-center px-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="mb-3">{item.icon}</div>
                <h3
                  className="text-lg md:text-xl font-semibold mb-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#b79540',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-gray-700 text-sm md:text-base leading-relaxed max-w-xs mx-auto"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ✅ WHY CHOOSE A1 HOME INTERIOR */}
      <motion.section
        className="relative py-24 bg-gradient-to-b from-white to-[#fffaf2] overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container relative mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-8 tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Why Choose <span className="text-[#d4af37]">A1 Home Interior?</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-16"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            At <span className="font-semibold text-[#b79540]">A1 Home Interior</span>, we blend
            creativity and precision to craft homes that feel effortlessly luxurious and uniquely yours.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
            {[ 
              { icon: <Award className="h-12 w-12 text-[#d4af37]" />, title: 'Award-Winning Designs', text: 'Recognized for excellence and timeless interiors across Bangalore.' },
              { icon: <Hammer className="h-12 w-12 text-[#d4af37]" />, title: 'End-to-End Execution', text: 'From concept to completion — we handle design, build, and delivery flawlessly.' },
              { icon: <Clock className="h-12 w-12 text-[#d4af37]" />, title: 'On-Time, On-Budget', text: 'Guaranteed timelines and clear, fixed estimates without compromise.' },
              { icon: <Leaf className="h-12 w-12 text-[#d4af37]" />, title: 'Sustainable Luxury', text: 'Eco-friendly materials that balance design aesthetics and durability.' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="p-8 bg-white rounded-2xl border border-[#f1e6c4] shadow-[0_10px_30px_rgba(212,175,55,0.15)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.25)] transition-all duration-500"
              >
                <div className="flex justify-center mb-5">{item.icon}</div>
                <h3
                  className="text-xl font-semibold mb-3 text-gray-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <p
            className="mt-16 text-xl md:text-2xl font-medium italic text-[#b79540]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            “Designing spaces that whisper luxury and speak comfort.”
          </p>
        </div>
      </motion.section>

      {/* ✅ SERVICES SECTION */}
      <motion.section
        className="py-20 bg-gradient-to-b from-[#fffaf2] via-white to-[#fffaf2]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Our Services
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12">
            Complete interior solutions that blend creativity, precision, and comfort.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/services"
              className="inline-block bg-[#d4af37] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300"
            >
              View All Services
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ✅ PORTFOLIO SECTION */}
      <motion.section
        className="py-20 bg-gradient-to-b from-white to-[#fffaf2]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Featured Projects
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12">
            Explore our recently completed interior projects across Bangalore.
          </p>
          <PortfolioGrid limit={3} />
          <div className="mt-12">
            <Link
              to="/portfolio"
              className="inline-block bg-[#d4af37] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ✅ TESTIMONIALS */}
      <motion.section
        className="py-20 bg-gradient-to-b from-[#fffaf2] to-white"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12">
            Hear from our satisfied customers across Bangalore.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* ✅ CALL TO ACTION */}
      <motion.section
        className="py-20 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef] text-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Ready to Transform Your Home?
          </h2>
          <p
            className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Get a free consultation and quote from our expert interior designers today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              to="/contact"
              className="bg-[#d4af37] text-black px-8 py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-[#b79540] transition-all duration-300 shadow-lg"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+918660090946"
              className="border border-[#d4af37] text-[#d4af37] px-8 py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-[#d4af37] hover:text-black transition-all duration-300 shadow-lg"
            >
              Call +91 86600 90946
            </a>
          </div>
        </div>
      </motion.section>
    </>
  )
}

export default Home
