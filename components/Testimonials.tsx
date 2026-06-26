import React from 'react'

interface Testimonial {
  _id: string
  quote: string
  authorName: string
  authorInitial: string
  eventType: string
  year: string
}

interface TestimonialsProps {
  testimonials: Testimonial[]
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials || testimonials.length === 0) return null

  return (
    <div className="testimonials__grid">
      {testimonials.map((item, index) => {
        const revealClass =
          index === 0 ? 'reveal' :
          index === 1 ? 'reveal reveal-d1' :
          'reveal reveal-d2'

        return (
          <article key={item._id} className={revealClass}>
            <p className="testimonial-item__glyph" aria-hidden="true">
              &ldquo;
            </p>
            <blockquote>{item.quote}</blockquote>
            <footer className="testimonial-item__author">
              <div className="avatar" aria-hidden="true">
                {item.authorInitial}
              </div>
              <div>
                <p className="testimonial-item__name">{item.authorName}</p>
                <p className="testimonial-item__event">
                  {item.eventType} &middot; {item.year}
                </p>
              </div>
            </footer>
          </article>
        )
      })}
    </div>
  )
}
