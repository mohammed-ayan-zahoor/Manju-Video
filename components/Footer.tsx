'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface FooterProps {
  footerText?: string
}

export default function Footer({ footerText }: FooterProps) {
  const [email, setEmail] = useState('')
  const pathname = usePathname()
  const isHome = pathname === '/'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert('Thank you for subscribing!')
      setEmail('')
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__grid">
          {/* Newsletter */}
          <div>
            <p className="footer__newsletter-eyebrow">Stay connected</p>
            <h2 className="footer__newsletter-title">
              Stay up to date<br />with our latest work
            </h2>
            <form className="footer__form" onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                className="footer__input"
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="footer__form-btn">
                Subscribe →
              </button>
            </form>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="footer__nav-list" role="list">
              <li>
                <Link href="/" className="footer__nav-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="footer__nav-link">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/led-wall" className="footer__nav-link">
                  LED Wall
                </Link>
              </li>
              <li>
                <Link href={isHome ? '#testimonials' : '/#testimonials'} className="footer__nav-link">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href={isHome ? '#contact' : '/#contact'} className="footer__nav-link">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="footer__nav-link">
                  Client Access
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__wordmark">Manju Video</p>
          <p className="footer__copy">
            {footerText || `© ${currentYear} Manju Video. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  )
}
