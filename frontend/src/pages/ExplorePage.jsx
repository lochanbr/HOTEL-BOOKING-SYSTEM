import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Menu,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import CustomerAccountNav from '../components/CustomerAccountNav.jsx'
import HotelFilters from '../components/hotel/HotelFilters.jsx'
import HotelGrid from '../components/hotel/HotelGrid.jsx'
import HotelSearch from '../components/hotel/HotelSearch.jsx'
import HotelSort from '../components/hotel/HotelSort.jsx'
import { BrandMark } from '../components/SiteHeader.jsx'
import { citiesByState, formatINR, hotelRegions, hotels } from '../data/hotels.js'
import './ExplorePage.css'

const PAGE_SIZE = 8
const emptyFilters = {
  state: '',
  city: '',
  minPrice: '',
  maxPrice: '',
  stars: [],
  categories: [],
  amenities: [],
}

function readSearchParams(searchString) {
  const params = new URLSearchParams(searchString)
  return {
    destination: params.get('destination') || '',
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '2',
  }
}

function countFilters(filters) {
  return Number(Boolean(filters.state))
    + Number(Boolean(filters.city))
    + Number(Boolean(filters.minPrice))
    + Number(Boolean(filters.maxPrice))
    + filters.stars.length
    + filters.categories.length
    + filters.amenities.length
}

function ExploreHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="discovery-header">
      <div className="discovery-header-inner">
        <BrandMark />
        <nav
          className={`discovery-nav${isMenuOpen ? ' discovery-nav--open' : ''}`}
          id="discovery-navigation"
          aria-label="Main navigation"
        >
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link className="discovery-nav-active" to="/explore" aria-current="page" onClick={() => setIsMenuOpen(false)}>Explore stays</Link>
          <Link to="/#destinations" onClick={() => setIsMenuOpen(false)}>Destinations</Link>
          <Link to="/#about" onClick={() => setIsMenuOpen(false)}>Our story</Link>
          <CustomerAccountNav variant="discovery" mobile onNavigate={() => setIsMenuOpen(false)} />
        </nav>
        <div className="discovery-header-actions">
          <CustomerAccountNav variant="discovery" />
        </div>
        <button
          className="discovery-mobile-nav-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="discovery-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}

function EmptyResults({ onClear, hasActiveSearch }) {
  return (
    <div className="discovery-empty-state">
      <span className="discovery-empty-icon"><Building2 size={26} strokeWidth={1.3} /></span>
      <p className="discovery-empty-eyebrow">A QUIETER CORNER OF INDIA</p>
      <h3>No stays found just yet.</h3>
      <p>Try a different city, adjust your filters, or explore the full collection.</p>
      <button type="button" onClick={onClear}>
        {hasActiveSearch ? 'Clear search & filters' : 'Clear all filters'} <ArrowRight size={15} />
      </button>
    </div>
  )
}

function ExplorePage() {
  const location = useLocation()
  const [, setSearchParams] = useSearchParams()
  const appliedSearch = useMemo(() => readSearchParams(location.search), [location.search])
  const [draftFilters, setDraftFilters] = useState(emptyFilters)
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters)
  const [sortBy, setSortBy] = useState('recommended')
  const [viewMode, setViewMode] = useState('grid')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [priceError, setPriceError] = useState('')
  const filterTriggerRef = useRef(null)
  const filterCloseRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isMobileFiltersOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const filterTrigger = filterTriggerRef.current
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMobileFiltersOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    filterCloseRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      filterTrigger?.focus()
    }
  }, [isMobileFiltersOpen])

  const resultHotels = useMemo(() => {
    const destination = appliedSearch.destination.trim().toLocaleLowerCase()
    const guests = Number(appliedSearch.guests || 1)
    const minPrice = appliedFilters.minPrice === '' ? null : Number(appliedFilters.minPrice)
    const maxPrice = appliedFilters.maxPrice === '' ? null : Number(appliedFilters.maxPrice)

    const filteredHotels = hotels.filter((hotel) => {
      const searchableText = `${hotel.name} ${hotel.city} ${hotel.state}`.toLocaleLowerCase()
      if (destination && !searchableText.includes(destination)) return false
      if (hotel.maxGuests < guests) return false
      if (appliedFilters.state && hotel.state !== appliedFilters.state) return false
      if (appliedFilters.city && hotel.city !== appliedFilters.city) return false
      if (minPrice !== null && hotel.priceINR < minPrice) return false
      if (maxPrice !== null && hotel.priceINR > maxPrice) return false
      if (appliedFilters.stars.length && !appliedFilters.stars.includes(hotel.stars)) return false
      if (appliedFilters.categories.length && !appliedFilters.categories.includes(hotel.category)) return false
      if (appliedFilters.amenities.some((amenity) => !hotel.amenities.includes(amenity))) return false
      return true
    })

    return filteredHotels.sort((first, second) => {
      if (sortBy === 'price-asc') return first.priceINR - second.priceINR
      if (sortBy === 'price-desc') return second.priceINR - first.priceINR
      if (sortBy === 'rating') return second.guestScore - first.guestScore
      if (sortBy === 'reviews') return second.reviewCount - first.reviewCount
      return Number(second.featured) - Number(first.featured)
        || second.guestScore - first.guestScore
        || second.reviewCount - first.reviewCount
    })
  }, [appliedFilters, appliedSearch, sortBy])

  const activeFilterCount = countFilters(appliedFilters)
  const hasActiveSearch = Boolean(
    appliedSearch.destination
    || appliedSearch.checkIn
    || appliedSearch.checkOut
    || appliedSearch.guests !== '2',
  )
  const visibleHotels = resultHotels.slice(0, visibleCount)

  function handleSearchSubmit(event, search) {
    event.preventDefault()
    setSearchError('')
    if (Boolean(search.checkIn) !== Boolean(search.checkOut)) {
      setSearchError('Choose both check-in and check-out dates, or leave both blank.')
      return
    }
    if (search.checkIn && search.checkOut <= search.checkIn) {
      setSearchError('Check-out must be later than check-in.')
      return
    }

    setVisibleCount(PAGE_SIZE)
    const params = new URLSearchParams()
    if (search.destination.trim()) params.set('destination', search.destination.trim())
    if (search.checkIn) params.set('checkIn', search.checkIn)
    if (search.checkOut) params.set('checkOut', search.checkOut)
    if (search.guests !== '2') params.set('guests', search.guests)
    setSearchParams(params, { replace: true })
  }

  function clearSearch() {
    setSearchError('')
    setVisibleCount(PAGE_SIZE)
    setSearchParams({}, { replace: true })
  }

  function clearAllFilters() {
    setDraftFilters(emptyFilters)
    setAppliedFilters(emptyFilters)
    setPriceError('')
    setVisibleCount(PAGE_SIZE)
    setIsMobileFiltersOpen(false)
  }

  function applyFilters() {
    const minimum = draftFilters.minPrice === '' ? null : Number(draftFilters.minPrice)
    const maximum = draftFilters.maxPrice === '' ? null : Number(draftFilters.maxPrice)
    if (minimum !== null && maximum !== null && maximum < minimum) {
      setPriceError('Maximum price should be at least the minimum price.')
      return
    }

    setPriceError('')
    setAppliedFilters({
      ...draftFilters,
      minPrice: minimum === null ? '' : String(minimum),
      maxPrice: maximum === null ? '' : String(maximum),
    })
    setVisibleCount(PAGE_SIZE)
    setIsMobileFiltersOpen(false)
  }

  function clearSearchAndFilters() {
    clearAllFilters()
    clearSearch()
  }

  return (
    <div className="explore-page">
      <ExploreHeader />
      <main>
        <section className="discovery-hero">
          <span className="discovery-hero-ornament discovery-hero-ornament--one" aria-hidden="true" />
          <span className="discovery-hero-ornament discovery-hero-ornament--two" aria-hidden="true" />
          <motion.div
            className="discovery-hero-content"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="discovery-eyebrow"><span /> THE STAYEASE INDIA COLLECTION</p>
            <h1>Discover exceptional<br /><em>stays across India.</em></h1>
            <p className="discovery-hero-copy">
              From storied havelis to serene coastal retreats, find a stay with a sense of place.
            </p>
            <p className="sample-catalogue-note">
              <span className="sample-note-dot" />
              Illustrative sample listings · Rates and availability are not live
            </p>
          </motion.div>
        </section>

        <section className="discovery-search-wrap" aria-label="Find a hotel">
          <HotelSearch
            key={location.search}
            initialSearch={appliedSearch}
            onSearch={handleSearchSubmit}
            onClear={clearSearch}
          />
          {searchError && <p className="discovery-search-error" role="alert">{searchError}</p>}
          <p className="availability-note">
            <Check size={13} /> Dates are saved for a future availability check; no live inventory is connected.
          </p>
        </section>

        <section className="discovery-main section-wrap" aria-label="Hotel results">
          <div className="discovery-mobile-filter-row">
            <button
              ref={filterTriggerRef}
              className="mobile-filter-trigger"
              type="button"
              aria-expanded={isMobileFiltersOpen}
              aria-controls="hotel-filter-panel"
              onClick={() => setIsMobileFiltersOpen(true)}
            >
              <SlidersHorizontal size={15} /> Filters
              {activeFilterCount > 0 && <span>{activeFilterCount}</span>}
            </button>
            <span>{resultHotels.length} {resultHotels.length === 1 ? 'stay' : 'stays'} found</span>
          </div>

          <div className="discovery-layout">
            <HotelFilters
              states={hotelRegions}
              citiesByState={citiesByState}
              draftFilters={draftFilters}
              setDraftFilters={(updater) => {
                setPriceError('')
                setDraftFilters(updater)
              }}
              activeCount={activeFilterCount}
              priceError={priceError}
              isMobileOpen={isMobileFiltersOpen}
              onApply={applyFilters}
              onClear={clearAllFilters}
              onClose={() => setIsMobileFiltersOpen(false)}
              closeButtonRef={filterCloseRef}
            />

            <div className="discovery-results-column">
              <div className="discovery-results-intro">
                <div>
                  <p className="discovery-results-eyebrow">A STAY FOR EVERY KIND OF JOURNEY</p>
                  <h2>{resultHotels.length} considered {resultHotels.length === 1 ? 'stay' : 'stays'}</h2>
                </div>
                <p className="discovery-results-caption">
                  Showing {Math.min(visibleCount, resultHotels.length)} of {resultHotels.length}
                </p>
              </div>

              {(activeFilterCount > 0 || hasActiveSearch) && (
                <div className="active-filter-strip" aria-label="Active search and filters">
                  {appliedSearch.destination && <span className="active-filter-chip">Search: {appliedSearch.destination}</span>}
                  {appliedSearch.checkIn && (
                    <span className="active-filter-chip">
                      {appliedSearch.checkIn} — {appliedSearch.checkOut}
                    </span>
                  )}
                  {appliedSearch.guests !== '2' && <span className="active-filter-chip">{appliedSearch.guests} guests</span>}
                  {appliedFilters.state && <span className="active-filter-chip">{appliedFilters.state}</span>}
                  {appliedFilters.city && <span className="active-filter-chip">{appliedFilters.city}</span>}
                  {appliedFilters.stars.map((rating) => <span className="active-filter-chip" key={`star-${rating}`}>{rating} star</span>)}
                  {appliedFilters.categories.map((category) => <span className="active-filter-chip" key={category}>{category}</span>)}
                  {appliedFilters.amenities.map((amenity) => <span className="active-filter-chip" key={amenity}>{amenity}</span>)}
                  {(appliedFilters.minPrice || appliedFilters.maxPrice) && (
                    <span className="active-filter-chip">
                      {appliedFilters.minPrice ? formatINR(Number(appliedFilters.minPrice)) : '₹0'}
                      {' – '}
                      {appliedFilters.maxPrice ? formatINR(Number(appliedFilters.maxPrice)) : 'Any'}
                    </span>
                  )}
                  <button type="button" onClick={clearSearchAndFilters}>Clear all</button>
                </div>
              )}

              <HotelSort
                sortBy={sortBy}
                onSortChange={(nextSort) => {
                  setSortBy(nextSort)
                  setVisibleCount(PAGE_SIZE)
                }}
                viewMode={viewMode}
                onViewChange={setViewMode}
              />

              {visibleHotels.length > 0 ? (
                <>
                  <HotelGrid hotels={visibleHotels} viewMode={viewMode} />
                  {visibleCount < resultHotels.length && (
                    <div className="load-more-wrap">
                      <button type="button" className="load-more-button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                        Discover more stays <ChevronDown size={16} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <EmptyResults
                  onClear={hasActiveSearch ? clearSearchAndFilters : clearAllFilters}
                  hasActiveSearch={hasActiveSearch}
                />
              )}

              <p className="results-footnote">
                Sample hotel names, photographs, reviews and rates are illustrative only. Confirm all details directly when booking.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="discovery-footer">
        <div className="section-wrap discovery-footer-inner">
          <span>© {new Date().getFullYear()} StayEase</span>
          <span>Thoughtful stays, across India.</span>
          <Link to="/">Back to StayEase <ArrowRight size={14} /></Link>
        </div>
      </footer>
    </div>
  )
}

export default ExplorePage
