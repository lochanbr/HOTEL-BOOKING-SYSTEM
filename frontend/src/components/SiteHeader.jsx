import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import CustomerAccountNav from './CustomerAccountNav.jsx'

function BrandMark({ inverse = false }) {
  return (
    <Link
      className={`brand-mark${inverse ? ' brand-mark--inverse' : ''}`}
      to="/"
      aria-label="StayEase home"
    >
      <span className="brand-symbol" aria-hidden="true">S</span>
      <span className="brand-word">stay<span>ease</span></span>
    </Link>
  )
}

function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)
  const hasLightBackground = isScrolled || location.pathname !== '/'

  return (
    <header className={`site-header${hasLightBackground ? ' site-header--scrolled' : ''}`}>
      <div className="header-inner">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
        <nav
          className={`main-nav${isMenuOpen ? ' main-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <Link to="/#home" onClick={closeMenu}>Home</Link>
          <Link to="/explore" onClick={closeMenu}>Explore hotels</Link>
          <Link to="/#destinations" onClick={closeMenu}>Destinations</Link>
          <Link to="/#about" onClick={closeMenu}>About us</Link>
          <CustomerAccountNav variant="site" mobile onNavigate={closeMenu} />
        </nav>
        <div className="header-actions">
          <CustomerAccountNav variant="site" />
        </div>
      </div>
      <motion.div
        className="header-gold-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </header>
  )
}

export { BrandMark }
export default SiteHeader
