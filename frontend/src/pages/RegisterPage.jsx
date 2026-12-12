import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import { resolveAuthRedirect } from '../auth/redirects.js'
import AuthPageShell from '../components/auth/AuthPageShell.jsx'
import PasswordField from '../components/auth/PasswordField.jsx'
import { getPasswordStrength, validateCustomerProfile } from '../auth/authStore.js'

const initialValues = {
  fullName: '',
  email: '',
  mobile: '',
  country: 'India',
  password: '',
  confirmPassword: '',
}

function RegisterPage() {
  const { user, notice, register } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const passwordStrength = getPasswordStrength(values.password)
  const redirectTo = resolveAuthRedirect(location.state?.from, '/account/profile')

  if (user) return <Navigate to={redirectTo} replace />

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  async function submitRegistration(event) {
    event.preventDefault()
    const validation = validateCustomerProfile(values)
    const nextErrors = { ...validation.errors }
    if (values.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (!values.confirmPassword) nextErrors.confirmPassword = 'Confirm your password.'
    else if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setIsSubmitting(true)
    try {
      await register(validation.profile, values.password)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPageShell
      storyTitle="Make room for more."
      storyCopy="Create a StayEase demo account to keep your sample stays and customer details together."
    >
      <div className="auth-form-heading">
        <h2>Create your account</h2>
        <p>Join the StayEase customer experience.</p>
      </div>

      {notice && <p className="auth-form-status" role="status">{notice}</p>}
      <form className="auth-form" onSubmit={submitRegistration} noValidate>
        <div className="auth-form-grid">
          <label className="auth-field" htmlFor="register-full-name">
            <span>Full name <b aria-hidden="true">*</b></span>
            <input
              id="register-full-name"
              name="fullName"
              autoComplete="name"
              value={values.fullName}
              onChange={updateField}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'register-full-name-error' : undefined}
            />
            {errors.fullName && <small id="register-full-name-error" className="auth-field-error">{errors.fullName}</small>}
          </label>

          <label className="auth-field" htmlFor="register-email">
            <span>Email address <b aria-hidden="true">*</b></span>
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={updateField}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'register-email-error' : undefined}
            />
            {errors.email && <small id="register-email-error" className="auth-field-error">{errors.email}</small>}
          </label>

          <label className="auth-field" htmlFor="register-country">
            <span>Country <b aria-hidden="true">*</b></span>
            <select
              id="register-country"
              name="country"
              autoComplete="country-name"
              value={values.country}
              onChange={updateField}
              aria-invalid={Boolean(errors.country)}
              aria-describedby={errors.country ? 'register-country-error' : undefined}
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="United Arab Emirates">United Arab Emirates</option>
            </select>
            {errors.country && <small id="register-country-error" className="auth-field-error">{errors.country}</small>}
          </label>

          <label className="auth-field" htmlFor="register-mobile">
            <span>Mobile number <b aria-hidden="true">*</b></span>
            <input
              id="register-mobile"
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="Local number"
              value={values.mobile}
              onChange={updateField}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? 'register-mobile-error' : 'register-mobile-hint'}
            />
            {errors.mobile
              ? <small id="register-mobile-error" className="auth-field-error">{errors.mobile}</small>
              : <small id="register-mobile-hint" className="auth-field-hint">Use the selected country’s local number format.</small>}
          </label>
        </div>

        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          value={values.password}
          onChange={updateField}
          autoComplete="new-password"
          error={errors.password}
          hint="At least 8 characters. Passwords are never stored as plain text."
        />
        <div className="auth-strength" aria-live="polite">
          <span>Password strength: <strong>{passwordStrength.label}</strong></span>
          <div className="auth-strength-meter" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span
                className={index < passwordStrength.score ? 'is-active' : ''}
                data-strength={passwordStrength.score}
                key={index}
              />
            ))}
          </div>
        </div>

        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          value={values.confirmPassword}
          onChange={updateField}
          autoComplete="new-password"
          error={errors.confirmPassword}
        />

        {formError && <p className="auth-form-alert" role="alert">{formError}</p>}
        <button className="auth-primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create demo account'} <ArrowRight size={15} />
        </button>
      </form>

      <p className="auth-form-switch">
        Already have an account?
        <Link to="/login" state={{ from: location.state?.from }}>Log in</Link>
      </p>
    </AuthPageShell>
  )
}

export default RegisterPage
