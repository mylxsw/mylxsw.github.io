import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import type { BlogData } from './data/blog.ts'

export { products } from './data/products.ts'
export { contactEmail, faqs, founderHandle, siteName, siteUrl, socialLinks } from './data/site.ts'
export { formatPostDate } from './data/blog.ts'

export function render(pathname: string, blog?: BlogData): string {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} blog={blog} />
    </StrictMode>,
  )
}
