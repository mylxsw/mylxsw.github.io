import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { publishedPosts, rssFeed } from './blog.mjs'

const projectRoot = path.resolve(import.meta.dirname, '..')
const outDir = path.join(projectRoot, 'docs')
const ssrDir = path.join(projectRoot, '.ssr-tmp')
const templatePath = path.join(outDir, 'index.html')

const template = fs.readFileSync(templatePath, 'utf8')
const ssrModuleUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
const { render, products, faqs, siteUrl, siteName, contactEmail, socialLinks } =
  await import(ssrModuleUrl)

const posts = publishedPosts()
const postMetas = posts.map(({ html: _html, ...meta }) => meta)
const blogFeed = {
  title: `${siteName} — Writing`,
  description: 'Engineering notes from Gulu AI on local-first and open-source AI tools.',
  language: 'en',
}

const ogImage = `${siteUrl}/og-image.png`
const ogImageAlt =
  'Gulu AI — Local-first AI tools built for real work: Typeflux, Foliarc, Squirrel, AIdea, NowCoiner, and PloyS3'

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const organizationNode = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  url: `${siteUrl}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/icon-512.png`,
    width: 512,
    height: 512,
  },
  email: contactEmail,
  founder: { '@id': `${siteUrl}/#founder` },
  sameAs: [socialLinks.github, socialLinks.x],
  description:
    'Independent software studio by @mylxsw building open-source and local-first AI productivity tools for Mac, mobile, desktop, and server.',
}

const founderNode = {
  '@type': 'Person',
  '@id': `${siteUrl}/#founder`,
  name: 'mylxsw',
  alternateName: '@mylxsw',
  url: socialLinks.github,
  sameAs: [socialLinks.github, socialLinks.x, `${siteUrl}/`],
}

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: siteName,
  url: `${siteUrl}/`,
  inLanguage: ['en', 'zh-Hans'],
  publisher: { '@id': `${siteUrl}/#organization` },
}

const productsListNode = {
  '@type': 'ItemList',
  '@id': `${siteUrl}/#products`,
  name: 'Gulu AI Products',
  numberOfItems: products.length,
  itemListElement: products.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#product-${product.slug}`,
      name: product.name,
      url: product.url,
      description: product.description,
      applicationCategory: product.applicationCategory,
      operatingSystem: product.operatingSystem,
      image: product.logo ? `${siteUrl}${product.logo}` : `${siteUrl}/icon-512.png`,
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  })),
}

const faqPageNode = {
  '@type': 'FAQPage',
  '@id': `${siteUrl}/faq/#faq`,
  url: `${siteUrl}/faq/`,
  inLanguage: 'en',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

const blogListNode = {
  '@type': 'Blog',
  '@id': `${siteUrl}/blog/#blog`,
  url: `${siteUrl}/blog/`,
  name: blogFeed.title,
  description: blogFeed.description,
  inLanguage: 'en',
  publisher: { '@id': `${siteUrl}/#organization` },
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${siteUrl}/blog/${post.slug}/`,
    datePublished: post.date,
    inLanguage: 'en',
  })),
}

function blogPostingNode(post) {
  return {
    '@type': 'BlogPosting',
    '@id': `${siteUrl}/blog/${post.slug}/#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${post.slug}/` },
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    author: { '@type': 'Person', name: post.author, url: socialLinks.github },
    publisher: { '@id': `${siteUrl}/#organization` },
    isPartOf: { '@id': `${siteUrl}/blog/#blog` },
    image: post.image ? new URL(post.image, `${siteUrl}/`).href : ogImage,
    articleSection: post.tags,
    keywords: post.tags.join(', '),
  }
}

const nav = (post) => (post ? { slug: post.slug, title: post.title, date: post.date } : null)

const blogRoutes = [
  {
    pathname: '/blog',
    outFile: path.join(outDir, 'blog', 'index.html'),
    title: 'Writing — Gulu AI | Engineering Notes on Local-First AI Tools',
    description:
      'Engineering notes from Gulu AI: local-first architecture, on-device models, macOS and mobile tooling, and what we learned shipping open-source AI products.',
    canonical: `${siteUrl}/blog/`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode,
        websiteNode,
        blogListNode,
        makeBreadcrumb([
          { name: 'Gulu AI', url: `${siteUrl}/` },
          { name: 'Writing', url: `${siteUrl}/blog/` },
        ]),
      ],
    },
    blog: { posts: postMetas },
    staticPage: true,
  },
  ...posts.map((post, index) => ({
    pathname: `/blog/${post.slug}`,
    outFile: path.join(outDir, 'blog', post.slug, 'index.html'),
    title: `${post.title} — Gulu AI`,
    description: post.description,
    canonical: `${siteUrl}/blog/${post.slug}/`,
    robots: 'index, follow',
    publishedTime: post.date,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode,
        websiteNode,
        blogPostingNode(post),
        makeBreadcrumb([
          { name: 'Gulu AI', url: `${siteUrl}/` },
          { name: 'Writing', url: `${siteUrl}/blog/` },
          { name: post.title, url: `${siteUrl}/blog/${post.slug}/` },
        ]),
      ],
    },
    blog: {
      posts: postMetas,
      post,
      prev: nav(posts[index - 1]),
      next: nav(posts[index + 1]),
    },
    staticPage: true,
  })),
]

const routes = [
  {
    pathname: '/',
    outFile: path.join(outDir, 'index.html'),
    title: 'Gulu AI — Local-First AI Tools for Mac, Desktop & Server',
    description:
      'Open-source and local-first AI productivity tools by @mylxsw: Typeflux, Foliarc, Squirrel LLM Gateway, AIdea, NowCoiner, and PloyS3.',
    canonical: `${siteUrl}/`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [organizationNode, founderNode, websiteNode, productsListNode],
    },
  },
  {
    pathname: '/about',
    outFile: path.join(outDir, 'about', 'index.html'),
    title: 'About Gulu AI — Independent Local-First AI Studio by @mylxsw',
    description:
      'About Gulu AI (gulu.ai): official product lineup (Typeflux, Foliarc, Squirrel, AIdea, NowCoiner, PloyS3), founder @mylxsw, and official contact channels.',
    canonical: `${siteUrl}/about/`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode,
        founderNode,
        websiteNode,
        {
          '@type': 'AboutPage',
          '@id': `${siteUrl}/about/#webpage`,
          url: `${siteUrl}/about/`,
          name: 'About Gulu AI',
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#organization` },
        },
        makeBreadcrumb([
          { name: 'Gulu AI', url: `${siteUrl}/` },
          { name: 'About', url: `${siteUrl}/about/` },
        ]),
      ],
    },
  },
  {
    pathname: '/faq',
    outFile: path.join(outDir, 'faq', 'index.html'),
    title: 'FAQ — Gulu AI (gulu.ai)',
    description:
      'Frequently asked questions about Gulu AI, Typeflux, Foliarc, Squirrel LLM Gateway, local-first privacy, supported models, and brand disambiguation.',
    canonical: `${siteUrl}/faq/`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode,
        websiteNode,
        faqPageNode,
        makeBreadcrumb([
          { name: 'Gulu AI', url: `${siteUrl}/` },
          { name: 'FAQ', url: `${siteUrl}/faq/` },
        ]),
      ],
    },
  },
  ...[
    ['/privacy', 'Website Privacy — Gulu AI', 'How the Gulu AI website handles visits, font requests, external links, and email inquiries.'],
    ['/terms', 'Website Terms of Use — Gulu AI', 'How to use the Gulu AI product directory and find the licenses for its software.'],
    ['/zh/about', '关于 Gulu AI 工作室与开源 AI 工具', '了解开发者 mylxsw 的独立工作室，找到 Typeflux、Foliarc、Squirrel、AIdea 等产品的官方网站和联系渠道。'],
  ].map(([pathname, title, description]) => ({
    pathname, title, description,
    outFile: path.join(outDir, pathname.slice(1), 'index.html'),
    canonical: `${siteUrl}${pathname}/`,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [organizationNode, websiteNode, {
        '@type': pathname === '/zh/about' ? 'AboutPage' : 'WebPage',
        url: `${siteUrl}${pathname}/`,
        name: title,
        description,
        inLanguage: pathname === '/zh/about' ? 'zh-Hans' : 'en',
        isPartOf: { '@id': `${siteUrl}/#website` },
      }],
    },
  })),
  ...blogRoutes,
  {
    pathname: '/404',
    outFile: path.join(outDir, '404.html'),
    title: 'Page Not Found — Gulu AI',
    description: 'The requested page could not be found on gulu.ai.',
    canonical: `${siteUrl}/`,
    robots: 'noindex, follow',
    jsonLd: null,
  },
]

function buildSeoHead(route) {
  const lines = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="robots" content="${escapeHtml(route.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(route.canonical)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${escapeHtml(blogFeed.title)}" href="${siteUrl}/blog/rss.xml" />`,
    `<meta property="og:type" content="${route.ogType ?? 'website'}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `<meta property="og:locale" content="${route.pathname === '/zh/about' ? 'zh_CN' : 'en_US'}" />`,
    `<meta property="og:url" content="${escapeHtml(route.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:creator" content="@mylxsw" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
  ]
  if (route.publishedTime) {
    lines.push(`<meta property="article:published_time" content="${route.publishedTime}" />`)
  }
  if (['/about', '/zh/about'].includes(route.pathname)) {
    lines.push(
      `<link rel="alternate" hreflang="en" href="${siteUrl}/about/" />`,
      `<link rel="alternate" hreflang="zh-Hans" href="${siteUrl}/zh/about/" />`,
    )
  }
  if (route.jsonLd) {
    const serialized = JSON.stringify(route.jsonLd).replace(/</g, '\\u003c')
    lines.push(`<script type="application/ld+json">${serialized}</script>`)
  }
  return lines.map((line) => `    ${line}`).join('\n')
}

const seoHeadRegex = /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/

for (const route of routes) {
  const appHtml = render(route.pathname, route.blog)
  if (!appHtml.includes('<h1')) {
    throw new Error(`[prerender] Missing <h1> for route ${route.pathname}`)
  }
  let html = template.replace(seoHeadRegex, buildSeoHead(route))
  if (route.pathname === '/zh/about') html = html.replace('<html lang="en">', '<html lang="zh-Hans">')
  html = html.replace('<!--APP_HTML-->', appHtml)
  if (route.staticPage) {
    // Blog pages have no interactive React: keep the article HTML, drop the client bundle.
    html = html.replace(/^\s*<script type="module"[^\n]*?><\/script>\n/m, '')
  }
  fs.mkdirSync(path.dirname(route.outFile), { recursive: true })
  fs.writeFileSync(route.outFile, html, 'utf8')
  console.log(`[prerender] Wrote ${path.relative(projectRoot, route.outFile)} (${html.length}B)`)
}

const sitemapSource = fs.readFileSync(path.join(projectRoot, 'public', 'sitemap.xml'), 'utf8')
const blogSitemapEntries = [
  { loc: `${siteUrl}/blog/`, lastmod: posts.length ? posts[0].date : new Date().toISOString().slice(0, 10), changefreq: 'weekly', priority: '0.9' },
  ...posts.map((post) => ({ loc: `${siteUrl}/blog/${post.slug}/`, lastmod: post.date, changefreq: 'yearly', priority: '0.7' })),
]
  .map(
    (entry) =>
      `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
  )
  .join('\n')
fs.writeFileSync(
  path.join(outDir, 'sitemap.xml'),
  sitemapSource.replace('</urlset>', `${blogSitemapEntries}\n</urlset>`),
  'utf8',
)

fs.mkdirSync(path.join(outDir, 'blog'), { recursive: true })
fs.writeFileSync(
  path.join(outDir, 'blog', 'rss.xml'),
  rssFeed({ siteUrl, ...blogFeed }, posts),
  'utf8',
)

const llmsSource = fs.readFileSync(path.join(projectRoot, 'public', 'llms.txt'), 'utf8')
const llmsPosts = posts
  .map((post) => `- [${post.title}](${siteUrl}/blog/${post.slug}/): ${post.description}`)
  .join('\n')
fs.writeFileSync(
  path.join(outDir, 'llms.txt'),
  `${llmsSource.trimEnd()}\n\n## Writing (English)\n` +
    `Gulu AI publishes engineering notes in English. Chinese editions are published on https://aicode.cc.\n\n` +
    `- [All writing](${siteUrl}/blog/): index of Gulu AI engineering notes.\n` +
    `- [RSS feed](${siteUrl}/blog/rss.xml): Atom/RSS subscription for the same articles.\n` +
    `${llmsPosts}\n`,
  'utf8',
)

console.log(`[prerender] Blog: ${posts.length} post(s), sitemap.xml, blog/rss.xml, llms.txt`)

fs.rmSync(ssrDir, { recursive: true, force: true })
