import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Check, Download, Printer } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import BookingShell, { BookingNotice } from '../components/booking/BookingShell.jsx'
import BookingStaySummary from '../components/booking/BookingStaySummary.jsx'
import { formatINR } from '../data/hotels.js'
import {
  downloadConfirmationPdf,
  formatBookingDate,
  readConfirmedBooking,
} from '../utils/bookingFlow.js'
import './BookingFlow.css'

function BookingConfirmationPage() {
  const { bookingId } = useParams()
  const [downloadError, setDownloadError] = useState('')
  const result = useMemo(() => {
    try {
      return { booking: readConfirmedBooking(bookingId), error: '' }
    } catch (error) {
      return { booking: null, error: error.message }
    }
  }, [bookingId])
  const booking = result.booking

  if (!booking) {
    return (
      <BookingShell activeStep={3}>
        <BookingNotice
          title="Confirmation not found"
          message={result.error || 'This demo confirmation is not saved in this browser.'}
          linkTo="/explore"
        />
      </BookingShell>
    )
  }

  function downloadPdf() {
    try {
      downloadConfirmationPdf(booking)
      setDownloadError('')
    } catch {
      setDownloadError('The confirmation PDF could not be created in this browser.')
    }
  }

  return (
    <BookingShell activeStep={3}>
      <motion.section
        className="booking-step booking-confirmation-step"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Link className="booking-back-link" to="/explore">
          <ArrowLeft size={15} /> Explore more sample stays
        </Link>

        <div className="booking-confirmation-hero">
          <span className="booking-confirmation-check"><Check size={27} strokeWidth={1.7} /></span>
          <p className="booking-eyebrow">YOUR DEMONSTRATION RESERVATION</p>
          <h1>Everything is in place.</h1>
          <p>This confirmation is for the StayEase project demo only. It is not a real hotel reservation.</p>
          <div className="booking-reference">
            <span>BOOKING REFERENCE</span>
            <strong>{booking.bookingId}</strong>
            <small>{booking.status}</small>
          </div>
        </div>

        <div className="booking-confirmation-layout">
          <section className="booking-confirmation-details" id="booking-detail-card" aria-labelledby="confirmation-details-heading">
            <div className="booking-confirmation-card-heading">
              <div>
                <p className="booking-eyebrow">RESERVATION SUMMARY</p>
                <h2 id="confirmation-details-heading">Your stay details</h2>
              </div>
              <span className="booking-confirmed-pill"><Check size={13} /> Confirmed (Demo)</span>
            </div>

            <dl className="booking-confirmation-facts">
              <div><dt>Lead guest</dt><dd>{booking.guestDetails.fullName}</dd></div>
              <div><dt>Email</dt><dd>{booking.guestDetails.email}</dd></div>
              <div><dt>Mobile</dt><dd>{booking.guestDetails.mobile} · {booking.guestDetails.country}</dd></div>
              <div><dt>Room</dt><dd>{booking.roomName}</dd></div>
              <div><dt>Check-in</dt><dd>{formatBookingDate(booking.checkIn)}</dd></div>
              <div><dt>Check-out</dt><dd>{formatBookingDate(booking.checkOut)}</dd></div>
              <div><dt>Guests</dt><dd>{booking.guests} ({booking.guestDetails.adults} adults, {booking.guestDetails.children} children)</dd></div>
              <div><dt>Nights</dt><dd>{booking.nights}</dd></div>
              <div><dt>Payment method</dt><dd>{booking.paymentMethod}</dd></div>
              <div><dt>Booking date</dt><dd>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(booking.bookedAt))}</dd></div>
              <div className="booking-confirmation-amount"><dt>Total estimated · illustrative</dt><dd>{formatINR(booking.total)}</dd></div>
            </dl>

            {booking.guestDetails.specialRequests && (
              <div className="booking-confirmation-request">
                <strong>Special requests</strong>
                <p>{booking.guestDetails.specialRequests}</p>
              </div>
            )}

            <div className="booking-confirmation-actions">
              <button type="button" className="booking-primary-button" onClick={downloadPdf}>
                Download PDF <Download size={16} />
              </button>
              <button type="button" className="booking-secondary-button" onClick={() => window.print()}>
                Print confirmation <Printer size={16} />
              </button>
            </div>
            {downloadError && <p className="booking-form-alert" role="alert">{downloadError}</p>}
            <p className="booking-confirmation-footnote">
              No payment was collected. The amount and payment method are recorded as demonstration data only.
            </p>
          </section>

          <div className="booking-confirmation-stay">
            <BookingStaySummary booking={booking} showGuestDetails />
            <Link className="booking-property-link" to={`/hotel/${booking.hotelId}`}>
              View sample hotel details <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="booking-confirmation-bottom-actions">
          <Link className="booking-secondary-link" to="/">Return to StayEase home</Link>
          <a className="booking-text-link" href="#booking-detail-card">View booking details</a>
        </div>
      </motion.section>
    </BookingShell>
  )
}

export default BookingConfirmationPage
