import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CreditCard, Landmark, ShieldCheck, Smartphone } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import BookingShell, { BookingNotice } from '../components/booking/BookingShell.jsx'
import BookingStaySummary from '../components/booking/BookingStaySummary.jsx'
import {
  confirmDemoBooking,
  PAYMENT_METHOD_LABELS,
  readBookingDraft,
  validateGuestDetails,
} from '../utils/bookingFlow.js'
import './BookingFlow.css'

function getInitialDraft() {
  try {
    return { draft: readBookingDraft(), error: '' }
  } catch (error) {
    return { draft: null, error: error.message }
  }
}

const paymentOptions = [
  { value: 'upi', label: 'UPI', detail: 'Use a fictional demo UPI profile.', Icon: Smartphone },
  { value: 'card', label: 'Credit or debit card', detail: 'Use the prefilled demonstration card profile.', Icon: CreditCard },
  { value: 'netbanking', label: 'Net banking', detail: 'Choose a sandbox bank profile; no sign-in is required.', Icon: Landmark },
]

function BookingPaymentPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [initial] = useState(getInitialDraft)
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [paymentState, setPaymentState] = useState('ready')
  const [paymentError, setPaymentError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const processingRef = useRef(false)
  const draft = initial.draft
  const guestValidation = draft?.guestDetails
    ? validateGuestDetails(draft.guestDetails, { maxGuests: draft.maxGuests })
    : null

  if (!draft) {
    return (
      <BookingShell activeStep={2}>
        <BookingNotice
          title="No booking to review"
          message={initial.error || 'Start with a sample room and complete guest details before the payment demonstration.'}
          linkTo="/explore"
        />
      </BookingShell>
    )
  }

  if (draft.confirmationId) {
    return <Navigate to={`/booking/confirmation/${draft.confirmationId}`} replace />
  }

  if (!guestValidation?.isValid || guestValidation.guestCount !== draft.guests) {
    return (
      <BookingShell activeStep={2}>
        <BookingNotice
          title="Guest details need attention"
          message="Review the lead guest and room capacity before continuing to the demo payment."
          linkTo="/booking"
          linkLabel="Return to guest details"
        />
      </BookingShell>
    )
  }

  function choosePaymentMethod(event) {
    setPaymentMethod(event.target.value)
    setPaymentState('ready')
    setPaymentError('')
  }

  function simulateFailure() {
    setPaymentState('failed')
    setPaymentError('The demonstration payment was declined. No payment was made or charged.')
  }

  function completePayment() {
    if (processingRef.current) return
    processingRef.current = true
    setIsProcessing(true)
    setPaymentError('')

    try {
      const booking = confirmDemoBooking(paymentMethod, { customerId: user.id })
      navigate(`/booking/confirmation/${encodeURIComponent(booking.bookingId)}`)
    } catch (error) {
      setPaymentError(error.message)
      setPaymentState('failed')
    } finally {
      processingRef.current = false
      setIsProcessing(false)
    }
  }

  return (
    <BookingShell activeStep={2}>
      <motion.section
        className="booking-step"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Link className="booking-back-link" to="/booking">
          <ArrowLeft size={15} /> Edit guest details
        </Link>
        <div className="booking-step-heading">
          <p className="booking-eyebrow">REVIEW YOUR SAMPLE RESERVATION</p>
          <h1>Review &amp; payment</h1>
          <p>Check the details below, then choose a payment simulation.</p>
        </div>

        <div className="booking-payment-layout">
          <div className="booking-payment-main">
            <section className="booking-review-card" aria-labelledby="guest-review-heading">
              <div className="booking-review-heading">
                <div>
                  <p className="booking-eyebrow">TRAVELLING GUEST</p>
                  <h2 id="guest-review-heading">{draft.guestDetails.fullName}</h2>
                </div>
                <Link to="/booking">Edit details</Link>
              </div>
              <dl className="booking-guest-review">
                <div><dt>Email</dt><dd>{draft.guestDetails.email}</dd></div>
                <div><dt>Mobile</dt><dd>{draft.guestDetails.mobile} · {draft.guestDetails.country}</dd></div>
                <div><dt>Party</dt><dd>{draft.guestDetails.adults} adults, {draft.guestDetails.children} children</dd></div>
                {draft.guestDetails.specialRequests && (
                  <div className="booking-review-request"><dt>Special requests</dt><dd>{draft.guestDetails.specialRequests}</dd></div>
                )}
              </dl>
            </section>

            <section className="booking-payment-card" aria-labelledby="payment-method-heading">
              <div className="booking-payment-heading">
                <span className="booking-form-icon"><ShieldCheck size={19} /></span>
                <div>
                  <p className="booking-eyebrow">SAFE DEMONSTRATION MODE</p>
                  <h2 id="payment-method-heading">Choose a payment method</h2>
                </div>
              </div>

              <div className="booking-payment-options" role="radiogroup" aria-labelledby="payment-method-heading">
                {paymentOptions.map(({ value, label, detail, Icon }) => (
                  <label className={`booking-payment-option${paymentMethod === value ? ' is-selected' : ''}`} key={value}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={value}
                      checked={paymentMethod === value}
                      onChange={choosePaymentMethod}
                    />
                    <span className="booking-payment-option-icon"><Icon size={18} /></span>
                    <span className="booking-payment-option-copy">
                      <strong>{label}</strong>
                      <small>{detail}</small>
                    </span>
                    <span className="booking-radio-indicator" aria-hidden="true" />
                  </label>
                ))}
              </div>

              <div className="booking-demo-profile" aria-live="polite">
                {paymentMethod === 'upi' && (
                  <label>
                    <span>Fictional demo UPI ID</span>
                    <input value="stay.demo@stayease" readOnly aria-label="Fictional demonstration UPI ID" />
                  </label>
                )}
                {paymentMethod === 'card' && (
                  <div className="booking-demo-profile-row">
                    <span>Demo card profile</span>
                    <strong>StayEase Demo ···· 4242</strong>
                    <small>No card number, expiry, or security code is collected.</small>
                  </div>
                )}
                {paymentMethod === 'netbanking' && (
                  <div className="booking-demo-profile-row">
                    <span>Sandbox bank profile</span>
                    <strong>StayEase Demo Bank</strong>
                    <small>No bank credentials or account details are requested.</small>
                  </div>
                )}
              </div>

              <p className="booking-demo-warning">
                <ShieldCheck size={16} /> This is a simulated payment only. No real money is charged and no payment details are sent or stored.
              </p>
              {paymentError && (
                <p className={`booking-payment-alert${paymentState === 'failed' ? ' is-failed' : ''}`} role="alert">
                  {paymentError}
                </p>
              )}
              {paymentState === 'failed' && (
                <p className="booking-retry-note"><Check size={15} /> You can safely retry; the failed attempt did not create a booking.</p>
              )}

              <div className="booking-payment-actions">
                <button className="booking-primary-button" type="button" onClick={completePayment} disabled={isProcessing}>
                  {isProcessing ? 'Completing demo…' : paymentState === 'failed' ? 'Retry simulated payment' : 'Simulate successful payment'}
                  <ArrowRight size={16} />
                </button>
                <button className="booking-secondary-button" type="button" onClick={simulateFailure} disabled={isProcessing}>
                  Simulate failed payment
                </button>
              </div>
              <p className="booking-payment-method-note">Selected method: {PAYMENT_METHOD_LABELS[paymentMethod]}</p>
            </section>
          </div>

          <BookingStaySummary booking={draft} showGuestDetails />
        </div>
      </motion.section>
    </BookingShell>
  )
}

export default BookingPaymentPage
