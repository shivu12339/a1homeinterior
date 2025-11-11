/**
 * Generate JSON-LD structured data for LocalBusiness
 * @param {Object} options - Business details
 * @returns {Object} JSON-LD structured data
 */
export const generateLocalBusinessSchema = (options = {}) => {
  const {
    name = 'A1 Home Interior',
    description = 'End-to-end home interior solutions in Bangalore. Expert in modular kitchens, wardrobes, TV units, false ceilings, and complete home interiors.',
    url = 'https://www.a1homeinterior.com',
    telephone = '+918660090946',
    email = 'a1homeinterior@gmail.com',
    address = {
      streetAddress: 'Ahad Serenity, Flat No. W4-001, Rayasandra Village, Hobli, Sarjapura, Anekal',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560099',
      addressCountry: 'IN',
    },
    geo = {
      latitude: '12.8875', // approx coordinates for Rayasandra
      longitude: '77.6604',
    },
    priceRange = '₹₹',
  } = options

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': url,
    name,
    description,
    url,
    telephone,
    email,
    image: `${url}/images/logo1.png`,
    priceRange,
    address: {
      '@type': 'PostalAddress',
      ...address,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    logo: `${url}/images/logo1.png`,
    sameAs: [
      'https://www.facebook.com/a1homeinterior',
      'https://www.instagram.com/a1homeinterior',
      'https://www.linkedin.com/company/a1homeinterior',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: {
      '@type': 'City',
      name: 'Bangalore',
    },
    hasMap: `https://www.google.com/maps/place/Ahad+Serenity,+Rayasandra,+Bangalore,+Karnataka+560099`,
  }
}

/**
 * Generate JSON-LD structured data for a specific Service
 * @param {Object} service - Service details
 * @returns {Object} JSON-LD structured data
 */
export const generateServiceSchema = (service) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    provider: {
      '@type': 'LocalBusiness',
      name: 'A1 Home Interior',
      url: 'https://www.a1homeinterior.com',
      image: 'https://www.a1homeinterior.com/images/logo1.png',
    },
    areaServed: {
      '@type': 'City',
      name: 'Bangalore',
    },
    description: service.description,
  }
}

/**
 * Default SEO metadata configuration for pages
 */
export const defaultSEO = {
  title: 'A1 Home Interior - End-to-End Interior Design in Bangalore',
  description:
    'A1 Home Interior offers complete home interior design and execution in Bangalore. From modular kitchens and wardrobes to false ceilings, wallpapers, and elegant finishes — all under one roof.',
  keywords:
    'A1 Home Interior, interior design Bangalore, modular kitchen, wardrobe design, TV unit, false ceiling, wallpaper, wooden flooring, Bangalore interiors, luxury home interior',
  ogImage: '/images/hero.jpg',
  twitterCard: 'summary_large_image',
  url: 'https://www.a1homeinterior.com',
  author: 'A1 Home Interior Team',
}
