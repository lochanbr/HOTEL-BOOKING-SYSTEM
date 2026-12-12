import { useState } from 'react'
import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../auth/useAuth.js'
import './CustomerAccountNav.css'

function CustomerAccountNav({ variant = 'site', mobile = false, onNavigate }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [logoutError, setLogoutError] = useState('')
  const destination = `${location.pathname}${location.search}${location.hash}`
  const closeMenu = () => onNavigate?.()

  function signOut() {
    try {
      logout()
      closeMenu()
      navigate('/')
    } catch (error) {
      setLogoutError(error.message)
    }
  }

  if (mobile) {
    return (
      <div className={`customer-mobile-actions customer-mobile-actions--${variant}`}>
        {user ? (
          <>
            <p className="customer-mobile-greeting">Signed in as <strong>{user.fullName}</strong></p>
            <Link to="/account/bookings" onClick={closeMenu}>My bookings</Link>
            <Link to="/account/profile" onClick={closeMenu}>My profile</Link>
            <button type="button" onClick={signOut}><LogOut size={14} /> Log out</button>
            {logoutError && <small className="customer-account-error" role="alert">{logoutError}</small>}
          </>
        ) : (
          <>
            <Link
              to="/login"
              state={{ from: destination }}
              onClick={closeMenu}
            >
              Log in
            </Link>
            <Link
              className="customer-mobile-join"
              to="/register"
              state={{ from: destination }}
              onClick={closeMenu}
            >
              Join StayEase
            </Link>
          </>
        )}
      </div>
    )
  }

  if (!user) {
    return (
      <>
        <Link
          className={`customer-login-link customer-login-link--${variant}`}
          to="/login"
          state={{ from: destination }}
        >
          Log in
        </Link>
        <Link
          className={`customer-register-link customer-register-link--${variant}`}
          to="/register"
          state={{ from: destination }}
        >
          Join StayEase
        </Link>
      </>
    )
  }

  return (
    <details className={`customer-account-menu customer-account-menu--${variant}`}>
      <summary aria-label={`Open account menu for ${user.fullName}`}>
        <span className="customer-account-avatar" aria-hidden="true">
          <UserRound size={15} />
        </span>
        <span className="customer-account-name">{user.fullName.split(/\s+/)[0]}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </summary>
      <div className="customer-account-dropdown">
        <p>Signed in as <strong>{user.fullName}</strong></p>
        <Link to="/account/bookings">My bookings</Link>
        <Link to="/account/profile">My profile</Link>
        <button type="button" onClick={signOut}><LogOut size={14} /> Log out</button>
        {logoutError && <small className="customer-account-error" role="alert">{logoutError}</small>}
      </div>
    </details>
  )
}

export default CustomerAccountNav
