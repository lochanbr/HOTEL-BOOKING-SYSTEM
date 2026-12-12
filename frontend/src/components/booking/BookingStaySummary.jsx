import { BedDouble, CalendarDays, UsersRound } from 'lucide-react'
import { formatINR } from '../../data/hotels.js'
import { formatBookingDate } from '../../utils/bookingFlow.js'
import HotelImage from '../hotel/HotelImage.jsx'

function BookingStaySummary({ booking, showGuestDetails = false }) {
  const guestDetails = booking.guestDetails

  return (
    <aside className="booking-stay-summary" aria-label="Sample stay and price summary">
      <div className="booking-summary-photo">
        <HotelImage
          className="booking-summary-image"
          src={booking.hotelImage}
          alt={`Representative sample ${booking.hotelCategory.toLowerCase()} property photograph; not a photograph of ${booking.hotelName}.`}
        />
        <span>SAMPLE PROPERTY PHOTOGRAPH</span>
      </div>

      <div className="booking-summary-body">
        <p className="booking-eyebrow">YOUR ILLUSTRATIVE STAY</p>
        <h2>{booking.hotelName}</h2>
        <p className="booking-summary-location">{booking.city}, {booking.state}</p>

        <div className="booking-summary-room">
          <BedDouble size={17} aria-hidden="true" />
          <span>{booking.roomName}</span>
        </div>
        <dl className="booking-summary-facts">
          <div>
            <dt><CalendarDays size={15} /> Check-in</dt>
            <dd>{formatBookingDate(booking.checkIn)}</dd>
          </div>
          <div>
            <dt><CalendarDays size={15} /> Check-out</dt>
            <dd>{formatBookingDate(booking.checkOut)}</dd>
          </div>
          <div>
            <dt><UsersRound size={15} /> Guests</dt>
            <dd>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</dd>
          </div>
          <div>
            <dt>Length of stay</dt>
            <dd>{booking.nights} {booking.nights === 1 ? 'night' : 'nights'}</dd>
          </div>
        </dl>

        {showGuestDetails && guestDetails && (
          <div className="booking-summary-guest">
            <p className="booking-eyebrow">LEAD GUEST</p>
            <strong>{guestDetails.fullName}</strong>
            <span>{guestDetails.email}</span>
            <span>{guestDetails.adults} adults · {guestDetails.children} children</span>
          </div>
        )}

        <div className="booking-price-breakdown">
          <div>
            <span>{booking.nights} × {formatINR(booking.pricePerNight)} per night</span>
            <strong>{formatINR(booking.subtotal)}</strong>
          </div>
          <div>
            <span>Illustrative taxes &amp; fees (12%)</span>
            <strong>{formatINR(booking.taxesAndFees)}</strong>
          </div>
          <div className="booking-price-total">
            <span>Total estimated</span>
            <strong>{formatINR(booking.total)}</strong>
          </div>
        </div>
        <p className="booking-summary-disclaimer">Sample pricing only. Taxes and fees are illustrative and no room availability is checked.</p>
      </div>
    </aside>
  )
}

export default BookingStaySummary
