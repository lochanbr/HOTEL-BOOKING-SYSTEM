import { Link } from 'react-router-dom'
import useAuth from '../../auth/useAuth.js'

const steps = ['Guest details', 'Review & payment', 'Confirmation']

function BookingShell({ activeStep, children }) {
  const { notice } = useAuth()

  return (
    <main className="booking-flow-page">
      <header className="booking-flow-header">
        <Link className="booking-brand" to="/" aria-label="StayEase home">
          <span className="booking-brand-mark" aria-hidden="true">S</span>
          <span>StayEase</span>
        </Link>
        <span className="booking-demo-tag">DEMO RESERVATION</span>
      </header>

      <div className="booking-flow-content">
        <nav className="booking-progress" aria-label="Booking progress">
          {steps.map((step, index) => {
            const stepNumber = index + 1
            const isComplete = stepNumber < activeStep
            const isCurrent = stepNumber === activeStep
            return (
              <div
                className={`booking-progress-step${isComplete ? ' is-complete' : ''}${isCurrent ? ' is-current' : ''}`}
                key={step}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span>{isComplete ? '✓' : stepNumber}</span>
                <strong>{step}</strong>
              </div>
            )
          })}
        </nav>
        {notice && <p className="booking-auth-notice" role="status">{notice}</p>}
        {children}
      </div>

      <footer className="booking-flow-footer">
        <span>StayEase</span>
        <p>Illustrative student project only. This flow does not create a real reservation or charge.</p>
      </footer>
    </main>
  )
}

export function BookingNotice({ title, message, linkTo = '/explore', linkLabel = 'Explore sample stays' }) {
  return (
    <section className="booking-notice" role="status">
      <span className="booking-notice-mark" aria-hidden="true">!</span>
      <p className="booking-eyebrow">STAYEASE DEMO BOOKING</p>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link className="booking-primary-link" to={linkTo}>{linkLabel}</Link>
    </section>
  )
}

export default BookingShell
