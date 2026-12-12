import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  autoComplete,
  error,
  hint,
}) {
  const [isVisible, setIsVisible] = useState(false)
  const messageId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <label className="auth-field" htmlFor={id}>
      <span>{label} <b aria-hidden="true">*</b></span>
      <div className="auth-password-input">
        <input
          id={id}
          name={name}
          type={isVisible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={messageId}
        />
        <button
          type="button"
          className="auth-password-toggle"
          aria-label={isVisible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && <small id={`${id}-error`} className="auth-field-error">{error}</small>}
      {!error && hint && <small id={`${id}-hint`} className="auth-field-hint">{hint}</small>}
    </label>
  )
}

export default PasswordField
