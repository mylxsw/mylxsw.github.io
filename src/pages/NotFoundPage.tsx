import { ArrowRight } from '../components/Icons.tsx'
import './Subpage.css'

export default function NotFoundPage() {
  return (
    <section className="subpage-hero">
      <div className="wrap">
        <span className="kicker">404</span>
        <h1>
          Page <span className="serif">not found</span>
        </h1>
        <p className="lede">
          The page you are looking for does not exist on gulu.ai. Head back to the homepage to
          explore Gulu AI products.
        </p>
        <div className="subpage-actions">
          <a className="btn btn-light" href="/">
            Back to Gulu AI <ArrowRight />
          </a>
          <a className="btn" href="/about/">
            About Gulu AI
          </a>
        </div>
      </div>
    </section>
  )
}
