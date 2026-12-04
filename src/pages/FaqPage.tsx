import { faqs, contactEmail } from '../data/site.ts'
import { ArrowRight } from '../components/Icons.tsx'
import './Subpage.css'

export default function FaqPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="wrap">
          <span className="kicker">FAQ</span>
          <h1>
            Frequently asked <span className="serif">questions</span>
          </h1>
          <p className="lede">
            Direct answers about Gulu AI (gulu.ai), our local-first and open-source products,
            supported AI models, and how to reach the team.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="wrap">
          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.question} className="card faq-item">
                <h2>{item.question}</h2>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
          <div className="subpage-actions">
            <a className="btn btn-light" href="/#products">
              Explore all products <ArrowRight />
            </a>
            <a className="btn" href="/about/">
              About Gulu AI
            </a>
            <a className="btn" href={`mailto:${contactEmail}`}>
              Contact us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
