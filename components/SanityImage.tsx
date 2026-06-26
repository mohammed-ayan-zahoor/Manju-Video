import { urlFor } from '@/sanity/lib/client'

interface SanityImageProps {
  asset: any
  alt: string
  className?: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string // preserved for compatibility
  priority?: boolean // preserved for compatibility
}

export default function SanityImage({
  asset,
  alt,
  className = '',
  width,
  height,
  fill = false,
}: SanityImageProps) {
  if (!asset) return null

  let src = ''

  if (typeof asset === 'string') {
    src = asset
  } else {
    // Generate optimized image URL directly from Sanity's CDN
    let imageBuilder = urlFor(asset).auto('format').quality(85)

    if (width && height && !fill) {
      imageBuilder = imageBuilder.width(width).height(height)
    }

    src = imageBuilder.url()
  }

  if (fill) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading="eager"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: 0,
        }}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading="lazy"
      style={{ borderRadius: 0 }}
    />
  )
}
