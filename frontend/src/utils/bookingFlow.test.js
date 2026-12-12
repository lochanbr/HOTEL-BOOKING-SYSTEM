import assert from 'node:assert/strict'
import test from 'node:test'
import { createHotelRoomOptions } from '../data/hotelRoomOptions.js'
import { hotels } from '../data/hotels.js'
import {
  BOOKING_DRAFT_KEY,
  calculateNights,
  calculatePriceBreakdown,
  confirmDemoBooking,
  createBookingDraft,
  createBookingReference,
  readConfirmedBookingsForCustomer,
  readConfirmedBooking,
  readUnlinkedBookingsCount,
  saveBookingDraft,
  validateGuestDetails,
  buildConfirmationPdf,
  localDateString,
} from './bookingFlow.js'

class MemoryStorage {
  values = new Map()

  getItem(key) {
    return this.values.get(key) ?? null
  }

  setItem(key, value) {
    this.values.set(key, value)
  }
}

function dateOffset(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return localDateString(date)
}

function makeDraft() {
  const hotel = hotels.find((item) => item.id === 'bengaluru-rain-tree-house')
  const room = createHotelRoomOptions(hotel)[0]
  return createBookingDraft({
    hotelId: hotel.id,
    roomId: room.id,
    checkIn: dateOffset(3),
    checkOut: dateOffset(5),
    guests: 2,
  })
}

const validGuest = {
  fullName: 'Aarav Sharma',
  email: 'aarav@example.com',
  mobile: '9876543210',
  country: 'India',
  adults: 2,
  children: 0,
  specialRequests: '',
}

test('validates ISO dates and calculates nights without timezone drift', () => {
  assert.equal(calculateNights('2028-02-28', '2028-03-01'), 2)
  assert.equal(calculateNights('2028-02-30', '2028-03-01'), 0)
  assert.equal(calculateNights('2028-03-02', '2028-03-01'), 0)
})

test('calculates the same illustrative 12 percent fee used in room selection', () => {
  assert.deepEqual(calculatePriceBreakdown(8400, 2), {
    subtotal: 16800,
    taxesAndFees: 2016,
    total: 18816,
  })
})

test('validates guest contact details and selected room capacity', () => {
  assert.equal(validateGuestDetails(validGuest, { maxGuests: 2 }).isValid, true)

  const overCapacity = validateGuestDetails({
    ...validGuest,
    children: 1,
  }, { maxGuests: 2 })
  assert.equal(overCapacity.isValid, false)
  assert.match(overCapacity.errors.guestCount, /maximum capacity of 2/)

  const invalidMobile = validateGuestDetails({
    ...validGuest,
    country: 'United Kingdom',
  }, { maxGuests: 2 })
  assert.equal(invalidMobile.isValid, false)
  assert.match(invalidMobile.errors.mobile, /United Kingdom/)
})

test('persists a confirmed demo booking once and can retrieve it after refresh', () => {
  const storage = new MemoryStorage()
  const draft = makeDraft()
  saveBookingDraft({ ...draft, guestDetails: validGuest }, storage)

  const firstConfirmation = confirmDemoBooking('upi', { storage, customerId: 'customer-a' })
  const repeatedConfirmation = confirmDemoBooking('card', { storage, customerId: 'customer-a' })

  assert.match(firstConfirmation.bookingId, /^SE-DEMO-\d{4}-[A-Z0-9-]+$/)
  assert.equal(repeatedConfirmation.bookingId, firstConfirmation.bookingId)
  assert.equal(JSON.parse(storage.getItem('stayease-demo-bookings-v1')).length, 1)
  assert.equal(storage.getItem(BOOKING_DRAFT_KEY) !== null, true)
  assert.equal(readConfirmedBooking(firstConfirmation.bookingId, storage).guestDetails.email, validGuest.email)
  assert.equal(readConfirmedBookingsForCustomer('customer-a', storage).length, 1)
  assert.equal(readConfirmedBookingsForCustomer('customer-b', storage).length, 0)
})

test('keeps legacy unlinked bookings separate from customer booking history', () => {
  const storage = new MemoryStorage()
  saveBookingDraft({ ...makeDraft(), guestDetails: validGuest }, storage)
  confirmDemoBooking('upi', { storage })

  saveBookingDraft({ ...makeDraft(), guestDetails: validGuest }, storage)
  confirmDemoBooking('card', { storage, customerId: 'customer-a' })

  assert.equal(JSON.parse(storage.getItem('stayease-demo-bookings-v1')).length, 2)
  assert.equal(readConfirmedBookingsForCustomer('customer-a', storage).length, 1)
  assert.equal(readUnlinkedBookingsCount(storage), 1)
})

test('creates distinct booking references and a downloadable PDF payload', () => {
  const references = Array.from({ length: 10 }, () => createBookingReference())
  assert.equal(new Set(references).size, references.length)

  const storage = new MemoryStorage()
  saveBookingDraft({ ...makeDraft(), guestDetails: validGuest }, storage)
  const booking = confirmDemoBooking('netbanking', { storage })
  const pdf = buildConfirmationPdf(booking)
  assert.match(pdf, /^%PDF-1\.4/)
  assert.match(pdf, new RegExp(booking.bookingId))
  assert.match(pdf, /Demonstration reservation only/)
  assert.match(pdf, /xref/)
})
