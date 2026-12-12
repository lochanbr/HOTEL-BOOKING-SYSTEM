import { createHotelRoomOptions } from '../data/hotelRoomOptions.js'
import { formatINR, hotels } from '../data/hotels.js'

export const BOOKING_DRAFT_KEY = 'stayease-demo-booking-draft-v1'
export const CONFIRMED_BOOKINGS_KEY = 'stayease-demo-bookings-v1'
export const DEMO_TAX_RATE = 0.12

export const PAYMENT_METHOD_LABELS = {
  upi: 'UPI (Demo)',
  card: 'Credit/Debit Card (Demo)',
  netbanking: 'Net Banking (Demo)',
}

const DAY_MS = 24 * 60 * 60 * 1000
const SUPPORTED_COUNTRIES = [
  'India',
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'United Arab Emirates',
]

export function parseIsoDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '')
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (year < 1000) return null

  const timestamp = Date.UTC(year, month - 1, day)
  const date = new Date(timestamp)
  if (
    date.getUTCFullYear() !== year
    || date.getUTCMonth() !== month - 1
    || date.getUTCDate() !== day
  ) return null

  return timestamp
}

export function localDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function calculateNights(checkIn, checkOut) {
  const start = parseIsoDate(checkIn)
  const end = parseIsoDate(checkOut)
  if (start === null || end === null || end <= start) return 0
  return (end - start) / DAY_MS
}

export function calculatePriceBreakdown(pricePerNight, nights) {
  if (!Number.isSafeInteger(pricePerNight) || pricePerNight < 1) {
    throw new Error('The sample room price is invalid.')
  }
  if (!Number.isSafeInteger(nights) || nights < 1) {
    throw new Error('Choose valid check-in and check-out dates.')
  }

  const subtotal = pricePerNight * nights
  if (!Number.isSafeInteger(subtotal)) throw new Error('The estimated total is too large.')
  const taxesAndFees = Math.round(subtotal * DEMO_TAX_RATE)
  return { subtotal, taxesAndFees, total: subtotal + taxesAndFees }
}

export function formatBookingDate(value) {
  const timestamp = parseIsoDate(value)
  return timestamp === null
    ? 'Not selected'
    : new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(timestamp)
}

function findHotelAndRoom({ hotelId, roomId }) {
  const hotel = hotels.find((item) => item.id === hotelId)
  if (!hotel) throw new Error('This sample hotel could not be found. Please choose another stay.')

  const room = createHotelRoomOptions(hotel).find((item) => item.id === roomId)
  if (!room) throw new Error('This sample room could not be found. Please choose a room again.')
  return { hotel, room }
}

function resolveBookingCore(
  { hotelId, roomId, checkIn, checkOut, guests },
  now = new Date(),
  allowPastCheckIn = false,
) {
  const { hotel, room } = findHotelAndRoom({ hotelId, roomId })
  const nights = calculateNights(checkIn, checkOut)
  if (parseIsoDate(checkIn) === null || parseIsoDate(checkOut) === null) {
    throw new Error('Enter valid check-in and check-out dates.')
  }
  if (!allowPastCheckIn && checkIn < localDateString(now)) {
    throw new Error('Check-in cannot be in the past.')
  }
  if (nights < 1) throw new Error('Check-out must be later than check-in.')

  const guestCount = Number(guests)
  const maxGuests = Math.min(hotel.maxGuests, room.maxOccupancy)
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > maxGuests) {
    throw new Error(`This room accepts 1 to ${maxGuests} guests.`)
  }

  const pricePerNight = room.priceINR
  const price = calculatePriceBreakdown(pricePerNight, nights)

  return {
    hotelId: hotel.id,
    hotelName: hotel.name,
    city: hotel.city,
    state: hotel.state,
    hotelImage: hotel.hotelImages.primary,
    hotelCategory: hotel.category,
    roomId: room.id,
    roomName: room.name,
    checkIn,
    checkOut,
    nights,
    guests: guestCount,
    maxGuests,
    pricePerNight,
    ...price,
  }
}

function createUniqueId(prefix) {
  const randomPart = globalThis.crypto?.randomUUID?.()
    ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
  return `${prefix}-${randomPart}`
}

export function createBookingDraft({ hotelId, roomId, checkIn, checkOut, guests }) {
  return {
    version: 1,
    draftId: createUniqueId('draft'),
    ...resolveBookingCore({ hotelId, roomId, checkIn, checkOut, guests }),
    guestDetails: null,
    confirmationId: null,
    createdAt: new Date().toISOString(),
  }
}

function validatePhoneNumber(value, country) {
  const digits = String(value ?? '').replace(/\D/g, '')
  if (country === 'India') return /^[6-9]\d{9}$/.test(digits)
  if (country === 'United States' || country === 'Canada') return /^\d{10}$/.test(digits)
  if (country === 'United Kingdom') return /^7\d{9}$/.test(digits.replace(/^0/, ''))
  if (country === 'Australia') return /^4\d{8}$/.test(digits.replace(/^0/, ''))
  if (country === 'United Arab Emirates') return /^5\d{8}$/.test(digits.replace(/^0/, ''))
  return false
}

export function validateGuestDetails(values, capacity) {
  const errors = {}
  const fullName = String(values.fullName ?? '').trim()
  const email = String(values.email ?? '').trim()
  const mobile = String(values.mobile ?? '').trim()
  const country = String(values.country ?? '')
  const specialRequests = String(values.specialRequests ?? '').trim()
  const adults = Number(values.adults)
  const children = Number(values.children)

  if (fullName.length < 2) errors.fullName = 'Enter the guest’s full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter a valid email address.'
  if (!SUPPORTED_COUNTRIES.includes(country)) errors.country = 'Choose a country.'
  if (!validatePhoneNumber(mobile, country)) {
    errors.mobile = `Enter a valid ${country || 'local'} mobile number.`
  }
  if (!Number.isInteger(adults) || adults < 1) errors.adults = 'At least one adult is required.'
  if (!Number.isInteger(children) || children < 0) errors.children = 'Enter a valid number of children.'
  if (specialRequests.length > 500) errors.specialRequests = 'Keep special requests under 500 characters.'

  const guestCount = adults + children
  const maxGuests = Number(capacity.maxGuests)
  if (
    Number.isInteger(adults)
    && adults >= 1
    && Number.isInteger(children)
    && children >= 0
    && guestCount > maxGuests
  ) {
    errors.guestCount = `This room has a maximum capacity of ${maxGuests} guests.`
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    guestCount,
    guestDetails: {
      fullName,
      email,
      mobile,
      country,
      adults,
      children,
      specialRequests,
    },
  }
}

function normalizeBookingDraft(candidate, { allowPastCheckIn = false } = {}) {
  if (!candidate || typeof candidate !== 'object' || typeof candidate.draftId !== 'string') {
    throw new Error('The saved sample booking is incomplete. Start a new booking to continue.')
  }

  const core = resolveBookingCore(candidate, new Date(), allowPastCheckIn)
  let guestDetails = null
  if (candidate.guestDetails) {
    const validation = validateGuestDetails(candidate.guestDetails, { maxGuests: core.maxGuests })
    if (!validation.isValid || validation.guestCount !== core.guests) {
      throw new Error('The saved guest information is invalid. Return to guest details and review it.')
    }
    guestDetails = validation.guestDetails
  }

  return {
    version: 1,
    draftId: candidate.draftId,
    ...core,
    guestDetails,
    confirmationId: typeof candidate.confirmationId === 'string' ? candidate.confirmationId : null,
    createdAt: typeof candidate.createdAt === 'string' ? candidate.createdAt : new Date().toISOString(),
  }
}

function requireStorage(storage) {
  if (
    !storage
    || typeof storage.getItem !== 'function'
    || typeof storage.setItem !== 'function'
  ) {
    throw new Error('Browser storage is unavailable, so this demo booking cannot be saved.')
  }
  return storage
}

function readStoredJson(storage, key, fallback) {
  let raw
  try {
    raw = requireStorage(storage).getItem(key)
  } catch {
    throw new Error('Browser storage could not be read. Check your browser settings and try again.')
  }
  if (raw === null) return fallback

  try {
    return JSON.parse(raw)
  } catch {
    throw new Error('Saved demo booking data is unreadable. Start a new booking or clear this browser’s demo data.')
  }
}

function writeStoredJson(storage, key, value) {
  try {
    requireStorage(storage).setItem(key, JSON.stringify(value))
  } catch {
    throw new Error('Browser storage could not save this demo booking. Check available storage and try again.')
  }
}

export function saveBookingDraft(draft, storage = globalThis.localStorage) {
  const normalized = normalizeBookingDraft(draft)
  writeStoredJson(storage, BOOKING_DRAFT_KEY, normalized)
  return normalized
}

export function readBookingDraft(storage = globalThis.localStorage) {
  const stored = readStoredJson(storage, BOOKING_DRAFT_KEY, null)
  return stored === null ? null : normalizeBookingDraft(stored)
}

function readConfirmedBookings(storage) {
  const bookings = readStoredJson(storage, CONFIRMED_BOOKINGS_KEY, [])
  if (!Array.isArray(bookings)) throw new Error('Saved demo confirmations are invalid.')
  return bookings
}

export function createBookingReference(existingReferences = []) {
  const used = new Set(existingReferences)
  let reference
  do {
    reference = `SE-DEMO-${new Date().getFullYear()}-${createUniqueId('booking').slice(-8).toUpperCase()}`
  } while (used.has(reference))
  return reference
}

export function confirmDemoBooking(
  paymentMethod,
  { storage = globalThis.localStorage, now = new Date(), customerId = null } = {},
) {
  if (!Object.hasOwn(PAYMENT_METHOD_LABELS, paymentMethod)) {
    throw new Error('Choose a supported demonstration payment method.')
  }

  const draft = readBookingDraft(storage)
  if (!draft) throw new Error('No sample booking is ready to confirm.')
  if (!draft.guestDetails) throw new Error('Complete guest details before the payment demonstration.')

  const bookings = readConfirmedBookings(storage)
  const existingBooking = bookings.find((booking) => booking.draftId === draft.draftId)
  if (existingBooking) return existingBooking

  const bookingId = createBookingReference(bookings.map((booking) => booking.bookingId))
  const booking = {
    ...draft,
    bookingId,
    status: 'Confirmed (Demo)',
    paymentMethod: PAYMENT_METHOD_LABELS[paymentMethod],
    bookedAt: now.toISOString(),
    ...(typeof customerId === 'string' && customerId ? { customerId } : {}),
  }

  writeStoredJson(storage, CONFIRMED_BOOKINGS_KEY, [booking, ...bookings])
  saveBookingDraft({ ...draft, confirmationId: bookingId }, storage)
  return booking
}

export function readConfirmedBookingsForCustomer(customerId, storage = globalThis.localStorage) {
  if (typeof customerId !== 'string' || !customerId) {
    throw new Error('Sign in before viewing customer booking history.')
  }
  return readConfirmedBookings(storage)
    .filter((booking) => booking.customerId === customerId)
    .sort((left, right) => new Date(right.bookedAt) - new Date(left.bookedAt))
}

export function readUnlinkedBookingsCount(storage = globalThis.localStorage) {
  return readConfirmedBookings(storage).filter((booking) => !booking.customerId).length
}

export function readConfirmedBooking(bookingId, storage = globalThis.localStorage) {
  const booking = readConfirmedBookings(storage).find((item) => item.bookingId === bookingId)
  if (!booking) return null

  const normalized = normalizeBookingDraft(booking, { allowPastCheckIn: true })
  if (!normalized.guestDetails || !booking.paymentMethod || !booking.bookedAt) {
    throw new Error('The saved demo confirmation is incomplete.')
  }
  return {
    ...booking,
    ...normalized,
    status: 'Confirmed (Demo)',
  }
}

function toPdfText(value) {
  return String(value ?? '')
    .replace(/₹/g, 'INR ')
    .normalize('NFKD')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
}

function wrapPdfLine(value, maxLength = 82) {
  const words = String(value).split(/\s+/)
  const lines = []
  let line = ''
  words.forEach((word) => {
    if (line && `${line} ${word}`.length > maxLength) {
      lines.push(line)
      line = word
    } else {
      line = line ? `${line} ${word}` : word
    }
  })
  if (line) lines.push(line)
  return lines
}

export function buildConfirmationPdf(booking) {
  const details = [
    `Booking reference: ${booking.bookingId}`,
    `Status: ${booking.status}`,
    `Hotel: ${booking.hotelName}`,
    `Destination: ${booking.city}, ${booking.state}`,
    `Room: ${booking.roomName}`,
    `Dates: ${formatBookingDate(booking.checkIn)} to ${formatBookingDate(booking.checkOut)} (${booking.nights} nights)`,
    `Guests: ${booking.guests} (${booking.guestDetails.adults} adults, ${booking.guestDetails.children} children)`,
    `Lead guest: ${booking.guestDetails.fullName}`,
    `Email: ${booking.guestDetails.email}`,
    `Mobile: ${booking.guestDetails.mobile} (${booking.guestDetails.country})`,
    `Payment method: ${booking.paymentMethod}`,
    `Room price: ${formatINR(booking.pricePerNight)} per night`,
    `Room subtotal: ${formatINR(booking.subtotal)}`,
    `Illustrative taxes and fees: ${formatINR(booking.taxesAndFees)}`,
    `Total estimated amount: ${formatINR(booking.total)}`,
    `Booking date: ${new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(booking.bookedAt))}`,
    'Demonstration reservation only. This is not a real hotel booking or payment.',
  ].flatMap((line) => wrapPdfLine(line))

  const stream = [
    'BT',
    '/F1 18 Tf',
    '50 748 Td',
    `(${toPdfText('StayEase Demo Booking Confirmation')}) Tj`,
    '/F1 10 Tf',
    ...details.map((line) => `0 -25 Td\n(${toPdfText(line)}) Tj`),
    'ET',
  ].join('\n')

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  objects.forEach((object, index) => {
    offsets.push(pdf.length)
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
  })
  const xrefOffset = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`
  })
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  return pdf
}

export function downloadConfirmationPdf(booking) {
  const pdf = buildConfirmationPdf(booking)
  const blob = new Blob([pdf], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${booking.bookingId.toLowerCase()}-confirmation.pdf`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
