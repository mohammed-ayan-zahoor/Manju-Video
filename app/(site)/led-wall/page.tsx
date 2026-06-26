import { client } from '@/sanity/lib/client'
import { ledPatternsQuery, siteSettingsQuery } from '@/sanity/lib/queries'
import LedGrid from '@/components/LedGrid'

export const revalidate = 0 // Always fetch fresh data from Sanity

export default async function LedWallPage() {
  const [patterns, settings] = await Promise.all([
    client.fetch(ledPatternsQuery).catch(() => []),
    client.fetch(siteSettingsQuery).catch(() => null),
  ])

  const email = settings?.email || 'info@manjuvideo.com'

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero section--dark" aria-labelledby="led-page-title">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="t-label reveal" style={{ color: 'rgba(245,242,236,0.4)' }}>
                Rental Services
              </p>
              <h1 className="t-display t-display-xl mt-sm reveal reveal-d1" style={{ color: 'var(--text-light)' }} id="led-page-title">
                LED Wall
              </h1>
            </div>
            <p className="page-hero__desc reveal reveal-d2">
              Transform any venue with professional LED wall panels. Available in multiple patterns and sizes — perfect for weddings, corporate events, and live performances.
            </p>
          </div>
        </div>
      </section>

      {/* PATTERN CATALOG — Light, 3-column zero-gap grid */}
      <section className="section--light" aria-labelledby="patterns-title">
        <div className="container" style={{ paddingTop: 'var(--section-pad)', paddingBottom: '3rem' }}>
          <p className="t-label reveal">Available Patterns</p>
          <h2 className="t-display t-display-md mt-sm reveal reveal-d1" id="patterns-title">
            Choose your backdrop
          </h2>
          <p className="t-body mt-sm reveal reveal-d2" style={{ maxWidth: '520px' }}>
            Every pattern is available in multiple sizes. Contact us to confirm availability and pricing for your event date.
          </p>
        </div>

        <LedGrid patterns={patterns} />
      </section>

      {/* HOW IT WORKS — Dark, process steps */}
      <section className="section--dark" aria-labelledby="how-title" style={{ padding: 'var(--section-pad) 0' }}>
        <div className="container">
          <p className="t-label reveal" style={{ color: 'rgba(245,242,236,0.4)' }}>
            The process
          </p>
          <h2 className="t-display t-display-md mt-sm reveal reveal-d1" style={{ color: 'var(--text-light)' }} id="how-title">
            How it works
          </h2>

          <div className="stats__grid mt-xl reveal reveal-d2" style={{ borderTop: '1px solid rgba(201,194,180,0.12)' }}>
            <div className="stat-item" style={{ textAlign: 'left', paddingLeft: 0 }}>
              <p className="stat-item__number" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', color: 'var(--text-light)' }}>
                01
              </p>
              <p className="stat-item__label" style={{ color: 'rgba(245,242,236,0.4)', marginBottom: '0.5rem' }}>
                Choose a Pattern
              </p>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'rgba(245,242,236,0.55)' }}>
                Browse our catalog and select a backdrop that fits your event's mood.
              </p>
            </div>
            <div className="stat-item" style={{ textAlign: 'left' }}>
              <p className="stat-item__number" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', color: 'var(--text-light)' }}>
                02
              </p>
              <p className="stat-item__label" style={{ color: 'rgba(245,242,236,0.4)', marginBottom: '0.5rem' }}>
                Book a Date
              </p>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'rgba(245,242,236,0.55)' }}>
                Reach out with your event date, venue, and size requirements — we'll confirm availability.
              </p>
            </div>
            <div className="stat-item" style={{ textAlign: 'left' }}>
              <p className="stat-item__number" style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', color: 'var(--text-light)' }}>
                03
              </p>
              <p className="stat-item__label" style={{ color: 'rgba(245,242,236,0.4)', marginBottom: '0.5rem' }}>
                We Handle Everything
              </p>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'rgba(245,242,236,0.55)' }}>
                Setup, operation, and teardown — our team manages it all so you can focus on your event.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band section--dark" aria-labelledby="led-cta-title">
        <div className="container">
          <div className="cta-band__inner">
            <div className="cta-band__text reveal">
              <p className="t-label" style={{ color: 'rgba(245,242,236,0.4)' }}>
                Get in touch
              </p>
              <h2 className="t-display t-display-lg mt-sm" style={{ color: 'var(--text-light)' }} id="led-cta-title">
                Interested<br />in renting?
              </h2>
              <p className="cta-band__sub">
                Tell us about your event and we'll help you find the right pattern, size, and setup.
              </p>
            </div>
            <div className="reveal reveal-d2">
              <a href={`mailto:${email}`} className="btn-primary btn-primary--light">
                Get in Touch ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
