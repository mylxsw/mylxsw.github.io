export interface BlogPostMeta {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  author: string
  chineseUrl: string
  image: string
  excerpt: string
  readingMinutes: number
}

export interface BlogPost extends BlogPostMeta {
  html: string
}

export interface BlogNav {
  slug: string
  title: string
  date: string
}

export interface BlogData {
  posts: BlogPostMeta[]
  post?: BlogPost
  prev?: BlogNav | null
  next?: BlogNav | null
}

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Fixed-format English date so the output never depends on the build host locale. */
export function formatPostDate(iso: string): string {
  const [year, month, day] = iso.split('-')
  return `${months[Number(month) - 1]} ${Number(day)}, ${year}`
}

export function postYear(iso: string): string {
  return iso.slice(0, 4)
}
