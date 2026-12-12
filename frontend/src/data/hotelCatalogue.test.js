import assert from 'node:assert/strict'
import test from 'node:test'
import {
  citiesByState,
  hotelCountsByDestination,
  hotels,
  states,
} from './hotels.js'
import { HOTEL_ROOM_PHOTO_IDS, HOTEL_ROOM_PHOTO_LABELS } from './hotelRoomPhotoCatalog.js'
import { createHotelRoomOptions } from './hotelRoomOptions.js'

const expectedStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]
const expectedCategories = [
  'Luxury', 'Boutique', 'Business', 'Budget', 'Family', 'Beach Resort', 'Heritage', 'Hill Resort',
]

test('supports the 28 Indian states and at least 20 listings in every destination', () => {
  assert.deepEqual(states, expectedStates)
  assert.ok(Object.keys(hotelCountsByDestination).length >= 178)
  assert.ok(hotels.length >= 3560)
  assert.ok(Object.values(hotelCountsByDestination).every((count) => count >= 20))
  assert.ok(expectedStates.every((state) => citiesByState[state]?.length >= 2))
})

test('has unique hotel IDs and names within each city', () => {
  const ids = new Set(hotels.map((hotel) => hotel.id))
  const names = new Set(hotels.map((hotel) => `${hotel.state}|${hotel.city}|${hotel.name.toLocaleLowerCase()}`))

  assert.equal(ids.size, hotels.length)
  assert.equal(names.size, hotels.length)
})

test('gives every sample listing a unique primary image and complete room data', () => {
  const primaryImages = hotels.map((hotel) => hotel.hotelImages?.primary)
  const categories = new Set(hotels.map((hotel) => hotel.category))
  const propertyImages = new Set()
  const propertyImageReferences = []
  const roomImages = new Set()

  for (const hotel of hotels) {
    assert.equal(hotel.isSampleListing, true)
    assert.ok(hotel.name && hotel.address && hotel.description)
    assert.ok(hotel.state && hotel.city)
    assert.ok(hotel.reviewCount > 0 && hotel.stars >= 1 && hotel.stars <= 5)
    assert.ok(hotel.priceINR > 0 && hotel.maxGuests > 0)
    assert.ok(hotel.amenities.length > 0 && hotel.roomCategories.length > 0)
    assert.ok(hotel.hotelImages.primary.startsWith('https://'))

    const galleryImages = [
      hotel.hotelImages.primary,
      ...Object.values(hotel.hotelImages).flatMap((value) => Array.isArray(value) ? value : []),
    ]
    assert.ok(galleryImages.length >= 2)
    assert.equal(new Set(galleryImages).size, galleryImages.length)
    for (const [role, imageValue] of Object.entries(hotel.hotelImages)) {
      const roleImages = Array.isArray(imageValue) ? imageValue : [imageValue]
      const roleSources = hotel.hotelImageSources?.[role]
      for (const [index, image] of roleImages.entries()) {
        if (!new URL(image).hostname.endsWith('wikimedia.org')) continue
        const source = Array.isArray(roleSources) ? roleSources[index] : roleSources
        assert.ok(source?.sourceUrl && source.author && source.license)
      }
    }
    for (const image of galleryImages) {
      propertyImageReferences.push(image)
      propertyImages.add(image)
    }
    for (const images of Object.values(hotel.roomImages)) {
      assert.ok(images.length > 0)
      for (const image of images) roomImages.add(image)
    }
  }

  assert.equal(new Set(primaryImages).size, hotels.length)
  assert.equal(propertyImages.size, propertyImageReferences.length)
  assert.deepEqual([...categories].sort(), [...expectedCategories].sort())
  assert.equal([...roomImages].filter((image) => propertyImages.has(image)).length, 0)
})

test('keeps curated bedroom image references separate from property photography', () => {
  const roomImageIds = Object.values(HOTEL_ROOM_PHOTO_IDS).flat()
  assert.equal(new Set(roomImageIds).size, roomImageIds.length)
  assert.deepEqual(Object.keys(HOTEL_ROOM_PHOTO_IDS).sort(), Object.keys(HOTEL_ROOM_PHOTO_LABELS).sort())
  assert.ok(Object.values(HOTEL_ROOM_PHOTO_LABELS).every((label) => /bedroom|suite/i.test(label)))
})

test('room cards use bedroom references and identify representative imagery', () => {
  const sampleByCategory = new Map()
  for (const hotel of hotels) sampleByCategory.set(hotel.category, hotel)

  for (const hotel of sampleByCategory.values()) {
    const hotelImages = new Set(Object.values(hotel.hotelImages).flatMap((images) => (
      Array.isArray(images) ? images : [images]
    )))
    const roomImages = new Set(Object.values(hotel.roomImages).flat())
    const roomOptions = createHotelRoomOptions(hotel)
    assert.ok(roomOptions.length > 0)
    for (const room of roomOptions) {
      assert.ok(roomImages.has(room.image))
      assert.ok(!hotelImages.has(room.image))
      assert.match(room.imageAlt, /representative sample/i)
      assert.match(room.imageAlt, /not an actual room/i)
    }
  }
})
