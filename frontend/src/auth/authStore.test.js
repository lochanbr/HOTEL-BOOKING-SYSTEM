import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DEMO_SESSION_KEY,
  DEMO_USERS_KEY,
  getPasswordStrength,
  loadDemoSession,
  loginDemoUser,
  registerDemoUser,
  updateDemoProfile,
  validateCustomerProfile,
} from './authStore.js'

class MemoryStorage {
  values = new Map()

  getItem(key) {
    return this.values.get(key) ?? null
  }

  setItem(key, value) {
    this.values.set(key, value)
  }

  removeItem(key) {
    this.values.delete(key)
  }
}

const now = new Date('2026-12-12T12:00:00.000Z')
const profile = {
  fullName: 'Mira Patel',
  email: 'Mira@example.com',
  mobile: '9876543210',
  country: 'India',
}
const password = 'StayEaseDemo2026!'

test('registers a demo user without storing the plaintext password', async () => {
  const storage = new MemoryStorage()
  const user = await registerDemoUser(profile, password, storage, now)
  const storedUsers = storage.getItem(DEMO_USERS_KEY)
  const storedSession = storage.getItem(DEMO_SESSION_KEY)

  assert.equal(user.email, 'mira@example.com')
  assert.equal(storedUsers.includes(password), false)
  assert.equal(storedSession.includes(password), false)
  assert.ok(JSON.parse(storedUsers)[0].passwordSalt)
  assert.ok(JSON.parse(storedUsers)[0].passwordVerifier)
  assert.equal(loadDemoSession(storage, now.getTime()).user.id, user.id)
})

test('logs in case-insensitively and rejects incorrect credentials', async () => {
  const storage = new MemoryStorage()
  await registerDemoUser(profile, password, storage, now)

  await assert.rejects(
    loginDemoUser(profile.email, 'wrong-password', false, storage, now.getTime()),
    /Email or password is incorrect/,
  )

  const user = await loginDemoUser('MIRA@EXAMPLE.COM', password, true, storage, now.getTime())
  assert.equal(user.email, 'mira@example.com')
  assert.equal(loadDemoSession(storage, now.getTime() + 29 * 24 * 60 * 60 * 1000).user.id, user.id)
})

test('expires a non-remembered session and clears it', async () => {
  const storage = new MemoryStorage()
  await registerDemoUser(profile, password, storage, now)
  const user = await loginDemoUser(profile.email, password, false, storage, now.getTime())
  const expiresAt = now.getTime() + 12 * 60 * 60 * 1000

  assert.equal(loadDemoSession(storage, expiresAt - 1).user.id, user.id)
  const expired = loadDemoSession(storage, expiresAt)
  assert.equal(expired.user, null)
  assert.match(expired.notice, /session expired/)
  assert.equal(storage.getItem(DEMO_SESSION_KEY), null)
})

test('validates and updates profile data without changing stored password verifiers', async () => {
  const storage = new MemoryStorage()
  const user = await registerDemoUser(profile, password, storage, now)
  const originalVerifier = JSON.parse(storage.getItem(DEMO_USERS_KEY))[0].passwordVerifier

  assert.equal(validateCustomerProfile({ ...profile, email: 'invalid' }).isValid, false)
  const updated = updateDemoProfile(user.id, {
    ...profile,
    fullName: 'Mira P. Patel',
    mobile: '9876543211',
  }, storage)

  assert.equal(updated.fullName, 'Mira P. Patel')
  assert.equal(JSON.parse(storage.getItem(DEMO_USERS_KEY))[0].passwordVerifier, originalVerifier)
})

test('reports password strength levels', () => {
  assert.equal(getPasswordStrength('abc').label, 'Weak')
  assert.equal(getPasswordStrength('StayEase8').label, 'Fair')
  assert.equal(getPasswordStrength(password).label, 'Strong')
})
