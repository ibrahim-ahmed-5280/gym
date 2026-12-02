import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowLeft, Clock } from 'lucide-react'
import SmartImage from '../components/common/SmartImage.jsx'
import BlogCard from '../components/cards/BlogCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import { Breadcrumbs } from '../components/sections/PageHeader.jsx'
import { SplitHeadline } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getPostBySlug, posts } from '../data/blog.js'
import { formatDate, initials } from '../utils/helpers.js'

/**
 * Renders one content block. Mapping structured data to JSX like this keeps
 * articles easy to edit without touching markup.
 */
function ContentBlock({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-14 font-display text-4xl font-extrabold uppercase leading-none text-dark">{block.text}</h2>
    case 'list':
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4 text-[17px] leading-relaxed text-dark/85">
              <span className="mt-2.5 h-2 w-2 shrink-0 bg-dark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="my-12 border-l-4 border-dark bg-dark px-8 py-8">
          <p className="font-display text-3xl font-bold uppercase leading-tight text-lime">“{block.text}”</p>
        </blockquote>
      )
    default:
      return <p className="mt-6 text-[17px] leading-[1.75] text-dark/85">{block.text}</p>
  }
}

export default function BlogDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = getPostBySlug(slug)
  useDocumentTitle(post ? post.title : 'Article not found')

  // Reading progress bar — scroll-linked animation
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  if (!post) {
    return (
      <section className="bg-ink pb-24 pt-36">
        <div className="container-x">
          <EmptyState title="Article not found" description="This article may have been moved or never existed.">
            <PrimaryButton to="/blog">Back to the journal</PrimaryButton>
          </EmptyState>
        </div>
      </section>
    )
  }

  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).concat(posts.filter((p) => p.category !== post.category && p.slug !== post.slug)).slice(0, 3)

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-lime" style={{ scaleX: progress }} aria-hidden="true" />

      <header className="bg-ink pb-12 pt-32 lg:pt-40">
        <div className="container-x">
          <Breadcrumbs items={[{ label: 'Journal', to: '/blog' }, { label: post.title }]} />
          <div className="mt-10 max-w-5xl">
            <p className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <span className="bg-lime px-2 py-1 text-ink">{post.category}</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime} min read
              </span>
            </p>
            <SplitHeadline as="h1" lines={[post.title]} animateOnMount className="mt-6 font-display-tight text-display-lg font-extrabold text-white" />
            <div className="mt-10 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center bg-surface font-display text-lg font-bold text-lime" aria-hidden="true">
                {initials(post.author)}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{post.author}</p>
                <p className="text-sm text-muted">
                  <time dateTime={post.date}>{formatDate(post.date, { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-ink">
        <div className="container-x">
          <SmartImage id={post.image} alt={`Illustration for the article ${post.title}`} priority aspect={21 / 9} sizes="100vw" className="w-full" />
        </div>
      </div>

      <article className="bg-bone pb-20 pt-16 text-dark lg:pb-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <button
                type="button"
                onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/blog'))}
                className="on-light inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-graphite transition-colors hover:text-dark"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
              </button>
              <p className="mt-8 border-t border-line-light pt-6 text-sm leading-relaxed text-graphite">
                General educational content written for this demo website. It is not medical advice.
              </p>
            </div>
          </aside>
          <div className="max-w-[720px] lg:col-span-8">
            <p className="text-[22px] font-medium leading-relaxed text-dark">{post.excerpt}</p>
            {post.content.map((block, i) => (
              <ContentBlock key={i} block={block} />
            ))}
          </div>
        </div>
      </article>

      <section className="border-t border-line-light bg-bone py-16 text-dark lg:py-24" aria-labelledby="related-heading">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 id="related-heading" className="font-display-tight text-display-sm font-extrabold">
              Keep reading
            </h2>
            <Link to="/blog" className="on-light text-[13px] font-semibold uppercase tracking-[0.14em] text-graphite underline-offset-4 hover:text-dark hover:underline">
              All articles
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
