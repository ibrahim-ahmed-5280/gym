import { Link } from 'react-router-dom'
import SmartImage from '../common/SmartImage.jsx'
import { cn, formatDate } from '../../utils/helpers.js'

/**
 * BlogCard — article preview.
 * Props: post (object), variant ('default' | 'compact'), tone ('light' | 'dark')
 */
export default function BlogCard({ post, variant = 'default', tone = 'light', className }) {
  const light = tone === 'light'
  const compact = variant === 'compact'

  return (
    <article className={cn('group relative flex', compact ? 'flex-row gap-5' : 'flex-col', className)}>
      <div className={cn('relative shrink-0 overflow-hidden bg-surface', compact ? 'aspect-square w-28 sm:w-32' : 'aspect-[16/10] w-full')}>
        <SmartImage
          id={post.image}
          alt=""
          aspect={compact ? 1 : 16 / 10}
          sizes={compact ? '128px' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className={cn('flex flex-col', !compact && 'pt-6')}>
        <p className={cn('flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]', light ? 'text-graphite' : 'text-muted')}>
          <span className={cn('px-2 py-1', light ? 'bg-dark text-lime' : 'bg-lime text-ink')}>{post.category}</span>
          <span>{post.readTime} min read</span>
        </p>
        <h3
          className={cn(
            'mt-4 font-display font-extrabold uppercase leading-[0.95]',
            compact ? 'text-xl' : 'text-[1.9rem]',
            light ? 'text-dark' : 'text-white',
          )}
        >
          <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
            {post.title}
          </Link>
        </h3>
        {!compact && <p className={cn('mt-3 text-[15px] leading-relaxed', light ? 'text-graphite' : 'text-muted')}>{post.excerpt}</p>}
        <p className={cn('mt-4 text-xs font-medium', light ? 'text-graphite' : 'text-muted')}>
          {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </div>
    </article>
  )
}
