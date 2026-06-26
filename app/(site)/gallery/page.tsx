import { client } from '@/sanity/lib/client'
import { galleryPhotosQuery, galleryVideosQuery, siteSettingsQuery } from '@/sanity/lib/queries'
import GalleryGrid from '@/components/GalleryGrid'
import VideoGrid from '@/components/VideoGrid'

export const revalidate = 0 // Always fetch fresh data from Sanity

export default async function GalleryPage() {
  const [photos, videos, settings] = await Promise.all([
    client.fetch(galleryPhotosQuery).catch(() => []),
    client.fetch(galleryVideosQuery).catch(() => []),
    client.fetch(siteSettingsQuery).catch(() => null),
  ])

  const instagramHandle = settings?.instagram || '@manju_video'

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero section--dark" aria-labelledby="gallery-page-title">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="t-label reveal" style={{ color: 'rgba(245,242,236,0.4)' }}>
                Our Work
              </p>
              <h1 className="t-display t-display-xl mt-sm reveal reveal-d1" style={{ color: 'var(--text-light)' }} id="gallery-page-title">
                Candidate<br />Gallery
              </h1>
            </div>
            <p className="page-hero__desc reveal reveal-d2">
              Two signature themes — Classic Portrait and Contemporary Editorial — crafted to help candidates present their most authentic selves.
            </p>
          </div>
        </div>
      </section>

      {/* PHOTOS — Edge-to-edge 4-column grid */}
      <section className="section--light" aria-labelledby="photos-title">
        <div className="container" style={{ paddingTop: 'var(--section-pad)', paddingBottom: '3rem' }}>
          <p className="t-label reveal">Photography</p>
          <h2 className="t-display t-display-md mt-sm reveal reveal-d1" id="photos-title">
            Candidate Photos
          </h2>
          <p className="t-body mt-sm reveal reveal-d2" style={{ maxWidth: '480px' }}>
            Warm, considered, beautifully lit portraits across two themes. Each set delivered within 48 hours of your session.
          </p>
        </div>

        <GalleryGrid photos={photos} />
      </section>

      {/* VIDEOS — Dark, 2-column grid with play buttons */}
      <section className="section--dark" aria-labelledby="videos-title" style={{ paddingTop: 'var(--section-pad)' }}>
        <div className="container" style={{ paddingBottom: '3rem' }}>
          <p className="t-label reveal" style={{ color: 'rgba(245,242,236,0.4)' }}>
            Videography
          </p>
          <h2 className="t-display t-display-md mt-sm reveal reveal-d1" style={{ color: 'var(--text-light)' }} id="videos-title">
            Candidate Videos
          </h2>
          <p className="t-body mt-sm reveal reveal-d2" style={{ maxWidth: '480px' }}>
            Short, polished reels — ideal for auditions, profiles, and introductions. Each video edited and delivered within 72 hours.
          </p>
        </div>

        <VideoGrid videos={videos} />
      </section>

      {/* INSTAGRAM REELS — Cream placeholder block */}
      <section className="section--light" aria-labelledby="reels-title" style={{ padding: 'var(--section-pad) 0' }}>
        <div className="container">
          <p className="t-label reveal">Instagram Reels</p>
          <h2 className="t-display t-display-md mt-sm reveal reveal-d1" id="reels-title">
            Follow our journey
          </h2>
          <p className="t-body mt-sm reveal reveal-d2" style={{ maxWidth: '480px' }}>
            Short-form reels, behind-the-scenes moments, and highlights from recent shoots.
          </p>

          <div className="instagram-placeholder reveal mt-xl">
            <p className="t-label" style={{ marginBottom: '0.6rem' }}>
              Instagram Profile
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--text-dark)' }}>
              {instagramHandle}
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.75rem', maxWidth: '360px', marginInline: 'auto' }}>
              Follow our official profile to view behind-the-scenes logs, recent candids, and updates.
            </p>
            <a
              href={`https://instagram.com/${instagramHandle.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-lg"
              style={{ display: 'inline-flex', marginTop: '1.5rem' }}
            >
              View on Instagram ↗
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
