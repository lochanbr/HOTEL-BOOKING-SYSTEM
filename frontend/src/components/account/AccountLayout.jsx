import { CalendarDays, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import useAuth from '../../auth/useAuth.js'
import SiteHeader from '../SiteHeader.jsx'
import './AccountPages.css'

function AccountLayout({ title, description, children }) {
  const { user, notice } = useAuth()

  return (
    <div className="customer-account-page">
      <SiteHeader />
      <main className="account-content">
        <div className="account-container">
          <header className="account-page-heading">
            <p className="account-eyebrow">YOUR STAYEASE ACCOUNT</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </header>

          {notice && <p className="account-notice" role="status">{notice}</p>}

          <div className="account-layout">
            <aside className="account-sidebar">
              <div className="account-sidebar-customer">
                <span className="account-sidebar-avatar"><UserRound size={18} /></span>
                <div>
                  <small>SIGNED IN AS</small>
                  <strong>{user.fullName}</strong>
                </div>
              </div>
              <nav aria-label="Customer account navigation">
                <NavLink to="/account/bookings"><CalendarDays size={16} /> My bookings</NavLink>
                <NavLink to="/account/profile"><UserRound size={16} /> My profile</NavLink>
              </nav>
              <p className="account-sidebar-note">Demonstration account only. Your profile and bookings are stored in this browser.</p>
            </aside>
            <section className="account-main-content">
              {children}
            </section>
          </div>
        </div>
      </main>
      <footer className="account-footer">
        <span>StayEase</span>
        <p>Frontend demonstration only · No live reservations or account services.</p>
      </footer>
    </div>
  )
}

export default AccountLayout
