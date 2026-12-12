import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Compass,
  Gem,
  Heart,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import BookingSearch from '../components/BookingSearch.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { destinations, hotels, photoUrl, testimonials } from '../data/hospitality.js'
import '../App.css'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}
const MotionLink = motion.create(Link)

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, copy, link, to = '/explore' }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span /> {eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="section-heading-aside">
        {copy && <p>{copy}</p>}
        {link && <Link className="text-link" to={to}>{link} <ArrowUpRight size={16} /></Link>}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          <span className="kicker-rule" /> THE ART OF GETTING AWAY
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          Discover the art of <em>exceptional</em> stays.
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          For the places that stay with you. Find considered hotels and soulful escapes,
          chosen for the moments that matter.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.a
            className="button button-gold"
            href="#featured"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore our stays <ArrowRight size={17} />
          </motion.a>
          <span className="hero-caption"><span className="caption-dot" /> THOUGHTFULLY FOUND, ALWAYS</span>
        </motion.div>
      </div>
      <div className="hero-side-note" aria-hidden="true">
        <span>01 — 06</span><i />
        <span>STAYS THAT SPEAK TO YOU</span>
      </div>
      <div className="hero-bottom-note" aria-hidden="true">STAY A LITTLE CLOSER TO THE EXTRAORDINARY</div>
    </section>
  )
}

function Destinations() {
  return (
    <section className="destinations-section section-wrap" id="destinations">
      <Reveal>
        <SectionHeading
          eyebrow="GO SOMEWHERE MEANINGFUL"
          title={<>A world of <em>wonder.</em></>}
          copy="From storied city streets to the stillness of the sea, find somewhere that feels like yours."
          link="All destinations"
        />
      </Reveal>
      <div className="destination-grid">
        {destinations.map((destination, index) => (
          <MotionLink
            className="destination-card"
            to={`/explore?destination=${encodeURIComponent(destination.name)}`}
            key={destination.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.14 }}
            variants={fadeUp}
            transition={{ delay: (index % 3) * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <img
              src={photoUrl(destination.image, 900)}
              alt={destination.alt}
              loading="lazy"
              onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}
            />
            <span className="destination-shade" />
            <span className="destination-count">{String(index + 1).padStart(2, '0')}</span>
            <span className="destination-info">
              <span className="destination-country">{destination.country}</span>
              <span className="destination-name">{destination.name}</span>
              <span className="destination-stays">{destination.stays}</span>
            </span>
            <span className="destination-arrow"><ArrowUpRight size={18} /></span>
          </MotionLink>
        ))}
      </div>
    </section>
  )
}

function FeaturedHotels() {
  return (
    <section className="featured-section section-wrap" id="featured">
      <Reveal>
        <SectionHeading
          eyebrow="THE STAYEASE COLLECTION"
          title={<>Places worth <em>pausing for.</em></>}
          copy="Not just somewhere to sleep. Somewhere you will wish you could stay a little longer."
          link="Discover all stays"
        />
      </Reveal>
      <div className="hotel-grid">
        {hotels.map((hotel, index) => (
          <motion.article
            className="hotel-card"
            key={hotel.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={fadeUp}
            transition={{ delay: (index % 2) * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Link
              to={`/explore?hotel=${encodeURIComponent(hotel.name)}`}
              className="hotel-image-link"
              aria-label={`View details for ${hotel.name}`}
            >
              <img
                className="hotel-image"
                src={photoUrl(hotel.image, 1000)}
                alt={hotel.alt}
                loading="lazy"
                onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}
              />
              <span className="hotel-tag">{hotel.tag}</span>
              <span className="hotel-image-arrow"><ArrowUpRight size={19} /></span>
            </Link>
            <div className="hotel-details">
              <div className="hotel-meta">
                <span><Star size={13} fill="currentColor" /> {hotel.rating} <small>({hotel.reviews})</small></span>
                <span>{hotel.location}</span>
              </div>
              <h3>{hotel.name}</h3>
              <p>{hotel.description}</p>
              <div className="hotel-bottom">
                <span className="hotel-price">{hotel.price} <small>/ night</small></span>
                <Link to={`/explore?hotel=${encodeURIComponent(hotel.name)}`} className="hotel-view-link">
                  View details <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

const benefits = [
  {
    icon: <Gem size={22} strokeWidth={1.4} />,
    title: 'Carefully selected',
    copy: 'Every stay is chosen for its character, craft and unmistakable sense of place.',
  },
  {
    icon: <Heart size={22} strokeWidth={1.4} />,
    title: 'Exceptional comfort',
    copy: 'Thoughtful details and genuine hospitality make it easy to feel at home.',
  },
  {
    icon: <ShieldCheck size={22} strokeWidth={1.4} />,
    title: 'Seamless reservations',
    copy: 'A considered booking experience, with clarity and care at every step.',
  },
  {
    icon: <Sparkles size={22} strokeWidth={1.4} />,
    title: 'Memorable experiences',
    copy: 'Discover the little moments that turn a lovely trip into your favourite story.',
  },
]

function WhyStayEase() {
  return (
    <section className="why-section" id="about">
      <div className="why-inner section-wrap">
        <Reveal className="why-intro">
          <p className="eyebrow eyebrow-light"><span /> WHY STAYEASE</p>
          <h2>More than a room.<br /><em>A feeling.</em></h2>
          <p>We believe the right place can change the way a journey feels. So we look beyond the expected, and leave the ordinary behind.</p>
          <a href="#newsletter" className="why-link">A little more about us <ArrowRight size={16} /></a>
        </Reveal>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <Reveal className="benefit" key={benefit.title} delay={index * 0.06}>
              <span className="benefit-icon">{benefit.icon}</span>
              <span className="benefit-number">0{index + 1}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonial-section section-wrap">
      <Reveal>
        <div className="testimonial-heading">
          <p className="eyebrow"><span /> NOTES FROM OUR GUESTS</p>
          <h2>Some stays leave <em>a little more.</em></h2>
          <p className="testimonial-subtitle">A few words from the people who found their place.</p>
        </div>
      </Reveal>
      <div className="testimonial-grid">
        {testimonials.map((testimonial, index) => (
          <Reveal className="testimonial-card" key={testimonial.name} delay={index * 0.08}>
            <div className="testimonial-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, starIndex) => (
                <Star key={starIndex} size={14} fill="currentColor" strokeWidth={1} />
              ))}
            </div>
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>{testimonial.quote}</blockquote>
            <div className="guest-profile">
              <span className="guest-initials">{testimonial.initials}</span>
              <span><strong>{testimonial.name}</strong><small>{testimonial.location}</small></span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="newsletter-section" id="newsletter">
      <div className="newsletter-inner section-wrap">
        <Reveal className="newsletter-copy">
          <p className="eyebrow eyebrow-light"><span /> THE STAYEASE LETTER</p>
          <h2>A little inspiration<br />for <em>where next.</em></h2>
          <p>Thoughtful escapes, quietly wonderful hotels and stories worth opening. Delivered occasionally, never ordinarily.</p>
        </Reveal>
        <Reveal className="newsletter-form-wrap">
          {subscribed ? (
            <div className="newsletter-success" role="status">
              <span className="success-icon"><Check size={18} /></span>
              <span><strong>You’re on the list.</strong><small>Look out for a little inspiration in your inbox.</small></span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <label htmlFor="newsletter-email">Your email address</label>
              <div className="newsletter-input-wrap">
                <Mail size={17} aria-hidden="true" />
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <motion.button
                  type="submit"
                  aria-label="Subscribe to the StayEase Letter"
                  whileHover={{ backgroundColor: '#DFC18D' }}
                  whileTap={{ scale: 0.96 }}
                >
                  <ArrowRight size={18} />
                </motion.button>
              </div>
              <p>By subscribing, you agree to receive the occasional note from us. Unsubscribe any time.</p>
            </form>
          )}
        </Reveal>
      </div>
      <div className="newsletter-watermark" aria-hidden="true">S</div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-wrap">
        <div className="footer-brand">
          <Link className="brand-mark brand-mark--inverse" to="/">
            <span className="brand-symbol" aria-hidden="true">S</span>
            <span className="brand-word">stay<span>ease</span></span>
          </Link>
          <p>Considered stays for the<br />moments that matter.</p>
          <a href="mailto:hello@stayease.com" className="footer-email">hello@stayease.com</a>
        </div>
        <div className="footer-column">
          <h3>Discover</h3>
          <a href="#destinations">Destinations</a>
          <Link to="/explore">Our stays</Link>
          <a href="#about">Our story</a>
        </div>
        <div className="footer-column">
          <h3>Get in touch</h3>
          <a href="mailto:hello@stayease.com">Contact us</a>
          <a href="tel:+911800123456">+91 1800 123 456</a>
          <Link to="/explore">Help &amp; support</Link>
        </div>
        <div className="footer-column footer-social">
          <h3>Follow the feeling</h3>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="StayEase on Instagram">
            <Camera size={16} /> Instagram <ArrowUpRight size={13} />
          </a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="StayEase on Pinterest">
            <Compass size={16} /> Pinterest <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <div className="footer-bottom section-wrap">
        <span>© {new Date().getFullYear()} StayEase. All rights reserved.</span>
        <span>Made for the art of getting away.</span>
        <a href="#home">Back to the top ↑</a>
      </div>
    </footer>
  )
}

function HomePage() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="home-page">
      <SiteHeader />
      <main>
        <Hero />
        <div className="search-section">
          <div className="search-heading">
            <p className="eyebrow"><span /> YOUR NEXT ESCAPE, FOUND</p>
            <span className="search-note"><span className="search-note-dot" /> A world of wonderful places awaits</span>
          </div>
          <BookingSearch />
        </div>
        <Destinations />
        <section className="interlude">
          <img
            src={photoUrl('photo-1470770841072-f978cf4d019e', 1800)}
            alt="A tranquil mountain lake at golden hour"
            loading="lazy"
            onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}
          />
          <span className="interlude-shade" />
          <motion.div
            className="interlude-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow eyebrow-light"><span /> A DIFFERENT KIND OF GETAWAY</p>
            <p className="interlude-quote">“The best journeys take you somewhere <em>within.</em>”</p>
          </motion.div>
          <span className="interlude-caption">A QUIETER KIND OF LUXURY</span>
        </section>
        <FeaturedHotels />
        <WhyStayEase />
        <Testimonials />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}

export default HomePage
