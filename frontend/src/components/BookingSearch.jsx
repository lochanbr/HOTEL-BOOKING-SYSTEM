import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, MapPin, UsersRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function localDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function BookingSearch() {
  const navigate = useNavigate()
  const today = localDateString(new Date())
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [error, setError] = useState('')

  function handleCheckInChange(event) {
    const nextCheckIn = event.target.value
    setCheckIn(nextCheckIn)
    if (checkOut && nextCheckIn >= checkOut) setCheckOut('')
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (checkOut <= checkIn) {
      setError('Check-out must be after your check-in date.')
      return
    }

    const params = new URLSearchParams({
      destination: destination.trim(),
      checkIn,
      checkOut,
      guests,
    })
    navigate(`/explore?${params.toString()}`)
  }

  return (
    <form className="booking-search" onSubmit={handleSubmit} aria-label="Search for a hotel">
      <label className="search-field search-destination">
        <span className="search-label"><MapPin size={15} /> Destination</span>
        <input
          type="text"
          placeholder="Where would you like to go?"
          value={destination}
          onChange={(event) => {
            setDestination(event.target.value)
            setError('')
          }}
          required
          aria-label="Destination"
        />
      </label>
      <label className="search-field">
        <span className="search-label"><CalendarDays size={15} /> Check in</span>
        <input
          type="date"
          value={checkIn}
          min={today}
          onChange={handleCheckInChange}
          required
          aria-label="Check-in date"
        />
      </label>
      <label className="search-field">
        <span className="search-label"><CalendarDays size={15} /> Check out</span>
        <input
          type="date"
          value={checkOut}
          min={checkIn || today}
          onChange={(event) => {
            setCheckOut(event.target.value)
            setError('')
          }}
          required
          aria-label="Check-out date"
        />
      </label>
      <label className="search-field search-guests">
        <span className="search-label"><UsersRound size={15} /> Guests</span>
        <select
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
          aria-label="Number of guests"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((guestCount) => (
            <option key={guestCount} value={guestCount}>
              {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
            </option>
          ))}
        </select>
      </label>
      <motion.button
        className="search-submit"
        type="submit"
        whileHover={{ backgroundColor: '#A88B5E' }}
        whileTap={{ scale: 0.985 }}
      >
        <span>Find a stay</span><ArrowRight size={18} />
      </motion.button>
      {error && <p className="search-error" role="alert">{error}</p>}
    </form>
  )
}

export default BookingSearch
