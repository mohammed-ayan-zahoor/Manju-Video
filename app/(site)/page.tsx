import { client } from '@/sanity/lib/client'
import {
  heroSlidesQuery,
  servicesQuery,
  testimonialsQuery,
  statsQuery,
  ledPatternsQuery,
  siteSettingsQuery,
} from '@/sanity/lib/queries'
import HeroCarousel from '@/components/HeroCarousel'
import ServicesGrid from '@/components/ServicesGrid'
import Testimonials from '@/components/Testimonials'
import Link from 'next/link'
import SanityImage from '@/components/SanityImage'

const defaultSlides = [
  {
    _id: 'default-slide-1',
    image: 'https://picsum.photos/seed/manju-hero-a/1920/1080',
    label: 'Photography & Videography',
    headline: 'Every moment\ntells a story\n<em>worth keeping</em>',
    ctaText: 'Book a Session ↗',
  },
  {
    _id: 'default-slide-2',
    image: 'https://picsum.photos/seed/manju-hero-b/1920/1080',
    label: 'Photography & Videography',
    headline: 'Capturing the beauty\nin every detail',
    ctaText: 'Book a Session ↗',
  },
  {
    _id: 'default-slide-3',
    image: 'https://picsum.photos/seed/manju-hero-c/1920/1080',
    label: 'Photography & Videography',
    headline: 'Editorial style,\nconsidered composition',
    ctaText: 'Book a Session ↗',
  },
]

const defaultServices = [
  {
    _id: 'default-service-1',
    number: '01',
    title: 'Photography',
    description: 'Candid, editorial, and posed — from intimate portraits to grand celebrations. We capture the feeling, not just the frame.',
  },
  {
    _id: 'default-service-2',
    number: '02',
    title: 'Videography',
    description: 'Cinematic productions that carry the emotion and energy of your most important moments well past the day itself.',
  },
  {
    _id: 'default-service-3',
    number: '03',
    title: 'Corporate Events',
    description: 'Polished coverage for conferences, product launches, brand campaigns, and every milestone that matters to your company.',
  },
  {
    _id: 'default-service-4',
    number: '04',
    title: 'LED Wall Rental',
    description: 'Transform any venue with stunning LED backdrops. Multiple patterns and sizes available for any event scale.',
  },
]

const defaultTestimonials = [
  {
    _id: 'default-testimonial-1',
    quote: 'The photos from our wedding are beyond anything we imagined. Manju has a rare gift for catching raw, unscripted moments — the ones that make you emotional every time you look at them.',
    authorName: 'Priya & Arjun',
    authorInitial: 'P',
    eventType: 'Wedding',
    year: '2024',
  },
  {
    _id: 'default-testimonial-2',
    quote: 'We hired Manju Video for our annual corporate event and the results were spectacular. Professional, punctual, and the final film exceeded every expectation we had.',
    authorName: 'Rahul S.',
    authorInitial: 'R',
    eventType: 'Corporate Event',
    year: '2024',
  },
  {
    _id: 'default-testimonial-3',
    quote: 'The LED wall completely transformed our event — easy to work with, great patterns, and the team was incredibly helpful and warm throughout the whole process.',
    authorName: 'Sunita M.',
    authorInitial: 'S',
    eventType: 'Birthday Event',
    year: '2023',
  },
]

export const revalidate = 0 // Always fetch fresh data from Sanity

export default async function Home() {
  // Fetch home page data in parallel
  const [slides, services, testimonials, stats, ledPatterns, settings] = await Promise.all([
    client.fetch(heroSlidesQuery).catch(() => []),
    client.fetch(servicesQuery).catch(() => []),
    client.fetch(testimonialsQuery).catch(() => []),
    client.fetch(statsQuery).catch(() => []),
    client.fetch(ledPatternsQuery).catch(() => []),
    client.fetch(siteSettingsQuery).catch(() => null),
  ])

  // Limit to first 3 patterns for the home teaser strip
  const teaserPatterns = ledPatterns.slice(0, 3)

  // Use sanity database arrays if populated, otherwise use original placeholder defaults
  const displaySlides = slides.length > 0 ? slides : defaultSlides
  const displayServices = services.length > 0 ? services : defaultServices
  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials

  return (
    <>
      {/* 01 · HERO — Full-bleed carousel */}
      <HeroCarousel slides={displaySlides} />

      {/* 02 · SERVICES — Cream bg, 4-column numbered grid */}
      <section className="services section--light" id="services" aria-labelledby="services-title">
        <div className="container">
          <header className="services__header">
            <p className="t-label reveal">What we offer</p>
            <h2 className="t-display t-display-md mt-sm reveal reveal-d1" id="services-title">
              Crafted for every occasion
            </h2>
          </header>

          <ServicesGrid services={displayServices} />
        </div>
      </section>

      {/* 03 · STATEMENT SPLIT — Dark left / Image right */}
      {(() => {
        const philLabel = settings?.philosophyLabel || 'Our Philosophy'
        const philHeadingRaw = settings?.philosophyHeading || 'Capturing moments that last a |lifetime|'
        // Split on |word| to render italic spans
        const philParts = philHeadingRaw.split(/\|([^|]+)\|/)
        const philBody = settings?.philosophyBody || "Great photography is about more than the perfect shot. It's about the feeling it evokes — years from now, when you look back and relive the moment exactly as it was."
        return (
          <section className="statement-split" aria-label={philLabel}>
            <div className="statement-split__text section--dark">
              <p className="t-label reveal">{philLabel}</p>
              <h2 className="t-display t-display-lg mt-sm reveal reveal-d1" style={{ color: 'var(--text-light)' }}>
                {philParts.map((part: string, i: number) =>
                  i % 2 === 1 ? <em key={i}>{part}</em> : part.split('\n').map((line: string, j: number) => <span key={j}>{line}{j < part.split('\n').length - 1 && <br />}</span>)
                )}
              </h2>
              <p className="t-body mt-md reveal reveal-d2">{philBody}</p>
              <div className="mt-lg reveal reveal-d3">
                <Link href="/gallery" className="btn-primary btn-primary--light">View Our Work ↗</Link>
              </div>
            </div>
            <div className="statement-split__image">
              {settings?.philosophyImage ? (
                <SanityImage
                  asset={settings.philosophyImage}
                  alt="Photographer at work — behind the lens at an event"
                  width={900}
                  height={700}
                  sizes="50vw"
                />
              ) : (
                <img
                  src="https://picsum.photos/seed/manju-split/900/700"
                  alt="Photographer at work — behind the lens at an event"
                  loading="lazy"
                />
              )}
              <div className="play-btn" aria-label="Play showreel" role="button">
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </section>
        )
      })()}

      {/* 04 · CANDIDATE THEMES — Cream, 2 large cards */}
      {(() => {
        const sanityCards = settings?.themeCards || []
        const defaultCards = [
          { title: 'Classic Portrait', image: null, seed: 'manju-theme-1' },
          { title: 'Contemporary Editorial', image: null, seed: 'manju-theme-2' },
        ]
        const cards = sanityCards.length > 0 ? sanityCards : defaultCards
        return (
          <section className="themes section--light" aria-labelledby="themes-title">
            <div className="container">
              <header className="themes__header reveal">
                <p className="t-label">{settings?.themesLabel || 'Candidate Gallery'}</p>
                <h2 className="t-display t-display-md mt-sm" id="themes-title">
                  {settings?.themesHeading || 'Explore our themes'}
                </h2>
                <p className="t-body mt-sm">
                  {settings?.themesSubtext || 'Two curated styles to present your best, most authentic self — whether you prefer classic elegance or a contemporary editorial look.'}
                </p>
              </header>
              <div className="themes__grid">
                {cards.map((card: any, idx: number) => (
                  <Link
                    key={idx}
                    href="/gallery"
                    className={`theme-card reveal${idx > 0 ? ` reveal-d${idx + 1}` : ''}`}
                    id={`theme-card-${idx + 1}`}
                    aria-label={`View ${card.title} theme gallery`}
                  >
                    {card.image ? (
                      <SanityImage asset={card.image} alt={card.title} width={800} height={1000} sizes="50vw" />
                    ) : (
                      <img
                        src={`https://picsum.photos/seed/${card.seed || `manju-theme-${idx + 1}`}/800/1000`}
                        alt={`${card.title} — theme placeholder`}
                        loading="lazy"
                      />
                    )}
                    <div className="theme-card__overlay" aria-hidden="true"></div>
                    <div className="theme-card__content">
                      <p className="theme-card__num">Theme {String(idx + 1).padStart(2, '0')}</p>
                      <h3 className="theme-card__title">{card.title}</h3>
                      <span className="btn-primary mt-sm" style={{ pointerEvents: 'none' }} aria-hidden="true">View Gallery ↗</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )
      })()}

      {/* 05 · LED WALL TEASER — Dark, edge-to-edge 3-image row */}
      <section className="led-teaser section--dark" aria-labelledby="led-teaser-title">
        <header className="led-teaser__header">
          <div className="reveal">
            <p className="t-label">{settings?.ledTeaserLabel || 'LED Wall Rental'}</p>
            <h2 className="t-display t-display-md mt-sm" style={{ color: 'var(--text-light)' }} id="led-teaser-title">
              {(settings?.ledTeaserHeading || 'Make your event unforgettable').replace(' unforgettable', '').trim()}<br />unforgettable
            </h2>
          </div>
          <Link href="/led-wall" className="btn-primary btn-primary--light reveal reveal-d2">
            See All Patterns ↗
          </Link>
        </header>

        <div className="led-teaser__images" aria-label="LED wall pattern previews">
          {teaserPatterns.length > 0 ? (
            teaserPatterns.map((pattern: any) => (
              <div key={pattern._id} className="led-teaser__image">
                <SanityImage
                  asset={pattern.image}
                  alt={`LED Pattern ${pattern.name}`}
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="led-teaser__label">{pattern.name}</span>
              </div>
            ))
          ) : (
            // Fallback preview placeholders
            <>
              <div className="led-teaser__image">
                <img src="https://picsum.photos/seed/manju-led-a/800/600" alt="LED wall pattern" loading="lazy" />
                <span className="led-teaser__label">Pattern 01</span>
              </div>
              <div className="led-teaser__image">
                <img src="https://picsum.photos/seed/manju-led-b/800/600" alt="LED wall pattern" loading="lazy" />
                <span className="led-teaser__label">Pattern 02</span>
              </div>
              <div className="led-teaser__image">
                <img src="https://picsum.photos/seed/manju-led-c/800/600" alt="LED wall pattern" loading="lazy" />
                <span className="led-teaser__label">Pattern 03</span>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 06 · STATS — Cream, hairline-separated numbers */}
      <section className="stats section--light" aria-label="Key achievements">
        <div className="container">
          <div className="stats__grid">
            {stats.length > 0 ? (
              stats.map((stat: any, idx: number) => (
                <div key={stat._id} className={`stat-item reveal reveal-d${idx}`}>
                  <p className="stat-item__number">
                    {stat.number}
                    {stat.suffix && <sup>{stat.suffix}</sup>}
                  </p>
                  <p className="stat-item__label">{stat.label}</p>
                </div>
              ))
            ) : (
              // Default Stats Fallback
              <>
                <div className="stat-item reveal">
                  <p className="stat-item__number">500<sup>+</sup></p>
                  <p className="stat-item__label">Events Covered</p>
                </div>
                <div className="stat-item reveal reveal-d1">
                  <p className="stat-item__number">1200<sup>+</sup></p>
                  <p className="stat-item__label">Happy Clients</p>
                </div>
                <div className="stat-item reveal reveal-d2">
                  <p className="stat-item__number">10<sup>+</sup></p>
                  <p className="stat-item__label">Years of Experience</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 07 · TESTIMONIALS — Dark, serif quotes */}
      <section className="testimonials section--dark" id="testimonials" aria-labelledby="testimonials-title">
        <div className="container">
          <header className="testimonials__header">
            <p className="t-label reveal">Client Reviews</p>
            <h2 className="t-display t-display-md mt-sm reveal reveal-d1" style={{ color: 'var(--text-light)' }} id="testimonials-title">
              What our clients say
            </h2>
          </header>

          <Testimonials testimonials={displayTestimonials} />
        </div>
      </section>

      {/* 08 · CTA BAND — Dark, full-width */}
      <section className="cta-band section--dark" id="contact" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band__inner">
            <div className="cta-band__text reveal">
              <p className="t-label">Get in touch</p>
              <h2 className="t-display t-display-lg mt-sm" style={{ color: 'var(--text-light)' }} id="cta-title">
                {settings?.ctaHeading || 'Ready to create something beautiful?'}
              </h2>
              <p className="cta-band__sub">
                {settings?.ctaSubtext || "Whether it's a wedding, corporate function, or a candidate shoot — let's talk about how we can make it extraordinary."}
              </p>
            </div>
            <div className="reveal reveal-d2">
              <a href={`mailto:${settings?.email || 'info@manjuvideo.com'}`} className="btn-primary btn-primary--light">
                {settings?.ctaButtonText || 'Book a Session Now ↗'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
