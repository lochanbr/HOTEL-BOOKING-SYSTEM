import { citiesByState, hotelCountsByDestination, hotels, states } from '../src/data/hotels.js'
import { HOTEL_ROOM_PHOTO_LABELS } from '../src/data/hotelRoomPhotoCatalog.js'

const expectedStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]
const expectedCategories = [
  'Luxury',
  'Boutique',
  'Business',
  'Budget',
  'Family',
  'Beach Resort',
  'Heritage',
  'Hill Resort',
]

const failures = []
const ids = new Set()
const namesByDestination = new Set()
const primaryImages = new Set()
const primaryAssets = new Set()
const roomImages = new Set()
const propertyImages = new Set()
let propertyImageReferences = 0
const categoryCounts = Object.fromEntries(expectedCategories.map((category) => [category, 0]))

function isValidImageUrl(value) {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') return false
    if (url.hostname === 'images.unsplash.com') return /^\/photo-[a-zA-Z0-9-]+$/.test(url.pathname)
    if (url.hostname === 'thumb.wikimedia.org' || url.hostname === 'upload.wikimedia.org') {
      return /^\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/.+\.(?:jpe?g|png|webp)$/i.test(url.pathname)
    }
    return false
  } catch {
    return false
  }
}

for (const hotel of hotels) {
  const destination = `${hotel.state}|${hotel.city}`
  const normalizedName = `${destination}|${hotel.name.trim().toLocaleLowerCase()}`

  if (ids.has(hotel.id)) failures.push(`Duplicate hotel ID: ${hotel.id}`)
  ids.add(hotel.id)
  if (namesByDestination.has(normalizedName)) failures.push(`Duplicate name in ${destination}: ${hotel.name}`)
  namesByDestination.add(normalizedName)

  if (!hotel.state || !hotel.city || !hotel.address || !hotel.description) {
    failures.push(`${hotel.id}: missing destination or property description`)
  }
  if (!citiesByState[hotel.state]?.includes(hotel.city)) {
    failures.push(`${hotel.id}: city and state association is inconsistent`)
  }
  if (!Number.isFinite(hotel.priceINR) || hotel.priceINR <= 0) failures.push(`${hotel.id}: invalid starting price`)
  if (!Number.isInteger(hotel.maxGuests) || hotel.maxGuests < 1) failures.push(`${hotel.id}: invalid guest capacity`)
  if (!Array.isArray(hotel.amenities) || hotel.amenities.length === 0) failures.push(`${hotel.id}: missing amenities`)
  if (!Array.isArray(hotel.roomCategories) || hotel.roomCategories.length === 0) failures.push(`${hotel.id}: missing room categories`)
  if (!hotel.isSampleListing) failures.push(`${hotel.id}: missing sample-listing label`)
  if (!expectedCategories.includes(hotel.category)) {
    failures.push(`${hotel.id}: unsupported category ${hotel.category}`)
  } else {
    categoryCounts[hotel.category] += 1
  }

  const primary = hotel.hotelImages?.primary
  if (!primary) failures.push(`${hotel.id}: missing primary image`)
  else if (!isValidImageUrl(primary)) failures.push(`${hotel.id}: primary image URL is invalid`)
  else {
    propertyImageReferences += 1
    propertyImages.add(primary)
    if (primaryImages.has(primary)) failures.push(`${hotel.id}: duplicate primary image URL`)
    primaryImages.add(primary)
    const primaryAsset = hotel.primaryPhotoSource?.id ?? new URL(primary).pathname
    if (primaryAssets.has(primaryAsset)) failures.push(`${hotel.id}: duplicate primary image asset`)
    primaryAssets.add(primaryAsset)
  }

  for (const [role, images] of Object.entries(hotel.hotelImages ?? {})) {
    if (role === 'primary') continue
    if (!Array.isArray(images)) {
      failures.push(`${hotel.id}: property image role ${role} must be an array`)
      continue
    }
    for (const image of images) {
      if (!isValidImageUrl(image)) {
        failures.push(`${hotel.id}: invalid property image URL`)
        continue
      }
      propertyImageReferences += 1
      propertyImages.add(image)
    }
  }
  const propertyPhotoCount = [
    hotel.hotelImages?.primary,
    ...Object.entries(hotel.hotelImages ?? {})
      .filter(([role]) => role !== 'primary')
      .flatMap(([, images]) => Array.isArray(images) ? images : []),
  ].filter(Boolean).length
  if (propertyPhotoCount < 2) failures.push(`${hotel.id}: expected a unique secondary property photograph`)

  const roomCollections = hotel.roomImages ?? {}
  if (Object.keys(roomCollections).length < 4) failures.push(`${hotel.id}: expected multiple room image categories`)
  for (const [roomType, images] of Object.entries(roomCollections)) {
    if (!Array.isArray(images) || images.length === 0) {
      failures.push(`${hotel.id}: missing bedroom image for ${roomType}`)
      continue
    }
    for (const image of images) {
      if (!isValidImageUrl(image)) failures.push(`${hotel.id}: invalid room image URL for ${roomType}`)
      roomImages.add(image)
    }
  }
}

for (const [destination, count] of Object.entries(hotelCountsByDestination)) {
  if (count < 20) failures.push(`${destination}: expected at least 20 listings, found ${count}`)
}

for (const state of expectedStates) {
  if (!citiesByState[state]?.length) failures.push(`${state}: no supported cities`)
}
for (const state of states) {
  if (!expectedStates.includes(state)) failures.push(`Unexpected state or territory in state list: ${state}`)
}
if (states.length !== expectedStates.length) failures.push(`Expected 28 Indian states, found ${states.length}`)
for (const category of expectedCategories) {
  if (categoryCounts[category] === 0) failures.push(`No listings in category ${category}`)
}

const roomPropertyOverlaps = [...roomImages].filter((image) => propertyImages.has(image))
if (roomPropertyOverlaps.length > 0) failures.push(`${roomPropertyOverlaps.length} room image URL(s) are also property images`)
const duplicatePropertyImageReferences = propertyImageReferences - propertyImages.size
if (duplicatePropertyImageReferences > 0) {
  failures.push(`${duplicatePropertyImageReferences} property image URL(s) are reused across the catalogue`)
}

const report = {
  stateCount: states.length,
  cityCount: Object.keys(hotelCountsByDestination).length,
  hotelCount: hotels.length,
  hotelCountsByCity: Object.fromEntries(Object.entries(hotelCountsByDestination).sort()),
  categoryCounts,
  uniqueHotelIds: ids.size,
  uniquePrimaryImages: primaryImages.size,
  uniquePrimaryImageAssets: primaryAssets.size,
  propertyImageReferences,
  uniquePropertyImageUrls: propertyImages.size,
  duplicatePropertyImageReferences,
  duplicatePrimaryImages: hotels.length - primaryImages.size,
  missingPrimaryImages: hotels.filter((hotel) => !hotel.hotelImages?.primary).length,
  roomImageCollections: hotels.reduce((total, hotel) => total + Object.keys(hotel.roomImages ?? {}).length, 0),
  roomImageTypeLabels: HOTEL_ROOM_PHOTO_LABELS,
  uniqueRoomImageUrls: roomImages.size,
  roomPropertyImageOverlaps: roomPropertyOverlaps.length,
  citiesBelowMinimum: Object.entries(hotelCountsByDestination).filter(([, count]) => count < 20).length,
}

console.log(JSON.stringify(report, null, 2))
if (failures.length > 0) {
  console.error(failures.slice(0, 40).join('\n'))
  console.error(`${failures.length} catalogue validation error(s)`)
  process.exitCode = 1
}
