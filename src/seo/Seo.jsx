import { Head } from 'vite-react-ssg'
import { SITE_URL, BUSINESS_NAME, OG_IMAGE, RATING, PHONE_HOUSTON_E164, PHONE_DALLAS_E164 } from '../ui/theme'
import { CITIES } from '../data/locations'
import { SERVICES } from '../data/services'

// ─── Per-page SEO ────────────────────────────────────────────────────────────
// Renders title, meta description, canonical, Open Graph, Twitter, and any
// JSON-LD schema into the static HTML <head> at build time (via vite-react-ssg).
//
//   <Seo title="..." description="..." path="/services" schema={[...]} />
//
// `path` should start with "/". `schema` is an array of JSON-LD objects.
export default function Seo({
  title,
  description,
  path = '/',
  image = OG_IMAGE,
  type = 'website',
  schema = [],
  noindex = false,
}) {
  const url = `${SITE_URL}${path === '/' ? '' : path.replace(/\/$/, '')}` || SITE_URL
  const fullTitle = title.includes('LD Roofing') ? title : `${title} | ${BUSINESS_NAME}`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={BUSINESS_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schema.map((obj, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Head>
  )
}

// ─── Reusable schema builders ────────────────────────────────────────────────
// Public profiles for the same business. These tie the site to the entity that
// Google, Bing, and AI assistants already know from other sources.
export const SAME_AS = [
  'https://www.facebook.com/LDRoofingExteriors/',
  'https://nextdoor.com/pages/ld-roofing-exteriors-houston-tx/',
  'https://www.bbb.org/us/tx/houston/profile/roofing-contractors/ld-roofing-exteriors-llc-0915-90068399',
]

export const orgSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS_NAME,
  legalName: 'LD Roofing & Exteriors, LLC',
  description: 'Family-owned residential and commercial roofing contractor serving the greater Houston and Dallas-Fort Worth areas of Texas. Free roof inspections, roof repair, roof replacement, storm and hail damage restoration, and insurance claim help.',
  url: SITE_URL,
  image: OG_IMAGE,
  logo: `${SITE_URL}/photos/logo.png`,
  telephone: PHONE_HOUSTON_E164,
  email: 'Info@ld-roofing.com',
  foundingDate: '2022',
  founders: [
    { '@type': 'Person', name: 'Lane Pauly' },
    { '@type': 'Person', name: 'Dana Pauly' },
  ],
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer service', name: 'Houston Division', telephone: PHONE_HOUSTON_E164, areaServed: 'Greater Houston, TX' },
    { '@type': 'ContactPoint', contactType: 'customer service', name: 'Dallas Division', telephone: PHONE_DALLAS_E164, areaServed: 'Dallas-Fort Worth, TX' },
  ],
  areaServed: CITIES.map(c => c.neighborhood
    ? { '@type': 'Place', name: `${c.where}, TX` }
    : { '@type': 'City', name: `${c.name}, TX` }),
  knowsAbout: SERVICES.map(s => s.title),
  sameAs: SAME_AS,
  address: { '@type': 'PostalAddress', addressLocality: 'Houston', addressRegion: 'TX', addressCountry: 'US' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: RATING.value,
    reviewCount: String(RATING.count),
  },
})

export const breadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path}`,
  })),
})

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export const serviceSchema = ({ name, description, areaName }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: name,
  description,
  provider: { '@type': 'RoofingContractor', name: BUSINESS_NAME, url: SITE_URL },
  areaServed: { '@type': 'State', name: 'Texas' },
  ...(areaName && { areaServed: { '@type': 'Place', name: areaName } }),
})

export const localBusinessSchema = ({ areaName, url, phone }) => ({
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  name: BUSINESS_NAME,
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
  url,
  image: OG_IMAGE,
  telephone: phone,
  email: 'Info@ld-roofing.com',
  areaServed: { '@type': 'Place', name: areaName },
  address: { '@type': 'PostalAddress', addressRegion: 'TX', addressCountry: 'US' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: RATING.value, reviewCount: String(RATING.count) },
})
