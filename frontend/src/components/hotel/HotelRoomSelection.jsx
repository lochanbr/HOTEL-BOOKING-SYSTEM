import { ArrowRight, CalendarDays, Check, Info, UsersRound } from 'lucide-react'
import { formatINR } from '../../data/hotels.js'
import {
  calculateNights,
  calculatePriceBreakdown,
  formatBookingDate,
  localDateString,
  parseIsoDate,
} from '../../utils/bookingFlow.js'
import HotelRoomCard from './HotelRoomCard.jsx'
import './HotelRoomSelection.css'

function HotelRoomSelection({
  hotel,
  rooms,
  selectedRoomId,
  onSelectRoom,
  booking,
  onBookingChange,
  onStartBooking,
  bookingStartError,
}) {
  const selectedRoom = rooms.find((room) => room.id === selectedRoomId)
  const checkInTimestamp = parseIsoDate(booking.checkIn)
  const checkOutTimestamp = parseIsoDate(booking.checkOut)
  const nights = calculateNights(booking.checkIn, booking.checkOut)
  const todayTimestamp = parseIsoDate(localDateString())
  const guestCount = Number(booking.guests)
  const isGuestCountValid = Number.isInteger(guestCount)
    && guestCount >= 1
    && guestCount <= hotel.maxGuests
    && (!selectedRoom || guestCount <= selectedRoom.maxOccupancy)

  let dateError = ''
  if (!booking.checkIn && !booking.checkOut) {
    dateError = 'Choose check-in and check-out dates to calculate a sample estimate.'
  } else if (!booking.checkIn || !booking.checkOut) {
    dateError = 'Choose both check-in and check-out dates.'
  } else if (checkInTimestamp === null || checkOutTimestamp === null) {
    dateError = 'Enter valid check-in and check-out dates.'
  } else if (checkInTimestamp < todayTimestamp) {
    dateError = 'Check-in cannot be in the past.'
  } else if (checkOutTimestamp <= checkInTimestamp) {
    dateError = 'Check-out must be later than check-in.'
  }

  const guestError = isGuestCountValid
    ? ''
    : `Choose 1 to ${selectedRoom?.maxOccupancy ?? hotel.maxGuests} guests for this room.`
  const canEstimate = Boolean(selectedRoom) && !dateError && !guestError
  const quote = canEstimate ? calculatePriceBreakdown(selectedRoom.priceINR, nights) : null
  const roomSubtotal = quote?.subtotal ?? 0
  const sampleFees = quote?.taxesAndFees ?? 0
  const sampleTotal = quote?.total ?? 0
  const validGuestOptions = Array.from({ length: Math.min(hotel.maxGuests, 8) }, (_, index) => String(index + 1))

  return (
    <section className="hotel-content-section hotel-room-selection" id="rooms" aria-labelledby="hotel-rooms-heading">
      <div className="hotel-section-heading">
        <p className="hotel-detail-eyebrow">REST WELL, YOUR WAY</p>
        <h2 id="hotel-rooms-heading">Choose your room</h2>
        <p>Room names, photographs, inclusions, and rates are sample content only.</p>
      </div>

      <div className="hotel-rooms-layout">
        <div className="hotel-room-list">
          {rooms.map((room, index) => (
            <HotelRoomCard
              key={room.id}
              room={room}
              index={index}
              isSelected={room.id === selectedRoomId}
              onSelect={() => onSelectRoom(room.id)}
            />
          ))}
        </div>

        <aside className="hotel-booking-summary" aria-live="polite">
          <p className="hotel-detail-eyebrow">ILLUSTRATIVE BOOKING SUMMARY</p>
          <h3>{selectedRoom ? 'Your stay estimate' : 'Plan your stay'}</h3>
          {!selectedRoom && (
            <p className="hotel-booking-prompt">Select a sample room to see an estimated stay total.</p>
          )}

          <dl className="hotel-summary-property">
            <div><dt>Hotel</dt><dd>{hotel.name}</dd></div>
            <div><dt>Room</dt><dd>{selectedRoom?.name ?? 'Select a room'}</dd></div>
          </dl>

          <div className="hotel-booking-fields">
            <label>
              <span><CalendarDays size={14} /> Check-in</span>
              <input
                type="date"
                min={localDateString(new Date())}
                value={booking.checkIn}
                onChange={(event) => onBookingChange('checkIn', event.target.value)}
                aria-label="Booking check-in date"
              />
            </label>
            <label>
              <span><CalendarDays size={14} /> Check-out</span>
              <input
                type="date"
                min={booking.checkIn || localDateString(new Date())}
                value={booking.checkOut}
                onChange={(event) => onBookingChange('checkOut', event.target.value)}
                aria-label="Booking check-out date"
              />
            </label>
            <label>
              <span><UsersRound size={14} /> Guests</span>
              <select
                value={booking.guests}
                onChange={(event) => onBookingChange('guests', event.target.value)}
                aria-label="Booking guest count"
              >
                {!validGuestOptions.includes(booking.guests) && (
                  <option value={booking.guests}>
                    {booking.guests ? `Invalid selection (${booking.guests})` : 'Choose guests'}
                  </option>
                )}
                {validGuestOptions.map((count) => (
                  <option value={count} key={count}>{count} {count === '1' ? 'guest' : 'guests'}</option>
                ))}
              </select>
            </label>
          </div>

          {dateError && <p className="hotel-booking-error" role="status">{dateError}</p>}
          {guestError && <p className="hotel-booking-error" role="alert">{guestError}</p>}

          {selectedRoom && (
            <div className="hotel-booking-totals">
              <div><span>Stay dates</span><strong>{formatBookingDate(booking.checkIn)} - {formatBookingDate(booking.checkOut)}</strong></div>
              <div><span>Nights</span><strong>{nights > 0 ? nights : '-'}</strong></div>
              <div><span>Guests</span><strong>{Number.isInteger(guestCount) && guestCount > 0 ? guestCount : '-'}</strong></div>
              <div><span>Price per night</span><strong>{formatINR(selectedRoom.priceINR)}</strong></div>
              {canEstimate && (
                <>
                  <div><span>Room subtotal</span><strong>{formatINR(roomSubtotal)}</strong></div>
                  <div><span>Illustrative taxes &amp; fees (12%)</span><strong>{formatINR(sampleFees)}</strong></div>
                </>
              )}
              <div className="hotel-booking-total">
                <span>Estimated total</span>
                <strong>{canEstimate ? formatINR(sampleTotal) : 'Add valid dates and guests'}</strong>
              </div>
            </div>
          )}

          <p className="hotel-booking-disclaimer">
            <Info size={14} /> Demo estimate only. No room is reserved, and taxes, prices, and availability are not live.
          </p>
          {canEstimate && <p className="hotel-booking-valid"><Check size={14} /> Sample dates and guest count are valid.</p>}
          {bookingStartError && <p className="hotel-booking-error" role="alert">{bookingStartError}</p>}
          {canEstimate && (
            <button
              className="hotel-booking-continue"
              type="button"
              onClick={() => onStartBooking(selectedRoom)}
            >
              Continue to guest details <ArrowRight size={16} />
            </button>
          )}
        </aside>
      </div>
    </section>
  )
}

export default HotelRoomSelection
