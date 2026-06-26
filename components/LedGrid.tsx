import React from 'react'
import SanityImage from './SanityImage'

interface LedPattern {
  _id: string
  image: any
  name: string
  dimensions: string
}

interface LedGridProps {
  patterns: LedPattern[]
}

export default function LedGrid({ patterns }: LedGridProps) {
  if (!patterns || patterns.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p className="t-body">No patterns uploaded yet.</p>
      </div>
    )
  }

  return (
    <div className="led-grid" aria-label="LED wall pattern catalog">
      {patterns.map((pattern, index) => {
        const displayNum = String(index + 1).padStart(2, '0')

        return (
          <div key={pattern._id} className="led-item">
            <SanityImage
              asset={pattern.image}
              alt={`LED Wall ${pattern.name} pattern`}
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
            />
            <div className="led-item__overlay" aria-hidden="true"></div>
            <div className="led-item__meta">
              <p className="led-item__title">{pattern.name}</p>
              <p className="led-item__spec">Pattern {displayNum} · {pattern.dimensions}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
