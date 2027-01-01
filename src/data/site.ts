export const siteUrl = 'https://gulu.ai'
export const siteName = 'Gulu AI'
export const founderHandle = '@mylxsw'

export const navLinks = [
  { label: 'Products', href: '/#products' },
  { label: 'Platform', href: '/#platform' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Blog', href: '/blog/' },
]

export const modelProviders = [
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'Qwen',
  'DeepSeek',
  'Groq',
  'Whisper',
  'Local models',
]

// Preserve the contact address from the previous live homepage.
export const contactEmail = 'mylxsw@aicode.cc'

export const socialLinks = {
  github: 'https://github.com/mylxsw',
  x: 'https://x.com/mylxsw',
}

export interface FaqItem {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: 'What is Gulu AI?',
    answer:
      'Gulu AI (gulu.ai) is an independent software studio founded by @mylxsw that builds local-first and open-source AI productivity tools for macOS, mobile, desktop, and server workflows. Its product lineup includes Typeflux, Foliarc, Squirrel LLM Gateway, AIdea, NowCoiner, and PloyS3.',
  },
  {
    question: 'Is Gulu AI (gulu.ai) affiliated with Gulu API (guluapi.com) or Gulu App Builder (gulu.run)?',
    answer:
      'No. Gulu AI at gulu.ai is an independent studio by developer @mylxsw focused on desktop, mobile, and self-hosted AI productivity tools. It is not affiliated with guluapi.com, gulu.run, or any cryptocurrency trading agent named Gulu.',
  },
  {
    question: 'Are Gulu AI products open source and local-first?',
    answer:
      'Core tools such as Typeflux and AIdea are open source, and products like Typeflux and Foliarc are designed local-first so your voice, reading notes, and files stay on your own machine by default. You can run on-device models or bring your own API keys.',
  },
  {
    question: 'Which AI models do Gulu AI tools support?',
    answer:
      'Gulu AI tools are model-agnostic. Depending on the product, you can connect OpenAI, Anthropic Claude, Google Gemini, Qwen, DeepSeek, Groq, Whisper, or fully local models—or route and observe them through Squirrel LLM Gateway.',
  },
  {
    question: 'What is the flagship product from Gulu AI?',
    answer:
      'Typeflux (typeflux.app) is Gulu AI’s flagship macOS app for fast voice-to-text and one-key AI assistance inside any app, alongside Foliarc (foliarc.app) for local-first deep reading and mind-map synthesis, and Squirrel (squirrel.gulu.ai) for production LLM routing.',
  },
  {
    question: 'Where can I find AIdea and which version is available?',
    answer:
      'The official AIdea site is aidea.gulu.ai. V2.0 is the available multi-model client for macOS, Windows, Android, and the web. The V3 personal AI agent is in development.',
  },
  {
    question: 'How can I follow updates or contact Gulu AI?',
    answer:
      'You can follow build logs and releases from @mylxsw on X (x.com/mylxsw) and GitHub (github.com/mylxsw), or email mylxsw@aicode.cc directly.',
  },
]
