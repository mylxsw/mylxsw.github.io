import Nav from './components/Nav.tsx'
import Hero from './components/Hero.tsx'
import ModelMarquee from './components/ModelMarquee.tsx'
import Products from './components/Products.tsx'
import Platform from './components/Platform.tsx'
import Stats from './components/Stats.tsx'
import Closing from './components/Closing.tsx'
import Footer from './components/Footer.tsx'
import AboutPage from './pages/AboutPage.tsx'
import WebsiteNotice from './pages/WebsiteNotice.tsx'
import AboutZhPage from './pages/AboutZhPage.tsx'
import FaqPage from './pages/FaqPage.tsx'
import BlogPage from './pages/BlogPage.tsx'
import BlogPostPage from './pages/BlogPostPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import type { BlogData } from './data/blog.ts'

export interface AppProps {
  pathname?: string
  blog?: BlogData
}

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/'
  return cleaned === '/404.html' ? '/404' : cleaned
}

export default function App({ pathname, blog }: AppProps) {
  const current = normalizePath(
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
  )

  return (
    <>
      <Nav />
      <main id="top">
        {current === '/' ? (
          <>
            <Hero />
            <ModelMarquee />
            <Products />
            <Platform />
            <Stats />
            <Closing />
          </>
        ) : current === '/about' ? (
          <AboutPage />
        ) : current === '/zh/about' ? (
          <AboutZhPage />
        ) : current === '/privacy' || current === '/terms' ? (
          <WebsiteNotice privacy={current === '/privacy'} />
        ) : current === '/faq' ? (
          <FaqPage />
        ) : current === '/blog' ? (
          <BlogPage posts={blog?.posts ?? []} />
        ) : current.startsWith('/blog/') && blog?.post ? (
          <BlogPostPage post={blog.post} prev={blog.prev} next={blog.next} />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
    </>
  )
}
