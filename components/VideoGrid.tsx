'use client'

import { useState } from 'react'
import SanityImage from './SanityImage'

interface Video {
  _id: string
  thumbnail: any
  title: string
  videoUrl: string
}

interface VideoGridProps {
  videos: Video[]
}

export default function VideoGrid({ videos }: VideoGridProps) {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null)

  if (!videos || videos.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p className="t-body" style={{ color: 'rgba(245,242,236,0.5)' }}>
          No videos uploaded yet.
        </p>
      </div>
    )
  }

  // Parse standard YouTube / Vimeo links into clean embeds
  const getEmbedUrl = (url: string): string | null => {
    try {
      const parsed = new URL(url)

      // YouTube
      if (parsed.hostname.includes('youtube.com') || parsed.hostname.includes('youtu.be')) {
        let videoId = ''
        if (parsed.hostname.includes('youtu.be')) {
          videoId = parsed.pathname.substring(1)
        } else {
          videoId = parsed.searchParams.get('v') || ''
        }
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`
      }

      // Vimeo
      if (parsed.hostname.includes('vimeo.com')) {
        const videoId = parsed.pathname.split('/').pop()
        return `https://player.vimeo.com/video/${videoId}?autoplay=1`
      }

      return null
    } catch (e) {
      return null
    }
  }

  const handlePlayClick = (video: Video) => {
    const embedUrl = getEmbedUrl(video.videoUrl)
    if (embedUrl) {
      setActiveVideoUrl(embedUrl)
    } else {
      // Fallback: open Google Drive / file sharing link directly in new tab
      window.open(video.videoUrl, '_blank')
    }
  }

  return (
    <>
      <div className="video-grid" aria-label="Candidate video gallery">
        {videos.map((video) => (
          <div key={video._id} className="video-item" onClick={() => handlePlayClick(video)}>
            <SanityImage
              asset={video.thumbnail}
              alt={video.title}
              width={900}
              height={506}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="video-item__play" aria-label={`Play ${video.title}`}>
              <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Embedded Video Modal */}
      {activeVideoUrl && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(27, 23, 19, 0.96)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
          onClick={() => setActiveVideoUrl(null)}
        >
          <button
            style={{
              position: 'absolute',
              top: '2.5rem',
              right: '2.5rem',
              color: '#F5F2EC',
              fontSize: '2rem',
              fontWeight: 300,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
            onClick={() => setActiveVideoUrl(null)}
          >
            ✕
          </button>
          <div
            style={{
              width: '100%',
              maxWidth: '960px',
              aspectRatio: '16/9',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={activeVideoUrl}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  )
}
