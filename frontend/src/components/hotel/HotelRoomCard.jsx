import { motion, useReducedMotion } from 'framer-motion'
import { BedDouble, Check, Coffee, UsersRound } from 'lucide-react'
import { formatINR } from '../../data/hotels.js'
import HotelImage from './HotelImage.jsx'

function HotelRoomCard({ room, isSelected, onSelect, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`hotel-room-card${isSelected ? ' hotel-room-card--selected' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.16) }}
    >
      <div className="hotel-room-photo">
        <HotelImage
          src={room.image}
          alt={room.imageAlt}
          kind="room"
        />
        <span>Sample room photo</span>
      </div>
      <div className="hotel-room-copy">
        <div className="hotel-room-title-row">
          <div>
            <p className="hotel-detail-eyebrow">SAMPLE ROOM</p>
            <h3>{room.name}</h3>
          </div>
          <p className="hotel-room-price">
            <strong>{formatINR(room.priceINR)}</strong>
            <span>/ night</span>
          </p>
        </div>
        <p className="hotel-room-description">{room.description}</p>
        <div className="hotel-room-facts">
          <span><BedDouble size={15} /> {room.bedType}</span>
          <span><UsersRound size={15} /> Up to {room.maxOccupancy}</span>
          <span>{room.sizeM2} m2</span>
        </div>
        <div className="hotel-room-breakfast">
          <Coffee size={15} />
          {room.breakfastIncluded ? 'Breakfast included (sample)' : 'Breakfast not included'}
        </div>
        <ul className="hotel-room-inclusions" aria-label={`${room.name} included sample amenities`}>
          {room.includedAmenities.map((amenity) => (
            <li key={amenity}><Check size={12} /> {amenity}</li>
          ))}
          {room.includedAmenities.length === 0 && <li>Standard room amenities</li>}
        </ul>
        <p className="hotel-room-cancellation">{room.cancellationPolicy}</p>
        <button
          className="hotel-room-select"
          type="button"
          aria-pressed={isSelected}
          onClick={onSelect}
        >
          {isSelected ? 'Selected room' : 'Select room'}
        </button>
      </div>
    </motion.article>
  )
}

export default HotelRoomCard
