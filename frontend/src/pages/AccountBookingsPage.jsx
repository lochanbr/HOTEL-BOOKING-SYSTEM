import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import AccountLayout from '../components/account/AccountLayout.jsx'
import HotelImage from '../components/hotel/HotelImage.jsx'
import { formatINR } from '../data/hotels.js'
import {
  formatBookingDate,
  readConfirmedBookingsForCustomer,
  readUnlinkedBookingsCount,
} from '../utils/bookingFlow.js'

function getBookingHistory(customerId) {
  try {
    return {
      bookings: readConfirmedBookingsForCustomer(customerId),
      unlinkedCount: readUnlinkedBookingsCount(),
      error: '',
    }
  } catch (error) {
    return { bookings: [], unlinkedCount: 0, error: error.message }
  }
}

function AccountBookingsPage() {
  const { user } = useAuth()
  const [history] = useState(() => getBookingHistory(user.id))

  return (
    <AccountLayout
      title="My bookings"
      description="Your confirmed StayEase demo reservations are collected here."
    >
      <div className="account-card-heading">
        <h2>Reservation history</h2>
        <p>Only demo bookings linked to your signed-in account appear in this list.</p>
      </div>

      {history.error && <p className="account-form-error" role="alert">{history.error}</p>}

      {history.unlinkedCount > 0 && (
        <p className="account-legacy-notice" role="note">
          {history.unlinkedCount} earlier demo {history.unlinkedCount === 1 ? 'booking remains' : 'bookings remain'} saved in this browser without an account link. They are kept intact but excluded from this history because this demo cannot verify who made them.
        </p>
      )}

      {!history.error && history.bookings.length === 0 && (
        <div className="account-empty-state">
          <h3>No account bookings yet</h3>
          <p>When you complete a demo reservation while signed in, it will appear here.</p>
          <Link to="/explore">Explore sample stays</Link>
        </div>
      )}

      {history.bookings.length > 0 && (
        <div className="account-booking-list">
          {history.bookings.map((booking) => (
            <article className="account-booking-card" key={booking.bookingId}>
              <div className="account-booking-image-wrap">
                <HotelImage
                  className="account-booking-image"
                  src={booking.hotelImage}
                  alt={`Representative sample ${booking.hotelCategory.toLowerCase()} property photograph; not a photograph of ${booking.hotelName}.`}
                />
              </div>
              <div className="account-booking-copy">
                <div className="account-booking-topline">
                  <span className="account-booking-reference">{booking.bookingId}</span>
                  <span className="account-booking-status">{booking.status}</span>
                </div>
                <h3>{booking.hotelName}</h3>
                <p className="account-booking-destination">{booking.city}, {booking.state}</p>
                <p className="account-booking-room">{booking.roomName}</p>
                <dl className="account-booking-facts">
                  <div><dt>Check-in</dt><dd>{formatBookingDate(booking.checkIn)}</dd></div>
                  <div><dt>Check-out</dt><dd>{formatBookingDate(booking.checkOut)}</dd></div>
                  <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
                  <div><dt>Total · illustrative</dt><dd>{formatINR(booking.total)}</dd></div>
                </dl>
                <div className="account-booking-actions">
                  <span>Sample reservation only</span>
                  <Link to={`/account/bookings/${encodeURIComponent(booking.bookingId)}`}>View details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </AccountLayout>
  )
}

export default AccountBookingsPage
