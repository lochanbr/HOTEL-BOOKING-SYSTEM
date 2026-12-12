import { ArrowLeft, ArrowRight, MapPin, Search } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { BrandMark } from '../components/SiteHeader.jsx'
import { hotels, photoUrl } from '../data/hospitality.js'

function UtilityPage({ type }) {
  const location = useLocation()
  const query = new URLSearchParams(location.search)
  const isExplore = type === 'explore'
  const isLogin = type === 'login'
  const isSignup = type === 'signup'
  const selectedHotel = hotels.find((hotel) => hotel.name === query.get('hotel'))
  const visibleHotels = selectedHotel ? [selectedHotel] : hotels.slice(0, 3)
  const heading = isExplore
    ? selectedHotel ? selectedHotel.name : 'Your next story starts here.'
    : isLogin
      ? 'Welcome back.'
      : isSignup
        ? 'Make room for more.'
        : 'A little off the map.'

  return (
    <main className="utility-page">
      <header className="utility-header">
        <BrandMark />
        <Link className="utility-home-link" to="/"><ArrowLeft size={16} /> Back to home</Link>
      </header>
      <section className="utility-content">
        <p className="eyebrow"><span /> STAYEASE JOURNEYS</p>
        <h1>{heading}</h1>
        {isExplore && (query.get('destination') || query.get('checkIn')) ? (
          <div className="search-summary">
            <Search size={18} />
            <span>
              {query.get('destination') || 'Anywhere'}
              {query.get('checkIn') && ` · ${query.get('checkIn')} – ${query.get('checkOut')}`}
              {query.get('guests') && ` · ${query.get('guests')} guests`}
            </span>
          </div>
        ) : null}
        <p className="utility-copy">
          {isExplore
            ? selectedHotel
              ? selectedHotel.description
              : 'A handpicked collection of remarkable places, selected for the way they make you feel.'
            : isLogin || isSignup
              ? 'Guest accounts are coming soon. Until then, let us help you find your next exceptional stay.'
              : 'This destination is still being discovered. In the meantime, there are a few lovely places to begin.'}
        </p>
        {isExplore ? (
          <div className="utility-hotels">
            {visibleHotels.map((hotel) => (
              <article className="utility-hotel" key={hotel.name}>
                <img src={photoUrl(hotel.image, 700)} alt={hotel.alt} />
                <div>
                  <p><MapPin size={13} /> {hotel.location}</p>
                  <h2>{hotel.name}</h2>
                  <p className="utility-hotel-rating">★ {hotel.rating} · {hotel.reviews}</p>
                  <span>{hotel.price} <small>/ night</small></span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Link className="utility-cta" to="/explore">
            Explore our stays <ArrowRight size={17} />
          </Link>
        )}
      </section>
      <p className="utility-note">
        {isLogin || isSignup
          ? 'No accounts, authentication, or reservations are processed in this preview.'
          : 'A considered collection. A better way to get away.'}
      </p>
    </main>
  )
}

export default UtilityPage
