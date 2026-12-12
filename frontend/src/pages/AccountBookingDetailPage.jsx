import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import AccountLayout from '../components/account/AccountLayout.jsx'
import HotelImage from '../components/hotel/HotelImage.jsx'
import { formatINR } from '../data/hotels.js'
import { formatBookingDate, readConfirmedBooking } from '../utils/bookingFlow.js'

function getCustomerBooking(bookingId, customerId) {
  try {
    const booking = readConfirmedBooking(bookingId)
    if (!booking || booking.customerId !== customerId) return { booking: null, error: '' }
    return { booking, error: '' }
  } catch (error) {
    return { booking: null, error: error.message }
  }
}

function AccountBookingDetailPage() {
  const { bookingId } = useParams()
  const { user } = useAuth()
  const result = useMemo(() => getCustomerBooking(bookingId, user.id), [bookingId, user.id])
  const booking = result.booking

  return (
    <AccountLayout
      title="Booking details"
      description="A private view of a reservation linked to your demo account."
    >
      {!booking ? (
        <div className="account-booking-not-found" role={result.error ? 'alert' : 'status'}>
          <h2>Booking not found</h2>
          <p>
            {result.error || 'This booking is not linked to your signed-in account, or it is not saved in this browser.'}
          </p>
          <Link to="/account/bookings">Return to my bookings</Link>
        </div>
      ) : (
        <article className="account-booking-detail-card">
          <div className="account-detail-photo">
            <HotelImage
              className="account-detail-image"
              src={booking.hotelImage}
              alt={`Representative sample ${booking.hotelCategory.toLowerCase()} property photograph; not a photograph of ${booking.hotelName}.`}
            />
          </div>
          <div className="account-detail-body">
            <div className="account-detail-heading">
              <div>
                <p className="account-eyebrow">{booking.bookingId}</p>
                <h2>{booking.hotelName}</h2>
                <p>{booking.city}, {booking.state} · {booking.roomName}</p>
              </div>
              <span className="account-booking-status">{booking.status}</span>
            </div>
            <dl className="account-detail-facts">
              <div><dt>Lead guest</dt><dd>{booking.guestDetails.fullName}</dd></div>
              <div><dt>Email</dt><dd>{booking.guestDetails.email}</dd></div>
              <div><dt>Mobile</dt><dd>{booking.guestDetails.mobile} · {booking.guestDetails.country}</dd></div>
              <div><dt>Stay dates</dt><dd>{formatBookingDate(booking.checkIn)} – {formatBookingDate(booking.checkOut)}</dd></div>
              <div><dt>Length of stay</dt><dd>{booking.nights} {booking.nights === 1 ? 'night' : 'nights'}</dd></div>
              <div><dt>Party</dt><dd>{booking.guests} ({booking.guestDetails.adults} adults, {booking.guestDetails.children} children)</dd></div>
              <div><dt>Payment method</dt><dd>{booking.paymentMethod}</dd></div>
              <div><dt>Booking date</dt><dd>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(booking.bookedAt))}</dd></div>
              <div className="account-detail-total"><dt>Total · illustrative</dt><dd>{formatINR(booking.total)}</dd></div>
            </dl>
            <p className="account-booking-room">
              Demo reservation only. No payment was collected and no live availability was checked.
            </p>
            <p><Link className="account-booking-link" to="/account/bookings">Back to my bookings</Link></p>
          </div>
        </article>
      )}
    </AccountLayout>
  )
}

export default AccountBookingDetailPage
