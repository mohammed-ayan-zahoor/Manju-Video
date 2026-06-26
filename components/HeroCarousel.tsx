'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import SanityImage from './SanityImage'

interface Slide {
  _id: string
  image: any
  label: string
  headline: string
  ctaText: string
}

interface HeroCarouselProps {
  slides: Slide[]
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Auto-play every 6 seconds
  useEffect(() => {
    if (!slides || slides.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [slides])

  if (!slides || slides.length === 0) return null

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="hero" aria-label="Hero slideshow">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide._id}
          className={`hero__slide ${index === activeIndex ? 'active' : ''}`}
          aria-hidden={index !== activeIndex}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: index === activeIndex ? 1 : 0,
            transition: 'opacity 1.2s cubic-bezier(0.25, 0.1, 0.25, 1)',
            pointerEvents: index === activeIndex ? 'auto' : 'none',
          }}
        >
          <SanityImage
            asset={slide.image}
            alt={slide.headline}
            fill
            priority={index === 0}
          />
          <div className="hero__overlay" aria-hidden="true"></div>

          {/* Content — left-aligned, bottom of frame */}
          <div className="hero__content">
            <span className="hero__label">{slide.label}</span>
            <h1
              className="hero__headline"
              dangerouslySetInnerHTML={{
                __html: slide.headline.replace(/\n/g, '<br/>'),
              }}
            ></h1>
            <Link href="#contact" className="btn-primary">
              {slide.ctaText || 'Book a Session ↗'}
            </Link>
          </div>
        </div>
      ))}

      {/* Carousel controls — bottom right */}
      {slides.length > 1 && (
        <div className="hero__controls" aria-label="Carousel controls">
          <div className="hero__dots" role="tablist" aria-label="Slide indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`hero__dot ${index === activeIndex ? 'active' : ''}`}
                role="tab"
                aria-label={`Slide ${index + 1}`}
                aria-selected={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              ></button>
            ))}
          </div>
          <button
            className="hero__nav-btn hero__nav-btn--prev"
            aria-label="Previous slide"
            onClick={handlePrev}
          >
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="hero__nav-btn hero__nav-btn--next"
            aria-label="Next slide"
            onClick={handleNext}
          >
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
