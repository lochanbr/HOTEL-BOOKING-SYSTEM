export const DEMO_USERS_KEY = 'stayease-demo-users-v1'
export const DEMO_SESSION_KEY = 'stayease-demo-session-v1'

export const CUSTOMER_COUNTRIES = [
  'India',
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'United Arab Emirates',
]

const PBKDF2_ITERATIONS = 120000
export const DEMO_SESSION_LENGTH_MS = 12 * 60 * 60 * 1000
export const REMEMBERED_DEMO_SESSION_LENGTH_MS = 30 * 24 * 60 * 60 * 1000

function getStorage(storage) {
  if (
    !storage
    || typeof storage.getItem !== 'function'
    || typeof storage.setItem !== 'function'
    || typeof storage.removeItem !== 'function'
  ) {
    throw new Error('Browser storage is unavailable. Demo accounts require local browser storage.')
  }
  return storage
}

function readJson(storage, key, fallback) {
  let serialized
  try {
    serialized = getStorage(storage).getItem(key)
  } catch {
    throw new Error('Demo account data could not be read from this browser.')
  }
  if (serialized === null) return fallback

  try {
    return JSON.parse(serialized)
  } catch {
    throw new Error('Saved demo account data is unreadable. Clear the StayEase demo account data and try again.')
  }
}

function writeJson(storage, key, value) {
  try {
    getStorage(storage).setItem(key, JSON.stringify(value))
  } catch {
    throw new Error('Demo account data could not be saved in this browser.')
  }
}

function removeValue(storage, key) {
  try {
    getStorage(storage).removeItem(key)
  } catch {
    throw new Error('Demo session data could not be cleared from this browser.')
  }
}

function readUsers(storage) {
  const users = readJson(storage, DEMO_USERS_KEY, [])
  if (!Array.isArray(users)) throw new Error('Saved demo accounts are invalid.')
  return users
}

function publicUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    country: user.country,
    createdAt: user.createdAt,
  }
}

function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase()
}

function validMobileNumber(value, country) {
  const digits = String(value ?? '').replace(/\D/g, '')
  if (country === 'India') return /^[6-9]\d{9}$/.test(digits)
  if (country === 'United States' || country === 'Canada') return /^\d{10}$/.test(digits)
  if (country === 'United Kingdom') return /^7\d{9}$/.test(digits.replace(/^0/, ''))
  if (country === 'Australia') return /^4\d{8}$/.test(digits.replace(/^0/, ''))
  if (country === 'United Arab Emirates') return /^5\d{8}$/.test(digits.replace(/^0/, ''))
  return false
}

export function validateCustomerProfile(values) {
  const fullName = String(values.fullName ?? '').trim()
  const email = normalizeEmail(values.email)
  const mobile = String(values.mobile ?? '').trim()
  const country = String(values.country ?? '')
  const errors = {}

  if (fullName.length < 2) errors.fullName = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter a valid email address.'
  if (!CUSTOMER_COUNTRIES.includes(country)) errors.country = 'Choose a country.'
  if (!validMobileNumber(mobile, country)) errors.mobile = `Enter a valid ${country || 'local'} mobile number.`

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    profile: { fullName, email, mobile, country },
  }
}

export function getPasswordStrength(password) {
  const value = String(password ?? '')
  const checks = [
    value.length >= 8,
    value.length >= 12,
    /[a-z]/.test(value),
    /[A-Z]/.test(value),
    /\d/.test(value),
    /[^a-zA-Z0-9]/.test(value),
  ]
  const score = checks.filter(Boolean).length
  if (score <= 2) return { score: 1, label: 'Weak' }
  if (score <= 4) return { score: 2, label: 'Fair' }
  if (score === 5) return { score: 3, label: 'Good' }
  return { score: 4, label: 'Strong' }
}

function getWebCrypto() {
  if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) {
    throw new Error('This browser does not support the secure APIs required for demo password handling. Use localhost or HTTPS.')
  }
  return globalThis.crypto
}

function encodeBase64(bytes) {
  let binary = ''
  bytes.forEach((byte) => { binary += String.fromCharCode(byte) })
  return globalThis.btoa(binary)
}

function decodeBase64(value) {
  const binary = globalThis.atob(value)
  return Uint8Array.from(binary, (character) => character.charCodeAt(0))
}

function decodeCredential(value) {
  try {
    return decodeBase64(value)
  } catch (error) {
    throw new Error('Saved demo credentials are invalid. Please register this account again.', { cause: error })
  }
}

async function derivePasswordVerifier(password, salt) {
  const cryptoApi = getWebCrypto()
  const material = await cryptoApi.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bits = await cryptoApi.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations: PBKDF2_ITERATIONS,
    hash: 'SHA-256',
  }, material, 256)
  return new Uint8Array(bits)
}

function equalBytes(left, right) {
  if (left.length !== right.length) return false
  let difference = 0
  for (let index = 0; index < left.length; index += 1) {
    difference |= left[index] ^ right[index]
  }
  return difference === 0
}

function createId(prefix) {
  return `${prefix}-${getWebCrypto().randomUUID()}`
}

function createSession(storage, userId, rememberMe, now) {
  const duration = rememberMe ? REMEMBERED_DEMO_SESSION_LENGTH_MS : DEMO_SESSION_LENGTH_MS
  const expiresAt = now + duration
  writeJson(storage, DEMO_SESSION_KEY, {
    userId,
    expiresAt,
  })
  return expiresAt
}

export function loadDemoSession(storage = globalThis.localStorage, now = Date.now()) {
  const session = readJson(storage, DEMO_SESSION_KEY, null)
  if (session === null) return { user: null, notice: '', expiresAt: null }

  if (
    typeof session.userId !== 'string'
    || !Number.isFinite(session.expiresAt)
    || session.expiresAt <= now
  ) {
    removeValue(storage, DEMO_SESSION_KEY)
    return { user: null, notice: 'Your demo session expired. Please sign in again.', expiresAt: null }
  }

  const user = readUsers(storage).find((candidate) => candidate.id === session.userId)
  if (!user) {
    removeValue(storage, DEMO_SESSION_KEY)
    return { user: null, notice: 'The saved demo account could not be found. Please sign in again.', expiresAt: null }
  }

  return { user: publicUser(user), notice: '', expiresAt: session.expiresAt }
}

export async function registerDemoUser(values, password, storage = globalThis.localStorage, now = new Date()) {
  const validation = validateCustomerProfile(values)
  if (!validation.isValid) throw new Error('Review your name, email, country, and mobile number.')
  if (typeof password !== 'string' || password.length < 8) {
    throw new Error('Use a password with at least 8 characters.')
  }

  const users = readUsers(storage)
  if (users.some((user) => normalizeEmail(user.email) === validation.profile.email)) {
    throw new Error('An account already exists for this email. Please log in instead.')
  }

  const cryptoApi = getWebCrypto()
  const salt = cryptoApi.getRandomValues(new Uint8Array(16))
  const verifier = await derivePasswordVerifier(password, salt)
  const user = {
    id: createId('customer'),
    ...validation.profile,
    passwordSalt: encodeBase64(salt),
    passwordVerifier: encodeBase64(verifier),
    createdAt: now.toISOString(),
  }

  writeJson(storage, DEMO_USERS_KEY, [...users, user])
  createSession(storage, user.id, true, now.getTime())
  return publicUser(user)
}

export async function loginDemoUser(email, password, rememberMe, storage = globalThis.localStorage, now = Date.now()) {
  const normalizedEmail = normalizeEmail(email)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizedEmail) || !password) {
    throw new Error('Enter a valid email address and password.')
  }

  const user = readUsers(storage).find((candidate) => normalizeEmail(candidate.email) === normalizedEmail)
  if (!user) throw new Error('Email or password is incorrect.')

  const salt = decodeCredential(user.passwordSalt)
  const expectedVerifier = decodeCredential(user.passwordVerifier)
  const verifier = await derivePasswordVerifier(password, salt)
  if (!equalBytes(verifier, expectedVerifier)) throw new Error('Email or password is incorrect.')

  createSession(storage, user.id, Boolean(rememberMe), now)
  return publicUser(user)
}

export function logoutDemoUser(storage = globalThis.localStorage) {
  removeValue(storage, DEMO_SESSION_KEY)
}

export function updateDemoProfile(userId, values, storage = globalThis.localStorage) {
  const validation = validateCustomerProfile(values)
  if (!validation.isValid) throw new Error('Review your name, email, country, and mobile number.')

  const users = readUsers(storage)
  const currentUser = users.find((user) => user.id === userId)
  if (!currentUser) throw new Error('Your demo account could not be found.')
  if (users.some((user) => user.id !== userId && normalizeEmail(user.email) === validation.profile.email)) {
    throw new Error('Another demo account already uses this email address.')
  }

  const updatedUser = { ...currentUser, ...validation.profile }
  writeJson(storage, DEMO_USERS_KEY, users.map((user) => (
    user.id === userId ? updatedUser : user
  )))
  return publicUser(updatedUser)
}
