import { Helmet } from 'react-helmet-async'

const SEO = ({
  title,
  description,
  keywords,
  ogImage,
  url,
  type = 'website',
  jsonLd = null,
}) => {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://www.a1homeinterior.com'
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl
  const imageUrl = ogImage ? `${siteUrl}${ogImage}` : `${siteUrl}/images/hero.jpg`

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content="A1 Home Interior" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="A1 Home Interior" />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  )
}

export default SEO