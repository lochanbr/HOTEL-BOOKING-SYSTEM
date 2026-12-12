import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import BookingShell, { BookingNotice } from '../components/booking/BookingShell.jsx'
import BookingStaySummary from '../components/booking/BookingStaySummary.jsx'
import {
  readBookingDraft,
  saveBookingDraft,
  validateGuestDetails,
} from '../utils/bookingFlow.js'
import './BookingFlow.css'

const initialGuestDetails = {
  fullName: '',
  email: '',
  mobile: '',
  country: 'India',
  adults: '2',
  children: '0',
  specialRequests: '',
}

function getInitialDraft() {
  try {
    return { draft: readBookingDraft(), error: '' }
  } catch (error) {
    return { draft: null, error: error.message }
  }
}

function BookingPage() {
  const navigate = useNavigate()
  const [initial] = useState(getInitialDraft)
  const [draft, setDraft] = useState(initial.draft)
  const [formValues, setFormValues] = useState(() => (
    initial.draft?.guestDetails ?? {
      ...initialGuestDetails,
      adults: String(initial.draft?.guests ?? 2),
    }
  ))
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      if (name === 'adults' || name === 'children') delete next.guestCount
      return next
    })
    setFormError('')
  }

  function submitGuestDetails(event) {
    event.preventDefault()
    if (!draft) return

    const result = validateGuestDetails(formValues, { maxGuests: draft.maxGuests })
    setErrors(result.errors)
    if (!result.isValid) return

    try {
      const saved = saveBookingDraft({
        ...draft,
        guests: result.guestCount,
        guestDetails: result.guestDetails,
      })
      setDraft(saved)
      navigate('/booking/payment')
    } catch (error) {
      setFormError(error.message)
    }
  }

  if (!draft) {
    return (
      <BookingShell activeStep={1}>
        <BookingNotice
          title="Your sample stay is not ready"
          message={initial.error || 'Choose a room and valid stay dates before entering guest details.'}
        />
      </BookingShell>
    )
  }

  if (draft.confirmationId) {
    return <Navigate to={`/booking/confirmation/${draft.confirmationId}`} replace />
  }

  const hotelDetailsPath = `/hotel/${draft.hotelId}?${new URLSearchParams({
    checkIn: draft.checkIn,
    checkOut: draft.checkOut,
    guests: String(draft.guests),
  }).toString()}`

  return (
    <BookingShell activeStep={1}>
      <motion.section
        className="booking-step"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Link className="booking-back-link" to={hotelDetailsPath}>
          <ArrowLeft size={15} /> Back to room selection
        </Link>
        <div className="booking-step-heading">
          <p className="booking-eyebrow">A FEW DETAILS BEFORE YOU UNWIND</p>
          <h1>Who is travelling?</h1>
          <p>Enter lead guest details to prepare this illustrative reservation.</p>
        </div>

        <div className="booking-details-layout">
          <form className="booking-guest-form" onSubmit={submitGuestDetails} noValidate>
            <div className="booking-form-heading">
              <span className="booking-form-icon"><ShieldCheck size={19} /></span>
              <div>
                <h2>Lead guest information</h2>
                <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
              </div>
            </div>

            <div className="booking-form-grid">
              <label className="booking-field booking-field--wide">
                <span>Full name <b aria-hidden="true">*</b></span>
                <input
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  value={formValues.fullName}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'guest-name-error' : undefined}
                />
                {errors.fullName && <small id="guest-name-error" className="booking-field-error">{errors.fullName}</small>}
              </label>

              <label className="booking-field">
                <span>Email address <b aria-hidden="true">*</b></span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formValues.email}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'guest-email-error' : undefined}
                />
                {errors.email && <small id="guest-email-error" className="booking-field-error">{errors.email}</small>}
              </label>

              <label className="booking-field">
                <span>Country <b aria-hidden="true">*</b></span>
                <select
                  name="country"
                  autoComplete="country-name"
                  value={formValues.country}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? 'guest-country-error' : undefined}
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="United Arab Emirates">United Arab Emirates</option>
                </select>
                {errors.country && <small id="guest-country-error" className="booking-field-error">{errors.country}</small>}
              </label>

              <label className="booking-field">
                <span>Mobile number <b aria-hidden="true">*</b></span>
                <input
                  type="tel"
                  name="mobile"
                  autoComplete="tel-national"
                  inputMode="tel"
                  value={formValues.mobile}
                  onChange={updateField}
                  placeholder="Local number"
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={errors.mobile ? 'guest-mobile-error' : 'guest-mobile-hint'}
                />
                <small id={errors.mobile ? 'guest-mobile-error' : 'guest-mobile-hint'} className={errors.mobile ? 'booking-field-error' : 'booking-field-hint'}>
                  {errors.mobile || 'Enter the number in the selected country’s local format.'}
                </small>
              </label>

              <label className="booking-field">
                <span>Adults <b aria-hidden="true">*</b></span>
                <input
                  type="number"
                  name="adults"
                  min="1"
                  max={draft.maxGuests}
                  step="1"
                  value={formValues.adults}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.adults || errors.guestCount)}
                  aria-describedby={errors.adults ? 'guest-adults-error' : undefined}
                />
                {errors.adults && <small id="guest-adults-error" className="booking-field-error">{errors.adults}</small>}
              </label>

              <label className="booking-field">
                <span>Children</span>
                <input
                  type="number"
                  name="children"
                  min="0"
                  max={draft.maxGuests}
                  step="1"
                  value={formValues.children}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.children || errors.guestCount)}
                  aria-describedby={errors.children ? 'guest-children-error' : undefined}
                />
                {errors.children && <small id="guest-children-error" className="booking-field-error">{errors.children}</small>}
              </label>

              {errors.guestCount && <p className="booking-field-error booking-capacity-error" role="alert">{errors.guestCount}</p>}

              <label className="booking-field booking-field--wide">
                <span>Special requests <small>(optional)</small></span>
                <textarea
                  name="specialRequests"
                  rows="3"
                  maxLength="500"
                  value={formValues.specialRequests}
                  onChange={updateField}
                  placeholder="Share any preferences for the sample stay."
                  aria-invalid={Boolean(errors.specialRequests)}
                  aria-describedby={errors.specialRequests ? 'guest-requests-error' : undefined}
                />
                {errors.specialRequests && <small id="guest-requests-error" className="booking-field-error">{errors.specialRequests}</small>}
              </label>
            </div>

            {formError && <p className="booking-form-alert" role="alert">{formError}</p>}
            <p className="booking-privacy-note">Guest details stay in this browser for this demo. They are not sent to a server.</p>
            <button className="booking-primary-button" type="submit">
              Review booking <ArrowRight size={16} />
            </button>
          </form>

          <BookingStaySummary booking={draft} />
        </div>
      </motion.section>
    </BookingShell>
  )
}

export default BookingPage
