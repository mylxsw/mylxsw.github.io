import { products } from '../data/products.ts'
import { contactEmail, socialLinks } from '../data/site.ts'
import { LogoMark } from './Icons.tsx'
import './Footer.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="about">
          <a className="brand" href="/"><LogoMark />Gulu AI</a>
          <p>
            Local-first, open-source AI productivity tools by @mylxsw — built to work inside the
            apps you already use.
          </p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            {products.map((p) => (
              <li key={p.slug}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="/about/">About Gulu AI</a></li>
            <li><a href="/faq/">FAQ</a></li>
            <li><a href="/blog/">Writing</a></li>
            <li><a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={socialLinks.x} target="_blank" rel="noopener noreferrer">X (@mylxsw)</a></li>
            <li><a href={`mailto:${contactEmail}`}>Contact</a></li>
            <li><a href="/zh/about/" lang="zh-Hans">中文介绍</a></li>
            <li><a href="/privacy/">Website privacy</a></li>
            <li><a href="/terms/">Website terms</a></li>
            <li><a href="/llms.txt">llms.txt</a></li>
          </ul>
        </div>
      </div>
      <div className="legal">
        <div className="wrap">
          <span>© {year} Gulu AI. All rights reserved.</span>
          <span>gulu.ai</span>
        </div>
      </div>
    </footer>
  )
}
