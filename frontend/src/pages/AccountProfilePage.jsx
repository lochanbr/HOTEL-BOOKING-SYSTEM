import { useState } from 'react'
import useAuth from '../auth/useAuth.js'
import AccountLayout from '../components/account/AccountLayout.jsx'
import { CUSTOMER_COUNTRIES, validateCustomerProfile } from '../auth/authStore.js'

function AccountProfilePage() {
  const { user, updateProfile } = useAuth()
  const [values, setValues] = useState({
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    country: user.country,
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
    setSuccess('')
  }

  function saveProfile(event) {
    event.preventDefault()
    const validation = validateCustomerProfile(values)
    setErrors(validation.errors)
    if (!validation.isValid) return

    try {
      const updatedUser = updateProfile(validation.profile)
      setValues({
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        mobile: updatedUser.mobile,
        country: updatedUser.country,
      })
      setSuccess('Your profile was saved in this browser.')
      setFormError('')
    } catch (error) {
      setFormError(error.message)
      setSuccess('')
    }
  }

  const createdDate = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(user.createdAt))

  return (
    <AccountLayout
      title="My profile"
      description="Keep your customer details up to date for your StayEase demo bookings."
    >
      <div className="account-card-heading">
        <h2>Personal information</h2>
        <p>Your updated email address is also used to log in to this demo account.</p>
      </div>

      <form className="account-profile-form" onSubmit={saveProfile} noValidate>
        <label className="account-field" htmlFor="profile-full-name">
          <span>Full name</span>
          <input
            id="profile-full-name"
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={updateField}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'profile-name-error' : undefined}
          />
          {errors.fullName && <small id="profile-name-error" className="account-field-error">{errors.fullName}</small>}
        </label>

        <label className="account-field" htmlFor="profile-email">
          <span>Email address</span>
          <input
            id="profile-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={updateField}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'profile-email-error' : undefined}
          />
          {errors.email && <small id="profile-email-error" className="account-field-error">{errors.email}</small>}
        </label>

        <label className="account-field" htmlFor="profile-country">
          <span>Country</span>
          <select
            id="profile-country"
            name="country"
            autoComplete="country-name"
            value={values.country}
            onChange={updateField}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'profile-country-error' : undefined}
          >
            {CUSTOMER_COUNTRIES.map((country) => <option value={country} key={country}>{country}</option>)}
          </select>
          {errors.country && <small id="profile-country-error" className="account-field-error">{errors.country}</small>}
        </label>

        <label className="account-field" htmlFor="profile-mobile">
          <span>Mobile number</span>
          <input
            id="profile-mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={values.mobile}
            onChange={updateField}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'profile-mobile-error' : undefined}
          />
          {errors.mobile && <small id="profile-mobile-error" className="account-field-error">{errors.mobile}</small>}
        </label>

        {formError && <p className="account-form-error" role="alert">{formError}</p>}
        {success && <p className="account-form-success" role="status">{success}</p>}
        <button className="account-primary-button" type="submit">Save profile</button>
      </form>

      <p className="account-created-date">
        Account created <strong>{createdDate}</strong>
      </p>
    </AccountLayout>
  )
}

export default AccountProfilePage
