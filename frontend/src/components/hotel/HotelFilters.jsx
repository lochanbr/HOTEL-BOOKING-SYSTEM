import { useEffect, useRef } from 'react'
import { Check, SlidersHorizontal, X } from 'lucide-react'
import { cities, FILTER_AMENITIES, HOTEL_CATEGORIES } from '../../data/hotels.js'

function toggleValue(values, value) {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value]
}

function HotelFilters({
  states,
  citiesByState,
  draftFilters,
  setDraftFilters,
  activeCount,
  priceError,
  isMobileOpen,
  onApply,
  onClear,
  onClose,
  closeButtonRef,
}) {
  const headingId = 'hotel-filters-heading'
  const filterPanelRef = useRef(null)
  const availableCities = draftFilters.state
    ? citiesByState[draftFilters.state] ?? []
    : cities

  useEffect(() => {
    if (!isMobileOpen) return undefined

    function keepFocusInPanel(event) {
      if (event.key !== 'Tab') return
      const focusableElements = filterPanelRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', keepFocusInPanel)
    return () => document.removeEventListener('keydown', keepFocusInPanel)
  }, [isMobileOpen])

  function setArrayValue(key, value) {
    setDraftFilters((current) => ({
      ...current,
      [key]: toggleValue(current[key], value),
    }))
  }

  return (
    <>
      {isMobileOpen && (
        <button
          className="discovery-filter-backdrop"
          type="button"
          aria-label="Close hotel filters"
          onClick={onClose}
        />
      )}
      <aside
        className={`discovery-filter-panel${isMobileOpen ? ' discovery-filter-panel--open' : ''}`}
        id="hotel-filter-panel"
        aria-labelledby={headingId}
        aria-modal={isMobileOpen || undefined}
        role={isMobileOpen ? 'dialog' : 'complementary'}
        ref={filterPanelRef}
      >
        <div className="discovery-filter-heading">
          <div>
            <span className="filter-eyebrow"><SlidersHorizontal size={13} /> REFINE YOUR STAY</span>
            <h2 id={headingId}>Filters{activeCount > 0 && <span>{activeCount}</span>}</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="filter-close-button"
            type="button"
            aria-label="Close filters"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        <div className="discovery-filter-content">
          <label className="filter-select-label" htmlFor="filter-state">State or territory</label>
          <select
            className="filter-city-select"
            id="filter-state"
            value={draftFilters.state}
            onChange={(event) => setDraftFilters((current) => ({
              ...current,
              state: event.target.value,
              city: '',
            }))}
          >
            <option value="">All states</option>
            {states.map((state) => (
              <option value={state} key={state}>{state === 'Delhi' ? 'Delhi (NCT)' : state}</option>
            ))}
          </select>

          <label className="filter-select-label" htmlFor="filter-city">City or destination</label>
          <select
            className="filter-city-select"
            id="filter-city"
            value={draftFilters.city}
            onChange={(event) => setDraftFilters((current) => ({ ...current, city: event.target.value }))}
          >
            <option value="">All cities</option>
            {availableCities.map((city) => <option value={city} key={city}>{city}</option>)}
          </select>

          <fieldset className="filter-group">
            <legend>Price per night <span>(INR)</span></legend>
            <div className="price-range-inputs">
              <label>
                <span>Minimum</span>
                <input
                  type="number"
                  min="0"
                  step="500"
                  inputMode="numeric"
                  value={draftFilters.minPrice}
                  onChange={(event) => setDraftFilters((current) => ({ ...current, minPrice: event.target.value }))}
                  placeholder="₹ 0"
                  aria-label="Minimum price per night"
                />
              </label>
              <span className="price-range-dash">—</span>
              <label>
                <span>Maximum</span>
                <input
                  type="number"
                  min="0"
                  step="500"
                  inputMode="numeric"
                  value={draftFilters.maxPrice}
                  onChange={(event) => setDraftFilters((current) => ({ ...current, maxPrice: event.target.value }))}
                  placeholder="No limit"
                  aria-label="Maximum price per night"
                />
              </label>
            </div>
          </fieldset>

          {priceError && <p className="filter-price-error" role="alert">{priceError}</p>}

          <fieldset className="filter-group">
            <legend>Guest rating</legend>
            <div className="filter-options">
              {[5, 4, 3].map((stars) => (
                <label className="filter-option" key={stars}>
                  <input
                    type="checkbox"
                    checked={draftFilters.stars.includes(stars)}
                    onChange={() => setArrayValue('stars', stars)}
                  />
                  <span className="custom-checkbox"><Check size={11} /></span>
                  <span className="filter-option-label">{stars} star</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="filter-group">
            <legend>Hotel category</legend>
            <div className="filter-options">
              {HOTEL_CATEGORIES.map((category) => (
                <label className="filter-option" key={category.value}>
                  <input
                    type="checkbox"
                    checked={draftFilters.categories.includes(category.value)}
                    onChange={() => setArrayValue('categories', category.value)}
                  />
                  <span className="custom-checkbox"><Check size={11} /></span>
                  <span className="filter-option-label">{category.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="filter-group">
            <legend>Amenities</legend>
            <div className="filter-options">
              {FILTER_AMENITIES.map((amenity) => (
                <label className="filter-option" key={amenity}>
                  <input
                    type="checkbox"
                    checked={draftFilters.amenities.includes(amenity)}
                    onChange={() => setArrayValue('amenities', amenity)}
                  />
                  <span className="custom-checkbox"><Check size={11} /></span>
                  <span className="filter-option-label">{amenity}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="discovery-filter-actions">
          <button className="filter-clear-button" type="button" onClick={onClear}>Clear all filters</button>
          <button className="filter-apply-button" type="button" onClick={onApply}>
            Apply filters <span>{activeCount > 0 ? `(${activeCount})` : ''}</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default HotelFilters
