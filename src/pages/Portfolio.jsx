import SEO from '../components/SEO'
import PortfolioGrid from '../components/PortfolioGrid'

const Portfolio = () => {
  return (
    <>
      <SEO
        title="Portfolio - A1 Home Interior | Our Interior Design Projects"
        description="Browse our portfolio of completed interior design projects in Bangalore. Modular kitchens, wardrobes, POP work, and complete home interiors."
        keywords="interior design portfolio, modular kitchen projects, wardrobe designs, home interior projects bangalore"
        url="/portfolio"
      />

      {/* ✅ Header Section */}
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
            Our Portfolio
          </h1>
          <p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Explore our curated collection of interior design masterpieces crafted with passion and precision.
          </p>
        </div>
      </section>

      {/* ✅ Portfolio Grid Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#fffaf2]">
        <div className="container mx-auto px-4">
          <PortfolioGrid />
        </div>
      </section>

      {/* ✅ CTA Section */}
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
            Want Your Project Featured Here?
          </h2>
          <p
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Let’s collaborate to transform your space into something truly extraordinary.  
            Get in touch for a personalized consultation with our expert designers.
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#d4af37] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300 shadow-lg"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </>
  )
}

export default Portfolio
