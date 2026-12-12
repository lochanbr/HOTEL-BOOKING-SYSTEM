import { useState } from 'react'
import { ArrowRight, CalendarDays, MapPin, Search, UsersRound, X } from 'lucide-react'
import { cities, states } from '../../data/hotels.js'

function localDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function HotelSearch({ initialSearch, onSearch, onClear }) {
  const [search, setSearch] = useState(initialSearch)
  const today = localDateString(new Date())
  const hasSearch = Boolean(search.destination || search.checkIn || search.checkOut || search.guests !== '2')

  function handleCheckInChange(value) {
    setSearch({
      ...search,
      checkIn: value,
      checkOut: search.checkOut && value >= search.checkOut ? '' : search.checkOut,
    })
  }

  function clearSearch() {
    setSearch({ destination: '', checkIn: '', checkOut: '', guests: '2' })
    onClear()
  }

  return (
    <form
      className="discovery-search"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch(event, search)
      }}
      aria-label="Search hotels"
    >
      <label className="discovery-search-field discovery-destination-field">
        <span><MapPin size={15} /> Destination or hotel</span>
        <input
          type="search"
          value={search.destination}
          onChange={(event) => setSearch({ ...search, destination: event.target.value })}
          placeholder="Try Goa or a hotel name"
          list="stay-cities"
          aria-label="Search by destination or hotel name"
        />
        <datalist id="stay-cities">
          {cities.map((city) => <option value={city} key={`city-${city}`} />)}
          {states.map((state) => <option value={state} key={`state-${state}`} />)}
        </datalist>
      </label>
      <label className="discovery-search-field">
        <span><CalendarDays size={15} /> Check in</span>
        <input
          type="date"
          value={search.checkIn}
          min={today}
          onChange={(event) => handleCheckInChange(event.target.value)}
          aria-label="Check-in date"
        />
      </label>
      <label className="discovery-search-field">
        <span><CalendarDays size={15} /> Check out</span>
        <input
          type="date"
          value={search.checkOut}
          min={search.checkIn || today}
          onChange={(event) => setSearch({ ...search, checkOut: event.target.value })}
          aria-label="Check-out date"
        />
      </label>
      <label className="discovery-search-field discovery-guests-field">
        <span><UsersRound size={15} /> Guests</span>
        <select
          value={search.guests}
          onChange={(event) => setSearch({ ...search, guests: event.target.value })}
          aria-label="Number of guests"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
            <option key={count} value={count}>{count} {count === 1 ? 'guest' : 'guests'}</option>
          ))}
        </select>
      </label>
      <button className="discovery-search-button" type="submit">
        <Search size={16} /><span>Search stays</span><ArrowRight size={16} />
      </button>
      {hasSearch && (
        <button className="discovery-clear-search" type="button" onClick={clearSearch}>
          <X size={13} /> Clear search
        </button>
      )}
    </form>
  )
}

export default HotelSearch
