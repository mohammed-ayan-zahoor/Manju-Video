import React from 'react'

interface Service {
  _id: string
  number: string
  title: string
  description: string
}

interface ServicesGridProps {
  services: Service[]
}

export default function ServicesGrid({ services }: ServicesGridProps) {
  if (!services || services.length === 0) return null

  return (
    <div className="services__grid">
      {services.map((service, index) => {
        // Map the grid animation delays
        const revealClass = 
          index === 0 ? 'reveal' :
          index === 1 ? 'reveal reveal-d1' :
          index === 2 ? 'reveal reveal-d2' :
          'reveal reveal-d3';

        return (
          <article key={service._id} className={revealClass}>
            <p className="service-item__num">{service.number}</p>
            <h3 className="service-item__title">{service.title}</h3>
            <p className="service-item__desc">{service.description}</p>
          </article>
        )
      })}
    </div>
  )
}
