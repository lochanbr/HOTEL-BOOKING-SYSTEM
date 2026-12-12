import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import { resolveAuthRedirect } from '../auth/redirects.js'
import AuthPageShell from '../components/auth/AuthPageShell.jsx'
import PasswordField from '../components/auth/PasswordField.jsx'

function LoginPage() {
  const { user, notice, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const redirectTo = resolveAuthRedirect(location.state?.from, '/account/bookings')

  if (user) return <Navigate to={redirectTo} replace />

  async function submitLogin(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!password) nextErrors.password = 'Enter your password.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setIsSubmitting(true)
    setFormError('')
    try {
      await login(email, password, rememberMe)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPageShell
      storyTitle="Welcome back."
      storyCopy="Your StayEase demo account keeps your profile and sample reservations together in one place."
    >
      <div className="auth-form-heading">
        <h2>Log in</h2>
        <p>Sign in to your StayEase customer account.</p>
      </div>

      {notice && <p className="auth-form-status" role="status">{notice}</p>}
      <form className="auth-form" onSubmit={submitLogin} noValidate>
        <label className="auth-field" htmlFor="login-email">
          <span>Email address <b aria-hidden="true">*</b></span>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setErrors((current) => ({ ...current, email: '' }))
              setFormError('')
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
          />
          {errors.email && <small id="login-email-error" className="auth-field-error">{errors.email}</small>}
        </label>

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setErrors((current) => ({ ...current, password: '' }))
            setFormError('')
          }}
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="auth-form-meta">
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            Remember me
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        {formError && <p className="auth-form-alert" role="alert">{formError}</p>}
        <button className="auth-primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Log in'} <ArrowRight size={15} />
        </button>
      </form>

      <p className="auth-form-switch">
        New to StayEase?
        <Link to="/register" state={{ from: location.state?.from }}>Join StayEase</Link>
      </p>
    </AuthPageShell>
  )
}

export default LoginPage
