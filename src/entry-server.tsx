import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export { products } from './data/products.ts'
export { contactEmail, faqs, founderHandle, siteName, siteUrl, socialLinks } from './data/site.ts'

export function render(pathname: string): string {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>,
  )
}
