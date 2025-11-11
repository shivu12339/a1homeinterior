import SEO from '../components/SEO'
import {
  CheckCircleIcon,
  UserGroupIcon,
  TrophyIcon,
  HeartIcon,
} from '@heroicons/react/24/outline'

const About = () => {
  const teamMembers = [
    {
      name: 'Ranjith',
      role: 'Chief Executive Officer (CEO)',
      phone: '+91 97423 41870',
      description:
        'As the CEO of A1 Home Interior, Ranjith leads the company with a strong vision for design excellence and customer satisfaction. With over a decade of experience, he ensures every project reflects quality, innovation, and precision.',
    },
    {
      name: 'MHD Mubarak',
      role: 'Chief Operating Officer (COO)',
      phone: '+91 86600 90946',
      description:
        'Mubarak oversees operations and project execution at A1 Home Interior. His creative insight, technical expertise, and dedication to perfection drive the smooth delivery of every project.',
    },
    {
      name: 'Priyanka L',
      role: 'Chief Financial Officer (CFO)',
      phone: '',
      description:
        'Priyanka manages financial planning and business operations. Her analytical skills and leadership ensure stability, transparency, and sustainable growth for the company.',
    },
  ]

  const values = [
    {
      icon: <CheckCircleIcon className="h-8 w-8 text-[#d4af37]" />,
      title: 'Quality First',
      description: 'We never compromise on the quality of materials and craftsmanship.',
    },
    {
      icon: <UserGroupIcon className="h-8 w-8 text-[#d4af37]" />,
      title: 'Customer Focused',
      description: 'We listen, understand, and deliver designs that exceed client expectations.',
    },
    {
      icon: <TrophyIcon className="h-8 w-8 text-[#d4af37]" />,
      title: 'Expert Craftsmanship',
      description: 'Our team includes experienced designers and skilled craftsmen.',
    },
    {
      icon: <HeartIcon className="h-8 w-8 text-[#d4af37]" />,
      title: 'Passion for Design',
      description: 'We love what we do, and it shows in every space we create.',
    },
  ]

  return (
    <>
      <SEO
        title="About Us - A1 Home Interior | Interior Designers in Bangalore"
        description="Meet the leadership team behind A1 Home Interior — Ranjith (CEO), MHD Mubarak (COO), and Priyanka L (CFO). Learn about our mission, values, and commitment to quality interior design in Bangalore."
        keywords="a1 home interior, ranjith ceo, mhd mubarak coo, priyanka l cfo, interior designers bangalore, best interior company"
        url="/about"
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
            About A1 Home Interior
          </h1>
          <p
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Your trusted partner for creative, functional, and high-quality interior design in Bangalore.
          </p>
        </div>
      </section>

      {/* ✅ Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            className="text-3xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#b79540',
            }}
          >
            Our Story
          </h2>
          <div className="text-gray-700 space-y-5 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <p>
              A1 Home Interior was founded with the mission to redefine the way people experience living spaces.
              What began as a small team has now grown into one of Bangalore’s most trusted interior design firms.
            </p>
            <p>
              Our portfolio spans hundreds of successful projects — from modern apartments to luxury villas.
              Each space we design combines creativity, quality, and functionality to match our clients’ lifestyles.
            </p>
            <p>
              We believe every home tells a story. Our goal is to make yours beautiful, functional, and timeless.
            </p>
          </div>
        </div>
      </section>

      {/* ✅ Mission & Vision */}
      <section className="py-16 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef]">
        <div className="container mx-auto px-4 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-2xl shadow-md border border-[#f1e6c4]">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700">
              To deliver innovative and functional interior design solutions that reflect our clients’ lifestyle and
              personality — with precision, passion, and professionalism.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md border border-[#f1e6c4]">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700">
              To be recognized as Bangalore’s most trusted interior design brand, known for creating spaces that inspire
              and elevate everyday living.
            </p>
          </div>
        </div>
      </section>

      {/* ✅ Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#b79540',
            }}
          >
            Our Values
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
            The core principles that guide our work and relationships
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-b from-white to-[#fffaf2] rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#fdf7e2] rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Team */}
      <section className="py-16 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef]">
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#b79540',
            }}
          >
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12">
            The leadership team dedicated to bringing your dream interiors to life
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-8 border border-[#f1e6c4] hover:shadow-lg transition-all"
              >
                <div className="w-24 h-24 bg-[#fdf7e2] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#b79540] font-bold text-3xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#b79540] font-medium mb-3">{member.role}</p>
                <p className="text-gray-700 text-sm mb-4">{member.description}</p>
                {member.phone && (
                  <a
                    href={`tel:${member.phone.replace(/\s/g, '')}`}
                    className="text-[#d4af37] font-semibold hover:text-[#b79540] transition-colors"
                  >
                    {member.phone}
                  </a>
                )}
              </div>
            ))}
          </div>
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
            Let’s Create Something Beautiful Together
          </h2>
          <p
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Contact us today for a free consultation and bring your dream interiors to life with A1 Home Interior.
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#d4af37] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300 shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </>
  )
}

export default About
