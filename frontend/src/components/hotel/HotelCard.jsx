import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin, Star } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { formatINR, HOTEL_CATEGORIES } from '../../data/hotels.js'
import HotelImage from './HotelImage.jsx'

function HotelCard({ hotel, viewMode, index }) {
  const reduceMotion = useReducedMotion()
  const [searchParams] = useSearchParams()
  const categoryLabel = HOTEL_CATEGORIES.find((category) => category.value === hotel.category)?.label ?? hotel.category
  const search = searchParams.toString()
  const detailPath = `/hotel/${hotel.id}${search ? `?${search}` : ''}`

  return (
    <motion.article
      className={`discovery-hotel-card${viewMode === 'list' ? ' discovery-hotel-card--list' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
    >
      <Link
        className="discovery-hotel-image-link"
        to={detailPath}
        aria-label={`View ${hotel.name} details`}
      >
        <HotelImage
          className="discovery-hotel-image"
          src={hotel.hotelImages.primary}
          alt={`Representative sample ${hotel.category.toLowerCase()} hotel photograph; not a photograph of ${hotel.name} or its destination.`}
          loading={index < 4 ? 'eager' : 'lazy'}
        />
        <span className="discovery-photo-credit">SAMPLE LISTING · SAMPLE PHOTOGRAPH</span>
        {hotel.featured && <span className="discovery-featured-tag">STAYEASE PICK</span>}
        <span className="discovery-photo-arrow"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="discovery-hotel-copy">
        <div className="discovery-hotel-topline">
          <span className="discovery-category-tag">{categoryLabel}</span>
          <span className="discovery-star-count" aria-label={`${hotel.stars} star hotel`}>{hotel.stars} star</span>
          <span className="discovery-rating"><Star size={13} fill="currentColor" /> {hotel.guestScore.toFixed(1)} <small>({hotel.reviewCount} reviews)</small></span>
        </div>
        <h3><Link to={detailPath}>{hotel.name}</Link></h3>
        <p className="discovery-location">
          <MapPin size={13} /> {hotel.city}{hotel.city === hotel.state ? '' : `, ${hotel.state}`}
        </p>
        <p className="discovery-hotel-description">{hotel.description}</p>
        <ul className="discovery-amenity-list" aria-label="Selected amenities">
          {hotel.amenities.slice(0, 3).map((amenity) => <li key={amenity}>{amenity}</li>)}
          {hotel.amenities.length > 3 && <li>+{hotel.amenities.length - 3}</li>}
        </ul>
        <div className="discovery-hotel-bottom">
          <p className="discovery-price">
            <span>Starting from</span>
            <strong>{formatINR(hotel.priceINR)} <small>/ night</small></strong>
          </p>
          <Link className="discovery-details-link" to={detailPath}>
            View details <ArrowUpRight size={15} />
          </Link>
        </div>
        {hotel.primaryPhotoSource && (
          <p className="discovery-photo-attribution">
            Image credit: <a href={hotel.primaryPhotoSource.sourceUrl} target="_blank" rel="noreferrer">
              {hotel.primaryPhotoSource.author}
            </a>
            {' · '}
            <a href={hotel.primaryPhotoSource.licenseUrl || hotel.primaryPhotoSource.sourceUrl} target="_blank" rel="noreferrer">
              {hotel.primaryPhotoSource.license}
            </a>
          </p>
        )}
      </div>
    </motion.article>
  )
}

export default HotelCard
