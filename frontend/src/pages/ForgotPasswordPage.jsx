import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthPageShell from '../components/auth/AuthPageShell.jsx'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  function submitRecoveryRequest(event) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Enter a valid email address.')
      setNotice('')
      return
    }

    setError('')
    setNotice('Password recovery is not available in this demo. No email was sent and your password was not changed.')
  }

  return (
    <AuthPageShell
      storyTitle="A fresh start, when you need it."
      storyCopy="This interface is a preview of the future StayEase account experience. Password recovery requires backend email delivery."
    >
      <div className="auth-form-heading">
        <h2>Forgot password?</h2>
        <p>Enter the email address on your demo account.</p>
      </div>

      <form className="auth-form" onSubmit={submitRecoveryRequest} noValidate>
        <label className="auth-field" htmlFor="recovery-email">
          <span>Email address <b aria-hidden="true">*</b></span>
          <input
            id="recovery-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
              setNotice('')
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'recovery-email-error' : undefined}
          />
          {error && <small id="recovery-email-error" className="auth-field-error">{error}</small>}
        </label>

        {notice && <p className="auth-form-status" role="status">{notice}</p>}
        <button className="auth-primary-button" type="submit">
          Check recovery options <ArrowRight size={15} />
        </button>
      </form>

      <p className="auth-form-switch">
        <Link to="/login"><ArrowLeft size={13} /> Back to log in</Link>
      </p>
    </AuthPageShell>
  )
}

export default ForgotPasswordPage
