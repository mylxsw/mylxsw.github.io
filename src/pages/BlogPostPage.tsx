import type { BlogNav, BlogPost } from '../data/blog.ts'
import { formatPostDate } from '../data/blog.ts'
import { ArrowRight } from '../components/Icons.tsx'
import './Subpage.css'
import './Blog.css'

interface Props {
  post: BlogPost
  prev?: BlogNav | null
  next?: BlogNav | null
}

export default function BlogPostPage({ post, prev, next }: Props) {
  return (
    <>
      <section className="post-head">
        <div className="wrap">
          <nav className="post-crumbs" aria-label="Breadcrumb">
            <a href="/">Gulu AI</a>
            <span aria-hidden="true">/</span>
            <a href="/blog/">Writing</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <div className="post-meta">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingMinutes} min read</span>
            <span>·</span>
            <span>{post.author}</span>
          </div>
          <h1>{post.title}</h1>
          <p className="lede">{post.description}</p>
          {post.tags.length > 0 && (
            <div className="tag-row">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="post-body">
        <div className="wrap">
          {/* Body comes from content/blog/<slug>.md and is rendered to HTML at build time. */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          <div className="post-foot">
            {post.chineseUrl ? (
              <p className="note">
                中文版本：
                <a href={post.chineseUrl} target="_blank" rel="noopener noreferrer">
                  在 aicode.cc 阅读
                </a>
              </p>
            ) : (
              <p className="note">
                Chinese editions of our engineering notes are published on{' '}
                <a href="https://aicode.cc" target="_blank" rel="noopener noreferrer">
                  aicode.cc
                </a>
                .
              </p>
            )}

            {(prev || next) && (
              <div className="post-nav">
                <div>
                  {prev && (
                    <a className="card" href={`/blog/${prev.slug}/`}>
                      <span className="dir">Newer</span>
                      <span className="title">{prev.title}</span>
                    </a>
                  )}
                </div>
                <div>
                  {next && (
                    <a className="card next" href={`/blog/${next.slug}/`}>
                      <span className="dir">Older</span>
                      <span className="title">{next.title}</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="subpage-actions">
              <a className="btn btn-light" href="/blog/">
                All writing <ArrowRight />
              </a>
              <a className="btn" href="/blog/rss.xml">
                Subscribe by RSS
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
