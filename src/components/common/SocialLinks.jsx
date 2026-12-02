import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

const ICONS = { instagram: Instagram, youtube: Youtube, twitter: Twitter, facebook: Facebook }
const URLS = {
  instagram: 'https://www.instagram.com/',
  youtube: 'https://www.youtube.com/',
  twitter: 'https://x.com/',
  facebook: 'https://www.facebook.com/',
}

/**
 * SocialLinks — renders one icon link per network.
 * Props: networks (array of strings), size, tone, label (who the links belong to)
 * The demo brand has no real accounts, so links open each platform's home page.
 */
export default function SocialLinks({ networks = ['instagram', 'youtube', 'twitter', 'facebook'], tone = 'dark', size = 'md', label = 'IRONCORE', className }) {
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {networks.map((network) => {
        const Icon = ICONS[network]
        return (
          <li key={network}>
            <a
              href={URLS[network]}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${label} on ${network[0].toUpperCase() + network.slice(1)} (opens in a new tab)`}
              className={cn(
                'flex items-center justify-center border transition-colors duration-200',
                box,
                tone === 'light'
                  ? 'border-line-light text-dark hover:border-dark hover:bg-dark hover:text-lime'
                  : 'border-line text-white hover:border-lime hover:bg-lime hover:text-ink',
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
