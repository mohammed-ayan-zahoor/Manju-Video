'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  const isHome = pathname === '/'

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(true)
      return
    }

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    // Initial check
    handleScroll()

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  // Close mobile nav when pathname changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <>
      <nav className={`nav ${isHome && !isScrolled && !isOpen ? 'nav--transparent' : ''}`} id="main-nav" role="navigation" aria-label="Main navigation">
        <div className="nav__inner">
          <Link href="/" className="nav__logo" aria-label="Manju Video — Home">
            Manju Video
          </Link>

          <ul className="nav__links" role="list">
            <li>
              <Link href={isHome ? '#services' : '/#services'} className="nav__link">
                Services
              </Link>
            </li>
            <li>
              <Link href="/gallery" className={`nav__link ${pathname === '/gallery' ? 'active' : ''}`}>
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/led-wall" className={`nav__link ${pathname === '/led-wall' ? 'active' : ''}`}>
                LED Wall
              </Link>
            </li>
            <li>
              <Link href={isHome ? '#testimonials' : '/#testimonials'} className="nav__link">
                Reviews
              </Link>
            </li>
            <li>
              <Link href={isHome ? '#contact' : '/#contact'} className="nav__link">
                Contact
              </Link>
            </li>
          </ul>

          <button 
            className="nav__hamburger" 
            aria-label={isOpen ? 'Close menu' : 'Open menu'} 
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span style={isOpen ? { transform: 'translateY(6px) rotate(45deg)' } : {}}></span>
            <span style={isOpen ? { opacity: 0 } : {}}></span>
            <span style={isOpen ? { transform: 'translateY(-6px) rotate(-45deg)' } : {}}></span>
          </button>
        </div>
      </nav>

      {/* Mobile full-screen nav */}
      <nav className={`nav__mobile ${isOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        <Link href={isHome ? '#services' : '/#services'} className="nav__mobile-link" onClick={() => setIsOpen(false)}>
          Services
        </Link>
        <Link href="/gallery" className="nav__mobile-link" onClick={() => setIsOpen(false)}>
          Gallery
        </Link>
        <Link href="/led-wall" className="nav__mobile-link" onClick={() => setIsOpen(false)}>
          LED Wall
        </Link>
        <Link href={isHome ? '#testimonials' : '/#testimonials'} className="nav__mobile-link" onClick={() => setIsOpen(false)}>
          Reviews
        </Link>
        <Link href={isHome ? '#contact' : '/#contact'} className="nav__mobile-link" onClick={() => setIsOpen(false)}>
          Contact
        </Link>
      </nav>
    </>
  )
}
