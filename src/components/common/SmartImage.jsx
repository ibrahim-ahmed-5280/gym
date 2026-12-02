import { useCallback, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { photo, photoSrcSet } from '../../data/images.js'
import { cn } from '../../utils/helpers.js'

/**
 * SmartImage — every photo on the site goes through this component.
 *  - responsive srcSet + sizes (the browser downloads the right width)
 *  - lazy loading below the fold, eager + high priority for hero images
 *  - fades in once loaded (no flash of half-decoded image)
 *  - graceful fallback if the image fails to load (never a broken icon)
 *
 * Props: id (Unsplash id from data/images.js) OR src, alt, aspect (w/h ratio
 * used to crop), sizes, priority (boolean), position (object-position).
 */
export default function SmartImage({ id, src, alt, aspect, sizes = '100vw', widths, priority = false, position, className }) {
  const [status, setStatus] = useState('loading')

  // Ref callback: if the image is already cached and complete before React
  // attaches onLoad, mark it as loaded immediately.
  const imgRef = useCallback((node) => {
    if (node && node.complete && node.naturalWidth > 0) setStatus('loaded')
  }, [])

  if (status === 'error') {
    return (
      <div role="img" aria-label={alt} className={cn('flex items-center justify-center bg-surface text-muted', className)}>
        <ImageOff className="h-8 w-8 opacity-50" aria-hidden="true" />
      </div>
    )
  }

  const url = src ?? photo(id, 1200, { h: aspect ? Math.round(1200 / aspect) : undefined })
  const srcSet = id ? photoSrcSet(id, widths, undefined, aspect) : undefined

  return (
    <img
      ref={imgRef}
      src={url}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onLoad={() => setStatus('loaded')}
      onError={() => setStatus('error')}
      style={position ? { objectPosition: position } : undefined}
      className={cn('object-cover transition-opacity duration-700', status === 'loaded' ? 'opacity-100' : 'opacity-0', className)}
    />
  )
}
