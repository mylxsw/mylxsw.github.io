import { products } from '../data/products.ts'
import { contactEmail, socialLinks } from '../data/site.ts'
import './Subpage.css'

const summaries: Record<string, string> = {
  typeflux: '在 Mac 上按住 fn 键即可听写，松开后文字会出现在当前输入框。也可以调用 AI 改写或翻译文字。',
  foliarc: '阅读 PDF、EPUB 和网页文章，把摘录整理成思维导图，点击笔记即可回到原文。',
  squirrel: '自托管大模型网关，支持 OpenAI 和 Anthropic 接口，提供请求路由、故障切换和成本统计。',
  aidea: '开源的跨平台 AI 客户端。V2.0 可用于多模型对话和图像生成，新一代个人 AI Agent（V3）正在开发中。',
  nowcoiner: '在 macOS 菜单栏中查看自选加密货币的行情。',
  ploys3: '在桌面上浏览、上传和管理兼容 S3 的对象存储文件。',
}

export default function AboutZhPage() {
  return (
    <article lang="zh-Hans">
      <section className="subpage-hero"><div className="wrap">
        <h1>关于 Gulu AI 工作室</h1>
        <p className="lede">Gulu AI 是开发者 <a href={socialLinks.github}>@mylxsw</a> 的独立软件工作室。你可以在这里找到语音输入、深度阅读、多模型对话和自托管模型网关的官方网站。</p>
        <p><a href="/about/" hrefLang="en" lang="en">Read in English</a></p>
      </div></section>
      <section className="subpage-section"><div className="wrap">
        <h2>产品与官网</h2>
        <div className="entity-list">{products.map(product => (
          <a className="card entity-row" key={product.slug} href={product.url}>
            <div className="left"><img src={product.logo} alt="" /><div>
              <h3>{product.name}</h3><p>{summaries[product.slug]}</p>
            </div></div>
          </a>
        ))}</div>
        <h2>如何确认是这个工作室？</h2>
        <p>工作室官网是 gulu.ai，开发者账号是 mylxsw。搜索结果中的 gulu.run 和 guluapi.com 由其他团队运营。查找 AIdea 时，可以用上方官网与 <a href="https://github.com/mylxsw/aidea">mylxsw/aidea 开源仓库</a> 交叉核对。</p>
        <h2>联系开发者</h2>
        <p>可以在 <a href={socialLinks.github}>GitHub</a> 查看代码，在 <a href={socialLinks.x}>X</a> 关注开发动态，或发邮件到 <a href={`mailto:${contactEmail}`}>{contactEmail}</a>。</p>
      </div></section>
    </article>
  )
}
