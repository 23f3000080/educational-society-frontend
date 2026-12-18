export const SITE_NAME = 'Educational Society'
export const SITE_URL = 'https://www.educationalsociety.in'
export const DEFAULT_DESCRIPTION =
  'Learn programming, computer skills and practical technology through Educational Society courses for students, beginners and job seekers.'
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`

function upsertMeta(attribute, name, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function upsertJsonLd(data) {
  const id = 'educational-society-json-ld'
  let element = document.head.querySelector(`#${id}`)
  if (!element) {
    element = document.createElement('script')
    element.id = id
    element.type = 'application/ld+json'
    document.head.appendChild(element)
  }
  element.textContent = JSON.stringify(data)
}

export function canonicalUrl(path = '/') {
  const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  return `${SITE_URL}${cleanPath}`
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

export function buildCourseSchema(course, path) {
  if (!course) return null
  return {
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    url: canonicalUrl(path),
    image: course.image?.startsWith('http') ? course.image : canonicalUrl(course.image || '/og-image.png'),
    educationalLevel: course.level,
    courseMode: course.mode,
    timeRequired: course.duration,
    offers: course.offerPrice
      ? {
          '@type': 'Offer',
          price: course.offerPrice,
          priceCurrency: 'INR',
          url: canonicalUrl(path),
          availability: 'https://schema.org/InStock',
        }
      : undefined,
  }
}

export function updateMeta(meta = {}) {
  const title = meta.title ? `${meta.title} | ${SITE_NAME}` : SITE_NAME
  const description = meta.description || DEFAULT_DESCRIPTION
  const url = meta.canonical || canonicalUrl(meta.path || window.location.pathname)
  const image = meta.image || DEFAULT_IMAGE

  document.title = title
  upsertMeta('name', 'description', description)
  upsertMeta('name', 'robots', meta.robots || 'index,follow')
  upsertMeta('name', 'author', SITE_NAME)
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', image)
  upsertMeta('property', 'og:type', meta.type || 'website')
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('property', 'og:locale', 'en_IN')
  upsertLink('canonical', url)

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    ...(meta.breadcrumbs || []),
  ]
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: canonicalUrl('/ES_New_logo_notext.jpeg'),
      telephone: '+91 9142125921',
      email: 'support.educationalsociety@gmail.com',
      description: 'Educational Society is an online EdTech platform offering practical courses and learning resources for students, beginners and aspiring developers in India.',
      sameAs: [
        'https://www.facebook.com/share/1FzMrozcbm/',
        'https://www.instagram.com/growwith_educational_society',
        'https://www.youtube.com/@educational_society_class',
        'https://x.com/Educationacr79',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: title,
      description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    { ...buildBreadcrumbSchema(breadcrumbItems), '@id': `${url}#breadcrumb` },
  ]
  if (meta.course) graph.push(buildCourseSchema(meta.course, meta.path || window.location.pathname))
  if (meta.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: meta.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    })
  }
  upsertJsonLd({ '@context': 'https://schema.org', '@graph': graph.filter(Boolean) })
}

export default { updateMeta, canonicalUrl }
