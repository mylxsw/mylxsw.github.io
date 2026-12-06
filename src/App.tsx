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
import NotFoundPage from './pages/NotFoundPage.tsx'

export interface AppProps {
  pathname?: string
}

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/'
  return cleaned === '/404.html' ? '/404' : cleaned
}

export default function App({ pathname }: AppProps) {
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
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
    </>
  )
}
