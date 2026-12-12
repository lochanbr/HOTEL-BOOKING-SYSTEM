import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandMark } from '../SiteHeader.jsx'
import './Authentication.css'

function AuthPageShell({ storyTitle, storyCopy, children }) {
  return (
    <main className="auth-page">
      <header className="auth-topbar">
        <BrandMark />
        <Link to="/explore">Explore stays <ArrowUpRight size={14} /></Link>
      </header>

      <div className="auth-shell">
        <aside className="auth-story-panel">
          <div className="auth-story-content">
            <p className="auth-eyebrow">STAYEASE MEMBER EXPERIENCE</p>
            <h1>{storyTitle}</h1>
            <p>{storyCopy}</p>
            <div className="auth-story-rule"><span /> THOUGHTFUL STAYS, MADE PERSONAL</div>
          </div>
          <span className="auth-story-monogram" aria-hidden="true">S</span>
        </aside>
        <section className="auth-form-panel">
          <p className="auth-demo-label">DEMONSTRATION ACCOUNT · STORED IN THIS BROWSER</p>
          {children}
          <p className="auth-security-note">
            This frontend-only demo is not production-secure. No password is stored as plain text, but account data remains local to this browser.
          </p>
        </section>
      </div>

      <footer className="auth-footer">
        <span>StayEase</span>
        <p>Illustrative customer accounts only. No email, server, or external identity service is connected.</p>
      </footer>
    </main>
  )
}

export default AuthPageShell
