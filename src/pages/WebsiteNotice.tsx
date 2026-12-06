import { contactEmail } from '../data/site.ts'
import './Subpage.css'

export default function WebsiteNotice({ privacy }: { privacy: boolean }) {
  return (
    <>
      <section className="subpage-hero">
        <div className="wrap">
          <h1>{privacy ? 'Website privacy' : 'Website terms of use'}</h1>
          <p className="lede">{privacy
            ? 'How information is handled when you visit the Gulu AI product directory or contact the studio.'
            : 'Gulu AI publishes this directory to help you find its software, documentation, and official download sites.'}</p>
        </div>
      </section>
      <section className="subpage-section">
        <div className="wrap">
          {privacy ? (
            <>
              <h2>When you visit</h2>
              <p>You can browse this directory without an account. GitHub Pages hosts the site and logs visitor IP addresses for security. Your browser also requests typefaces from Google Fonts.</p>
              <p><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">GitHub Pages data collection</a> · <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy information</a></p>
              <h2>When you follow a link or send email</h2>
              <p>Product downloads, AI services, and social profiles open on their own sites and have their own privacy notices. The contact link opens your email app. If you send a message, the studio receives your email address and the details you include so it can reply.</p>
            </>
          ) : (
            <>
              <h2>Finding and using a product</h2>
              <p>Each product page lists its current downloads, supported platforms, and release information. Check the product documentation before installing or connecting a model provider.</p>
              <h2>Software licenses</h2>
              <p>Each repository or distribution includes the license for its code. Refer to that license for permissions to use, modify, or distribute the software. Linked services provide their own terms.</p>
              <p><a href="https://github.com/mylxsw/mylxsw.github.io/blob/main/LICENSE">License for this website’s source code</a></p>
            </>
          )}
          <h2>Contact</h2>
          <p>For questions about this website, email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
        </div>
      </section>
    </>
  )
}
