import { ArrowRight } from './Icons.tsx'
import WorkspaceDemo from './WorkspaceDemo.tsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <a className="pill" href="#products">
          <b>New</b> Meet Typeflux &amp; Foliarc — local-first AI tools for Mac and deep reading →
        </a>
        <h1>
          Local-first AI tools that do the <span className="serif">busywork</span> for you
        </h1>
        <p className="lede">
          Gulu AI builds open-source and local-first productivity tools that bring AI into the apps
          you already use — across Mac, mobile, desktop, and server.
        </p>
        <div className="cta">
          <a className="btn btn-light" href="#products">
            Explore products <ArrowRight />
          </a>
          <a className="btn" href="/about/">
            About Gulu AI
          </a>
        </div>
        <WorkspaceDemo />
      </div>
    </section>
  )
}
