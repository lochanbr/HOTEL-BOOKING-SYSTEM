import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  BedDouble,
  Check,
  Clock3,
  Coffee,
  Heart,
  Dumbbell,
  MapPin,
  Plane,
  ShieldCheck,
  Share2,
  Sparkles,
  Star,
  UsersRound,
  Utensils,
  Waves,
  Wind,
  Wifi,
  Car,
} from 'lucide-react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import HotelGallery from '../components/hotel/HotelGallery.jsx'
import HotelRoomSelection from '../components/hotel/HotelRoomSelection.jsx'
import { createHotelRoomOptions } from '../data/hotelRoomOptions.js'
import { HOTEL_CATEGORIES, hotels } from '../data/hotels.js'
import { createBookingDraft, saveBookingDraft } from '../utils/bookingFlow.js'
import './ExplorePage.css'
import './HotelDetailExperience.css'

const reviewNames = ['Aarav K.', 'Mira S.', 'Kabir R.']
const reviewSnippets = [
  (hotel) => `A fictional guest note about a relaxed sample stay in ${hotel.city}. The local setting made a lovely starting point for the trip.`,
  (hotel) => `This demonstration review praises the calm atmosphere and the chance to explore ${hotel.city} at the pace we wanted.`,
  (hotel) => `An illustrative review mentioning a comfortable room and an easy base for discovering ${hotel.city}.`,
]

const amenityIcons = {
  'Wi-Fi': Wifi,
  'Swimming Pool': Waves,
  Restaurant: Utensils,
  Breakfast: Coffee,
  Parking: Car,
  'Air Conditioning': Wind,
  Spa: Sparkles,
  'Fitness Centre': Dumbbell,
  'Room Service': Bell,
  'Airport Transfer': Plane,
}

const reviewDistribution = [
  { stars: 5, share: 61 },
  { stars: 4, share: 24 },
  { stars: 3, share: 10 },
  { stars: 2, share: 3 },
  { stars: 1, share: 2 },
]

function readBooking(searchString) {
  const params = new URLSearchParams(searchString)
  return {
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '2',
  }
}

function formatCityState(hotel) {
  if (hotel.city !== hotel.state) return `${hotel.city}, ${hotel.state}`
  return hotel.state === 'Delhi' ? 'Delhi (NCT)' : hotel.city
}

function getGalleryPhotos(hotel) {
  const roleLabels = {
    primary: 'hotel exterior',
    exterior: 'hotel exterior',
    lobby: 'hotel lobby',
    pool: 'hotel swimming pool',
    restaurant: 'hotel restaurant',
    propertyFacilities: 'hotel property facility',
  }
  const seenPhotos = new Set()
  const imageRoles = Object.entries(roleLabels).map(([role, description]) => (
    (Array.isArray(hotel.hotelImages[role])
      ? hotel.hotelImages[role]
      : hotel.hotelImages[role] ? [hotel.hotelImages[role]] : []
    ).map((src, index) => {
      const sourceForRole = hotel.hotelImageSources?.[role]
      const source = Array.isArray(sourceForRole) ? sourceForRole[index] : sourceForRole
      const photoDescription = hotel.hotelImageLabels?.[role] ?? description
      return {
        src,
        description: photoDescription,
        label: photoDescription.replace('hotel ', ''),
        alt: `Representative sample ${photoDescription} for a ${hotel.category.toLowerCase()}; not a photograph of the listed property.`,
        source,
      }
    })
  ))
  return [
    ...imageRoles.map((rolePhotos) => rolePhotos[0]).filter(Boolean),
    ...imageRoles.flatMap((rolePhotos) => rolePhotos.slice(1)),
  ]
    .filter((photo) => {
      if (seenPhotos.has(photo.src)) return false
      seenPhotos.add(photo.src)
      return true
    })
    .slice(0, 5)
}

function getNearbyReferences(hotel) {
  const seed = [...hotel.id].reduce((total, character) => total + character.charCodeAt(0), 0)
  return [
    { name: `${hotel.city} cultural district (sample)`, distance: 1.2 + (seed % 18) / 10 },
    { name: `${hotel.city} heritage or nature site (sample)`, distance: 2.4 + (seed % 37) / 10 },
    { name: 'Regional airport', distance: 6.8 + (seed % 63) / 10 },
  ].map((place) => ({ ...place, distance: place.distance.toFixed(1) }))
}

function getReviewMetrics(hotel) {
  const offsets = [0.1, 0.2, 0.1, 0.3, 0.2]
  return ['Cleanliness', 'Location', 'Comfort', 'Facilities', 'Service'].map((name, index) => ({
    name,
    score: Math.max(3.8, hotel.guestScore - offsets[index] + (index === 1 ? 0.1 : 0)),
  }))
}

function RevealSection({ children, className = '', id }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.section
      className={`hotel-content-section ${className}`}
      id={id}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42 }}
    >
      {children}
    </motion.section>
  )
}

function HotelDetailPage() {
  const { hotelId } = useParams()
  const hotel = hotels.find((item) => item.id === hotelId)
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchParamsRef = useRef(searchParams)
  const [selectedRooms, setSelectedRooms] = useState({})
  const [savedHotels, setSavedHotels] = useState({})
  const [shareNotice, setShareNotice] = useState(null)
  const [bookingStartError, setBookingStartError] = useState('')
  const reduceMotion = useReducedMotion()
  const booking = useMemo(() => readBooking(location.search), [location.search])
  const bookingRef = useRef(booking)
  const selectedRoomId = selectedRooms[hotelId] ?? ''
  const isFavorite = Boolean(savedHotels[hotelId])
  const shareMessage = shareNotice?.hotelId === hotelId ? shareNotice.message : ''
  const galleryPhotos = useMemo(() => (hotel ? getGalleryPhotos(hotel) : []), [hotel])
  const rooms = useMemo(() => (hotel ? createHotelRoomOptions(hotel) : []), [hotel])
  const categoryLabel = HOTEL_CATEGORIES.find((category) => category.value === hotel?.category)?.label ?? hotel?.category
  const metrics = useMemo(() => (hotel ? getReviewMetrics(hotel) : []), [hotel])
  const nearbyReferences = useMemo(() => (hotel ? getNearbyReferences(hotel) : []), [hotel])
  const backToExplore = `/explore${location.search}`

  useEffect(() => {
    searchParamsRef.current = searchParams
    bookingRef.current = booking
  }, [booking, searchParams])

  if (!hotel) {
    return (
      <main className="hotel-detail-page">
        <div className="hotel-detail-topbar section-wrap">
          <Link to="/explore"><ArrowLeft size={16} /> Back to stays</Link>
          <Link to="/" className="detail-brand">StayEase</Link>
        </div>
        <section className="hotel-detail-not-found">
          <p className="discovery-eyebrow"><span /> STAYEASE INDIA COLLECTION</p>
          <h1>We could not find that stay.</h1>
          <p>This sample listing may have moved. Explore the collection to find another place to begin.</p>
          <Link className="detail-back-button" to="/explore">Explore stays <ArrowUpRight size={15} /></Link>
        </section>
      </main>
    )
  }

  function updateBooking(field, value) {
    const nextBooking = { ...bookingRef.current, [field]: value }
    if (field === 'checkIn' && nextBooking.checkOut && value >= nextBooking.checkOut) {
      nextBooking.checkOut = ''
    }

    const params = new URLSearchParams(searchParamsRef.current)
    for (const [key, nextValue] of Object.entries(nextBooking)) {
      if (nextValue) params.set(key, nextValue)
      else params.delete(key)
    }
    bookingRef.current = nextBooking
    searchParamsRef.current = params
    setSearchParams(params, { replace: true })
  }

  function beginBooking(room) {
    try {
      const draft = createBookingDraft({
        hotelId: hotel.id,
        roomId: room.id,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: booking.guests,
      })
      saveBookingDraft(draft)
      setBookingStartError('')
      navigate('/booking')
    } catch (error) {
      setBookingStartError(error.message)
    }
  }

  async function shareHotel() {
    const shareData = {
      title: `${hotel.name} | StayEase sample listing`,
      text: `Explore this illustrative StayEase listing in ${formatCityState(hotel)}.`,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        setShareNotice({ hotelId, message: 'Listing shared.' })
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url)
        setShareNotice({ hotelId, message: 'Sample listing link copied.' })
      } else {
        setShareNotice({ hotelId, message: 'Sharing is unavailable here. Copy the address from your browser.' })
      }
    } catch (error) {
      if (error?.name === 'AbortError') return
      setShareNotice({ hotelId, message: 'Could not share the link. Copy the address from your browser instead.' })
    }
  }

  return (
    <main className="hotel-detail-page hotel-experience">
      <div className="hotel-detail-topbar section-wrap">
        <Link to={backToExplore}><ArrowLeft size={16} /> Back to stays</Link>
        <Link to="/" className="detail-brand">StayEase</Link>
        <span className="detail-sample-label">DEMO HOTEL LISTING</span>
      </div>

      <article className="hotel-detail-content section-wrap">
        <motion.header
          className="hotel-experience-header"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="hotel-detail-heading">
            <p className="discovery-eyebrow"><span /> {categoryLabel?.toUpperCase()} · {hotel.stars} STAR SAMPLE</p>
            <h1>{hotel.name}</h1>
            <p className="hotel-experience-location"><MapPin size={16} /> {formatCityState(hotel)}</p>
            <p className="hotel-experience-address">{hotel.address}</p>
            <div className="hotel-experience-rating">
              <span className="hotel-experience-stars" aria-label={`${hotel.stars} sample stars`}>
                {Array.from({ length: hotel.stars }, (_, index) => <Star size={15} fill="currentColor" key={index} />)}
              </span>
              <strong>{hotel.guestScore.toFixed(1)}</strong>
              <span>{hotel.reviewCount.toLocaleString('en-IN')} illustrative reviews</span>
              <span className="hotel-category-pill">{categoryLabel}</span>
            </div>
          </div>
          <div className="hotel-experience-actions">
            <button
              type="button"
              className={`hotel-utility-button${isFavorite ? ' is-favorite' : ''}`}
              aria-pressed={isFavorite}
              onClick={() => setSavedHotels((saved) => ({ ...saved, [hotelId]: !saved[hotelId] }))}
            >
              <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
              {isFavorite ? 'Saved' : 'Save to favourites'}
            </button>
            <button type="button" className="hotel-utility-button" onClick={shareHotel}>
              <Share2 size={16} /> Share
            </button>
          </div>
        </motion.header>

        {shareMessage && <p className="hotel-share-message" role="status">{shareMessage}</p>}

        <HotelGallery photos={galleryPhotos} hotelName={hotel.name} city={hotel.city} />
        {hotel.primaryPhotoSource && (
          <p className="hotel-photo-attribution">
            Representative image credit: <a href={hotel.primaryPhotoSource.sourceUrl} target="_blank" rel="noreferrer">
              {hotel.primaryPhotoSource.author}
            </a>
            {' · '}
            <a href={hotel.primaryPhotoSource.licenseUrl || hotel.primaryPhotoSource.sourceUrl} target="_blank" rel="noreferrer">
              {hotel.primaryPhotoSource.license}
            </a>
          </p>
        )}
        <p className="hotel-demo-notice">
          This is a fictional demonstration property. Names, descriptions, addresses, photographs, ratings, reviews, and prices are sample content and are not independently verified.
        </p>

        <nav className="hotel-detail-anchor-nav" aria-label="Hotel information sections">
          <a href="#overview">Overview</a>
          <a href="#amenities">Amenities</a>
          <a href="#rooms">Rooms</a>
          <a href="#reviews">Reviews</a>
          <a href="#location">Location</a>
          <a href="#policies">Policies</a>
        </nav>

        <div className="hotel-overview-grid">
          <RevealSection className="hotel-overview-section" id="overview">
            <div className="hotel-section-heading">
              <p className="hotel-detail-eyebrow">A SENSE OF PLACE</p>
              <h2>Hotel overview</h2>
            </div>
            <div className="hotel-overview-copy">
              <h3>A considered place to stay</h3>
              <p>{hotel.description}</p>
              <p className="hotel-overview-disclaimer">
                The description above is sample editorial copy for this demo listing, not a verified property description.
              </p>
            </div>
            <div className="hotel-highlights">
              <h3>Stay highlights</h3>
              <ul>
                <li><Check size={15} /> {categoryLabel} sample property</li>
                <li><Check size={15} /> Accommodates up to {hotel.maxGuests} guests</li>
                {hotel.amenities.slice(0, 3).map((amenity) => (
                  <li key={amenity}><Check size={15} /> {amenity}</li>
                ))}
              </ul>
            </div>
          </RevealSection>

          <aside className="hotel-property-facts">
            <p className="hotel-detail-eyebrow">PROPERTY INFORMATION</p>
            <h2>At a glance</h2>
            <dl>
              <div><dt>Category</dt><dd>{categoryLabel}</dd></div>
              <div><dt>Star class</dt><dd>{hotel.stars} sample stars</dd></div>
              <div><dt>Guest score</dt><dd>{hotel.guestScore.toFixed(1)} / 5 demo score</dd></div>
              <div><dt>Maximum capacity</dt><dd>{hotel.maxGuests} guests</dd></div>
              <div><dt>Check-in</dt><dd><Clock3 size={14} /> 3:00 PM (sample)</dd></div>
              <div><dt>Check-out</dt><dd><Clock3 size={14} /> 11:00 AM (sample)</dd></div>
            </dl>
            <p className="hotel-facts-note">Times and property details are illustrative only.</p>
          </aside>
        </div>

        <RevealSection className="hotel-amenities-section" id="amenities">
          <div className="hotel-section-heading">
            <p className="hotel-detail-eyebrow">THOUGHTFUL COMFORTS</p>
            <h2>Included amenities</h2>
            <p>Only facilities listed for this sample property are shown.</p>
          </div>
          {hotel.amenities.length ? (
            <ul className="hotel-amenity-grid">
              {hotel.amenities.map((amenity) => {
                const AmenityIcon = amenityIcons[amenity] ?? Sparkles
                return (
                  <li key={amenity}>
                    <span><AmenityIcon size={19} strokeWidth={1.5} /></span>
                    <div><strong>{amenity}</strong><small>Sample property facility</small></div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="hotel-empty-note">No sample amenities are listed for this property.</p>
          )}
        </RevealSection>

        <HotelRoomSelection
          hotel={hotel}
          rooms={rooms}
          selectedRoomId={selectedRoomId}
          onSelectRoom={(roomId) => setSelectedRooms((selected) => ({ ...selected, [hotelId]: roomId }))}
          booking={booking}
          onBookingChange={updateBooking}
          onStartBooking={beginBooking}
          bookingStartError={bookingStartError}
        />

        <RevealSection className="hotel-reviews-section" id="reviews">
          <div className="hotel-section-heading">
            <p className="hotel-detail-eyebrow">ILLUSTRATIVE FEEDBACK</p>
            <h2>Guest reviews</h2>
            <p>All review content and scores on this page are fictional demo data.</p>
          </div>
          <div className="hotel-reviews-layout">
            <div className="hotel-review-score-card">
              <span>Sample guest score</span>
              <strong>{hotel.guestScore.toFixed(1)}<small> / 5</small></strong>
              <div className="hotel-review-stars" aria-label={`${hotel.guestScore.toFixed(1)} out of 5 sample score`}>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star size={15} fill={index < Math.round(hotel.guestScore) ? 'currentColor' : 'none'} key={index} />
                ))}
              </div>
              <p>Based on {hotel.reviewCount.toLocaleString('en-IN')} illustrative reviews</p>
              <div className="hotel-rating-distribution" aria-label="Illustrative rating distribution">
                {reviewDistribution.map((rating) => (
                  <div className="hotel-rating-row" key={rating.stars}>
                    <span>{rating.stars} star</span>
                    <span className="hotel-rating-track"><span style={{ width: `${rating.share}%` }} /></span>
                    <span>{rating.share}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hotel-review-metrics">
              <p className="hotel-detail-eyebrow">DEMO CATEGORY SCORES</p>
              {metrics.map((metric) => (
                <div className="hotel-review-metric" key={metric.name}>
                  <span>{metric.name}</span>
                  <span className="hotel-metric-track">
                    <span style={{ width: `${(metric.score / 5) * 100}%` }} />
                  </span>
                  <strong>{metric.score.toFixed(1)}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="hotel-review-quotes">
            {reviewSnippets.map((getQuote, index) => (
              <article className="hotel-review-card" key={reviewNames[index]}>
                <p className="hotel-review-demo-label"><Star size={12} fill="currentColor" /> DEMO REVIEW</p>
                <blockquote>{getQuote(hotel)}</blockquote>
                <div><span className="hotel-review-avatar">{reviewNames[index].slice(0, 1)}</span><strong>{reviewNames[index]}</strong><span>Sample guest</span></div>
              </article>
            ))}
          </div>
        </RevealSection>

        <RevealSection className="hotel-location-section" id="location">
          <div className="hotel-section-heading">
            <p className="hotel-detail-eyebrow">FIND YOUR WAY</p>
            <h2>Location &amp; area</h2>
            <p>No map or live geocoding is connected to this demonstration page.</p>
          </div>
          <div className="hotel-location-grid">
            <div className="hotel-location-address">
              <span className="hotel-location-icon"><MapPin size={21} /></span>
              <p className="hotel-detail-eyebrow">SAMPLE ADDRESS</p>
              <h3>{formatCityState(hotel)}</h3>
              <address>{hotel.address}</address>
              <p>Address and exact property location are illustrative and not verified.</p>
            </div>
            <div className="hotel-nearby-list">
              <div className="hotel-nearby-heading">
                  <h3>Nearby attractions &amp; reference points</h3>
                <span>Illustrative distances</span>
              </div>
              {nearbyReferences.map((place) => (
                <div className="hotel-nearby-item" key={place.name}>
                  <span><MapPin size={15} /> {place.name}</span>
                  <strong>~{place.distance} km</strong>
                </div>
              ))}
              <p>Distances are sample estimates only and are not based on verified coordinates.</p>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="hotel-policies-section" id="policies">
          <div className="hotel-section-heading">
            <p className="hotel-detail-eyebrow">PLEASE NOTE</p>
            <h2>Sample hotel policies</h2>
            <p>These fictional policies are placeholders, not actual property terms.</p>
          </div>
          <div className="hotel-policy-list">
            <details>
              <summary><Clock3 size={16} /> Check-in and check-out</summary>
              <p>Illustrative check-in begins at 3:00 PM and check-out is by 11:00 AM. Confirm actual times with a property before travel.</p>
            </details>
            <details>
              <summary><ShieldCheck size={16} /> Cancellation</summary>
              <p>Room-specific cancellation notes are demonstration content only. No cancellation or reservation is possible through StayEase at this stage.</p>
            </details>
            <details>
              <summary><UsersRound size={16} /> Children and extra guests</summary>
              <p>Sample room capacities are shown for interface demonstration. Child, cot, and extra-bed policies have not been verified.</p>
            </details>
            <details>
              <summary><Sparkles size={16} /> Pets</summary>
              <p>Pet policies are not connected to this sample catalogue. Contact a property directly to confirm its actual rules.</p>
            </details>
            <details>
              <summary><ShieldCheck size={16} /> Identification and additional charges</summary>
              <p>Identification requirements and taxes vary by property and location. The estimate on this page is fictional and must not be used as a quote.</p>
            </details>
          </div>
        </RevealSection>

        <div className="hotel-detail-bottom-link">
          <Link to={backToExplore}><ArrowLeft size={15} /> Back to the StayEase collection</Link>
          <span><BedDouble size={15} /> Thoughtful stays, across India.</span>
        </div>
      </article>
    </main>
  )
}

export default HotelDetailPage
