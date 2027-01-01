import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const contentDir = path.resolve(import.meta.dirname, '../content/blog')

marked.use({ gfm: true, breaks: false, headerIds: false, mangle: false })

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const wordsPerMinute = 220

function toPlainDate(value, file) {
  // YAML parses bare dates as Date objects; ISO strings stay strings.
  const iso = value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '').slice(0, 10)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new Error(`[blog] ${file}: "date" must look like 2027-01-05 (got ${JSON.stringify(value)})`)
  }
  return iso
}

const entities = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&rsquo;': "'",
  '&lsquo;': "'",
  '&ldquo;': '"',
  '&rdquo;': '"',
  '&hellip;': '...',
  '&nbsp;': ' ',
  '&#8217;': "'",
  '&#8216;': "'",
  '&#8220;': '"',
  '&#8221;': '"',
}

function plainText(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, (match) => entities[match.toLowerCase()] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// Markdown may contain raw HTML. Keep posts to content: no executable or page-altering tags.
function sanitize(html) {
  return html
    .replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|form|base|meta|link)\b[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/((?:href|src|xlink:href)\s*=\s*)(["'])\s*(?:javascript|data:text\/html)\s*:[^"']*\2/gi, '$1"#"')
}

export function loadPosts() {
  if (!fs.existsSync(contentDir)) return []

  const posts = fs
    .readdirSync(contentDir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const slug = name.slice(0, -3)
      const file = `content/blog/${name}`
      if (!slugPattern.test(slug)) {
        throw new Error(`[blog] ${file}: file name must be kebab-case (a-z, 0-9, dashes)`)
      }

      const raw = fs.readFileSync(path.join(contentDir, name), 'utf8')
      const { data, content } = matter(raw)

      const title = String(data.title ?? '').trim()
      if (!title) throw new Error(`[blog] ${file}: missing "title"`)

      const body = content.trim()
      if (!body) throw new Error(`[blog] ${file}: no markdown body`)

      const html = sanitize(marked.parse(body, { async: false }))
      const text = plainText(html)
      const firstParagraph = text.split(/(?<=[.!?]) /).slice(0, 2).join(' ')

      const tags = Array.isArray(data.tags)
        ? data.tags.map((tag) => String(tag).trim()).filter(Boolean)
        : data.tag
          ? [String(data.tag).trim()]
          : []

      const description = String(data.description ?? '').trim() || firstParagraph
      if (description.length < 40) {
        throw new Error(`[blog] ${file}: "description" is too short for search results — write one or two sentences`)
      }

      return {
        slug,
        title,
        description,
        date: toPlainDate(data.date ?? data.published, file),
        tags,
        author: String(data.author ?? 'mylxsw').trim(),
        // The Chinese edition lives on aicode.cc, so link instead of duplicating a locale route.
        chineseUrl: data.chineseUrl ? String(data.chineseUrl).trim() : '',
        image: data.image ? String(data.image).trim() : '',
        draft: data.draft === true,
        html,
        readingMinutes: Math.max(1, Math.round(text.split(' ').length / wordsPerMinute)),
        excerpt: String(data.summary ?? '').trim() || firstParagraph,
      }
    })

  const seen = new Map()
  for (const post of posts) {
    if (seen.has(post.slug)) {
      throw new Error(`[blog] duplicate slug "${post.slug}" (${seen.get(post.slug)} and content/blog/${post.slug}.md)`)
    }
    seen.set(post.slug, post.date)
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))
}

export function publishedPosts() {
  return loadPosts().filter((post) => !post.draft)
}

export function rssFeed({ siteUrl, title, description, language }, posts) {
  const items = posts
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}/`
      return [
        '  <item>',
        `    <title>${escapeHtml(post.title)}</title>`,
        `    <link>${url}</link>`,
        `    <guid isPermaLink="true">${url}</guid>`,
        `    <pubDate>${new Date(`${post.date}T09:00:00+08:00`).toUTCString()}</pubDate>`,
        `    <description>${escapeHtml(post.excerpt)}</description>`,
        post.tags.map((tag) => `    <category>${escapeHtml(tag)}</category>`).join('\n'),
        '  </item>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(title)}</title>
    <link>${siteUrl}/blog/</link>
    <description>${escapeHtml(description)}</description>
    <language>${language}</language>
    <generator>gulu.ai prerender</generator>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
}
