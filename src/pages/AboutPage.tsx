import { products } from '../data/products.ts'
import { contactEmail, socialLinks } from '../data/site.ts'
import { ArrowRight } from '../components/Icons.tsx'
import './Subpage.css'

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="wrap">
          <span className="kicker">About Gulu AI</span>
          <h1>
            Independent <span className="serif">local-first</span> AI software studio
          </h1>
          <p className="lede">
            Gulu AI (gulu.ai) is an independent studio created by developer{' '}
            <a href={socialLinks.x} target="_blank" rel="noopener noreferrer">
              @mylxsw
            </a>
            , shipping developer and productivity software since 2012. Every tool is built to live
            inside the apps you already use, keep your data on your own device by default, and work
            with any cloud or local AI model.
          </p>
          <p><a href="/zh/about/" hrefLang="zh-Hans" lang="zh-Hans">阅读中文版</a></p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="wrap">
          <h2>Products under Gulu AI</h2>
          <div className="entity-list">
            {products.map((product) => (
              <a
                key={product.slug}
                className="card entity-row"
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="left">
                  {product.logo && <img src={product.logo} alt={`${product.name} logo`} />}
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                </div>
                <span className="url">{product.url.replace(/^https?:\/\//, '')} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="wrap">
          <h2>Official Links &amp; Contact</h2>
          <div className="card subpage-card">
            <p>
              Follow build notes, releases, and source code directly through our official channels:
            </p>
            <div className="subpage-actions">
              <a className="btn btn-light" href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                GitHub (mylxsw) <ArrowRight />
              </a>
              <a className="btn" href={socialLinks.x} target="_blank" rel="noopener noreferrer">
                X (@mylxsw)
              </a>
              <a className="btn" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              <a className="btn" href="/faq/">
                Read FAQ
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
