import type { BlogPostMeta } from '../data/blog.ts'
import { formatPostDate, postYear } from '../data/blog.ts'
import { contactEmail } from '../data/site.ts'
import { ArrowRight } from '../components/Icons.tsx'
import './Subpage.css'
import './Blog.css'

interface Props {
  posts: BlogPostMeta[]
}

export default function BlogPage({ posts }: Props) {
  const years: { year: string; posts: BlogPostMeta[] }[] = []
  for (const post of posts) {
    const year = postYear(post.date)
    const group = years.find((entry) => entry.year === year)
    if (group) group.posts.push(post)
    else years.push({ year, posts: [post] })
  }

  return (
    <>
      <section className="subpage-hero">
        <div className="wrap">
          <span className="kicker">Writing</span>
          <h1>
            Notes from <span className="serif">the studio</span>
          </h1>
          <p className="lede">
            Engineering notes from Gulu AI: what we build, what broke, and what we learned while
            shipping local-first and open-source AI tools for Mac, mobile, and server.
          </p>
          <div className="subpage-actions">
            <a className="btn" href="/blog/rss.xml">
              Subscribe by RSS
            </a>
            <a className="btn" href="https://aicode.cc" target="_blank" rel="noopener noreferrer">
              中文文章 · aicode.cc
            </a>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="wrap">
          {posts.length === 0 ? (
            <div className="card blog-empty">
              Nothing published yet. Write to {contactEmail} if you want to hear about the first post.
            </div>
          ) : (
            <div className="blog-list">
              {years.map(({ year, posts: group }) => (
                <div key={year} className="blog-group">
                  <h2 className="blog-year">{year}</h2>
                  {group.map((post) => (
                    <article key={post.slug} className="card blog-entry">
                      <div className="meta">
                        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                        <span>·</span>
                        <span>{post.readingMinutes} min read</span>
                      </div>
                      <h2>
                        <a href={`/blog/${post.slug}/`}>{post.title}</a>
                      </h2>
                      <p>{post.excerpt}</p>
                      {post.tags.length > 0 && (
                        <div className="tag-row">
                          {post.tags.map((tag) => (
                            <span key={tag} className="tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ))}
            </div>
          )}

          <div className="subpage-actions">
            <a className="btn btn-light" href="/#products">
              Explore all products <ArrowRight />
            </a>
            <a className="btn" href="/faq/">
              FAQ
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
