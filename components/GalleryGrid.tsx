import React from 'react'
import SanityImage from './SanityImage'

interface Photo {
  _id: string
  image: any
  theme: string
  title?: string
}

interface GalleryGridProps {
  photos: Photo[]
}

export default function GalleryGrid({ photos }: GalleryGridProps) {
  if (!photos || photos.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p className="t-body">No photos uploaded yet.</p>
      </div>
    )
  }

  return (
    <div className="gallery-grid" aria-label="Candidate photo gallery">
      {photos.map((photo, index) => {
        const displayNum = String(index + 1).padStart(2, '0')
        const themeLabel = photo.theme === 'editorial' ? 'Editorial' : 'Classic Portrait'

        return (
          <div key={photo._id} className="gallery-item">
            <SanityImage
              asset={photo.image}
              alt={photo.title || `${themeLabel} candidate photo`}
              width={600}
              height={800}
              sizes="(max-width: 540px) 100vw, (max-width: 1100px) 50vw, 25vw"
            />
            <div className="gallery-item__overlay" aria-hidden="true"></div>
            <div className="gallery-item__meta">
              <p className="gallery-item__num">{displayNum}</p>
              <p className="gallery-item__title">{photo.title || themeLabel}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
