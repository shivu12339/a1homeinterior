import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { generateServiceSchema } from '../utils/seo'
import { CheckIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

const Services = () => {
  const services = [
    {
      name: 'Modular Kitchen',
      link: '/services/modular-kitchen',
      image: '/images/modular-kitchen.jpg',
      description:
        'Custom-designed modular kitchens that combine functionality with aesthetic appeal. We offer a wide range of designs, materials, and finishes to suit your taste and budget.',
      features: [
        'Premium soft-close cabinets',
        'Granite or quartz countertops',
        'Built-in chimney and hob setup',
        'Pull-out storage and organizers',
        'Water and termite-resistant materials',
        'Custom layouts and finishes',
      ],
    },
    {
      name: 'Wardrobes',
      link: '/services/wardrobes',
      image: '/images/wardrobe.jpg',
      description:
        'Elegant and functional wardrobe solutions designed to maximize storage while complementing your bedroom decor.',
      features: [
        'Sliding and hinged door options',
        'Internal LED lighting',
        'Adjustable shelves and drawers',
        'Mirror and decorative laminates',
        'Soft-close mechanisms',
        'Walk-in or compact designs',
      ],
    },
    {
      name: 'TV Units',
      link: '/services/tv-units',
      image: '/images/tv-unit.jpg',
      description:
        'Contemporary TV unit designs that serve as the focal point of your living room while providing storage for entertainment devices.',
      features: [
        'LED backlit panels',
        'Integrated cable management',
        'Floating or standing units',
        'Customizable storage compartments',
        'Premium laminates and veneers',
        'Elegant minimalist designs',
      ],
    },
    {
      name: 'Crockery Unit',
      link: '/services/crockery-unit',
      image: '/images/crockery.jpg',
      description:
        'Elegant crockery units that combine style with function to showcase your collection beautifully.',
      features: [
        'Glass shutters with LED lighting',
        'Adjustable shelves',
        'Soft-close hinges',
        'Premium wood and laminate finish',
        'Combination of open and closed storage',
        'Custom sizes available',
      ],
    },
    {
      name: 'False Ceiling',
      link: '/services/false-ceiling',
      image: '/images/false-ceiling.jpg',
      description:
        'Modern false ceiling designs that enhance aesthetics and improve lighting and acoustics.',
      features: [
        'Gypsum, POP, and wooden ceilings',
        'Concealed LED and cove lighting',
        'Layered designs for depth',
        'Thermal and acoustic insulation',
        'Custom shapes and patterns',
        'Seamless finish',
      ],
    },
    {
      name: 'Shoe Rack',
      link: '/services/shoe-rack',
      image: '/images/shoe-rack.jpg',
      description:
        'Stylish and space-saving shoe rack units to keep your footwear organized and your home clutter-free.',
      features: [
        'Compact and wall-mounted options',
        'Ventilated cabinets for freshness',
        'Cushioned top for seating',
        'Custom finishes to match interiors',
        'Durable moisture-resistant materials',
        'Adjustable shelving options',
      ],
    },
    {
      name: 'Bar Counter',
      link: '/services/bar-counter',
      image: '/images/bar-counter.jpg',
      description:
        'Luxurious bar counters designed for home entertainment spaces with elegant finishes.',
      features: [
        'Backlit glass or wood designs',
        'Storage for bottles and glasses',
        'Countertops with LED lighting',
        'Custom layouts for home bars',
        'Mirror and shelving units',
        'High-gloss and wooden finishes',
      ],
    },
    {
      name: 'Dresser',
      link: '/services/dresser',
      image: '/images/dresser.jpg',
      description:
        'Elegant dressers designed for bedrooms, combining utility with timeless design.',
      features: [
        'Attached or standalone designs',
        'Large mirrors with LED lighting',
        'Hidden storage compartments',
        'Custom drawer layouts',
        'Premium finishes and laminates',
        'Modern minimalist look',
      ],
    },
    {
      name: 'Partitions',
      link: '/services/partitions',
      image: '/images/partitions.jpg',
      description:
        'Custom room partitions that define spaces while enhancing the overall aesthetics of your home.',
      features: [
        'Wooden, glass, or metal partitions',
        'Decorative jaali and frosted designs',
        'Sliding and foldable models',
        'Acoustic sound separation',
        'Custom height and finish options',
        'Perfect for living and office spaces',
      ],
    },
    {
      name: 'Bathroom Storage',
      link: '/services/bathroom-storage',
      image: '/images/bathstorage.jpg',
      description:
        'Functional and waterproof bathroom storage cabinets that keep essentials organized.',
      features: [
        'PVC and waterproof laminate materials',
        'Under-sink and wall-mounted units',
        'Soft-close drawers and shutters',
        'Space-saving corner storage options',
        'Custom finishes to match tiles',
        'Rust-free hardware and hinges',
      ],
    },
    {
      name: 'Pooja Unit',
      link: '/services/pooja-unit',
      image: '/images/pooja-unit.jpg',
      description:
        'Beautifully crafted pooja units that bring a spiritual touch to your home, customized to fit your beliefs and space.',
      features: [
        'Wooden or marble construction',
        'Carved jaali panels',
        'LED lighting and bell fixtures',
        'Cabinets for essentials',
        'Compact or wall-mounted options',
        'Traditional and modern styles',
      ],
    },
    {
      name: 'Texture Painting',
      link: '/services/texture-painting',
      image: '/images/texture-paint.jpg',
      description:
        'Transform plain walls into art with texture painting in a variety of styles and finishes.',
      features: [
        'Multiple texture patterns',
        'Durable, washable finishes',
        'Color consultation service',
        'Rustic and royal themes',
        'Asian Paints & Berger products',
        'Professional painters',
      ],
    },
    {
      name: 'Wallpaper',
      link: '/services/wallpaper',
      image: '/images/wallpaper.jpg',
      description:
        'Premium wallpapers that add charm and personality to your interiors with endless pattern options.',
      features: [
        'Imported and local designs',
        'Textured and vinyl wallpapers',
        'Washable, eco-friendly materials',
        'Professional installation',
        'Pattern matching guarantee',
        'Easy removal and replacement',
      ],
    },
    {
      name: 'Wooden Flooring',
      link: '/services/wooden-flooring',
      image: '/images/woodenflooring.jpg',
      description:
        'Elegant wooden flooring solutions that add warmth and class to your interiors.',
      features: [
        'Laminate, engineered, and solid wood',
        'Scratch and water-resistant',
        'Underlayment installation',
        'Variety of wood tones',
        'Easy maintenance',
        'Durable finish',
      ],
    },
    {
      name: 'Chimney & Hob',
      link: '/services/chimney-hob',
      image: '/images/chimney.jpg',
      description:
        'Installation of premium kitchen chimneys and hobs for a smoke-free, functional kitchen.',
      features: [
        'Elica, Faber, Kaff brands available',
        'Auto-clean, filterless options',
        'Proper ducting and venting',
        'Gas and induction compatible',
        'Island and wall-mounted models',
        'Warranty and after-sales support',
      ],
    },
    {
      name: 'Gas Copper Piping',
      link: '/services/gas-piping',
      image: '/images/gaspipe.jpg',
      description:
        'Safe and professional gas copper piping for residential and modular kitchen setups.',
      features: [
        'ISI-certified copper pipes',
        'Pressure testing included',
        'Concealed or exposed setup',
        'Safety valve installation',
        'Leak-proof soldering joints',
        'Trained technician installation',
      ],
    },
    {
      name: 'Core Cutting & Civil Works',
      link: '/services/civil-works',
      image: '/images/civil-work.jpg',
      description:
        'Precision core cutting and professional civil work for renovation and installation needs.',
      features: [
        'Diamond core cutting',
        'Tile fixing and plastering',
        'Electrical and plumbing coordination',
        'Exhaust and AC piping holes',
        'Grouting and repair work',
        'Site cleanup post work',
      ],
    },
  ]

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: generateServiceSchema(service),
    })),
  }

  return (
    <>
      <SEO
        title="Our Services - A1 Home Interior | Complete Interior Solutions"
        description="Explore A1 Home Interior’s wide range of services — Modular Kitchens, Wardrobes, TV Units, False Ceilings, Texture Painting, Wallpaper, Wooden Flooring, and more."
        url="/services"
        jsonLd={servicesSchema}
      />

      {/* ✅ Header */}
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
            Our Services
          </h1>
          <p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Complete home interior solutions — crafted to perfection.
          </p>
        </div>
      </section>

      {/* ✅ Services Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#fffaf2]">
        <div className="container mx-auto px-4 space-y-16">
          {services.map((service, index) => (
            <Link key={index} to={service.link}>
              <motion.div
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center bg-white border border-[#f1e6c4] rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* IMAGE SIDE */}
                <div className="w-full lg:w-1/2 h-64 lg:h-96 overflow-hidden relative group">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                </div>

                {/* CONTENT SIDE */}
                <div className="w-full lg:w-1/2 p-8 lg:p-12">
                  <h2
                    className="text-3xl font-bold mb-4 transition-colors"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: '#b79540',
                    }}
                  >
                    {service.name}
                  </h2>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-2">
                        <CheckIcon className="h-5 w-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-800">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-6 text-[#b79540] font-semibold text-sm tracking-wide">
                    View Details →
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* ✅ CTA */}
      <section className="py-20 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef] text-center">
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
            Ready to Begin Your Dream Project?
          </h2>
          <p
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Talk to our design experts today and get a free personalized quote.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[#d4af37] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300 shadow-lg"
          >
            Get Free Quote
          </Link>
        </div>
      </section>
    </>
  )
}

export default Services
