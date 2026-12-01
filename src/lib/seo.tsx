import { Helmet } from 'react-helmet-async'
import { brand } from '@/content/brand'

interface SeoProps {
  title?: string
  description?: string
  path?: string
  image?: string
  jsonLd?: object | object[]
  noindex?: boolean
}

export function Seo({ title, description, path = '/', image = '/og-logo.png', jsonLd, noindex }: SeoProps) {
  const fullTitle = title ? `${title} — ${brand.name}` : `${brand.name} — ${brand.tagline}`
  const desc = description ?? 'Raw, unprocessed honey from our own hives in East Godavari, Andhra Pradesh. From our hive to your home.'
  const url = `${brand.siteUrl}${path}`
  const img = image.startsWith('http') ? image : `${brand.siteUrl}${image}`
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={brand.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(o)}</script>
      ))}
    </Helmet>
  )
}

export const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brand.name,
  url: brand.siteUrl,
  logo: `${brand.siteUrl}/og-logo.png`,
  foundingDate: String(brand.founded),
  founder: { '@type': 'Person', name: brand.founder.name },
  email: brand.contact.email,
  telephone: brand.contact.phones[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: brand.contact.address[0],
    addressLocality: 'Biccavolu',
    postalCode: '533343',
    addressRegion: 'Andhra Pradesh',
    addressCountry: 'IN',
  },
  sameAs: [brand.social.instagram.url, brand.social.youtube.url],
}

export const breadcrumbLd = (items: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${brand.siteUrl}${it.path}` })),
})
