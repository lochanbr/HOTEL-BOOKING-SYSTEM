import { hotels } from '../src/data/hotels.js'

const errors = []
const primaryCounts = new Map()
const primaryAssets = new Set()
const propertyCounts = new Map()
const propertyUrls = new Set()
const roomUrls = new Set()
const allUrls = new Set()
let propertyReferences = 0
let roomReferences = 0
let propertySourcesFlaggedAsRoomScenes = 0

function isValidImageUrl(value) {
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') return false
    if (url.hostname === 'images.unsplash.com') {
      return /^\/photo-[a-zA-Z0-9-]+$/.test(url.pathname)
    }
    if (url.hostname === 'thumb.wikimedia.org' || url.hostname === 'upload.wikimedia.org') {
      return /^\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/.+\.(?:jpe?g|png|webp)$/i.test(url.pathname)
    }
    return false
  } catch {
    return false
  }
}

for (const hotel of hotels) {
  const primary = hotel.hotelImages?.primary
  if (!isValidImageUrl(primary)) {
    errors.push(`${hotel.id}: missing or invalid primary property photo`)
  } else {
    primaryCounts.set(primary, (primaryCounts.get(primary) ?? 0) + 1)
    const assetId = hotel.primaryPhotoSource?.id ?? new URL(primary).pathname
    if (primaryAssets.has(assetId)) errors.push(`${hotel.id}: duplicate primary image asset`)
    primaryAssets.add(assetId)
  }
  if (!hotel.isSampleListing) errors.push(`${hotel.id}: listing is not marked as a sample`)
  if (hotel.primaryPhotoSource && (
    !hotel.primaryPhotoSource.sourceUrl
    || !hotel.primaryPhotoSource.author
    || !hotel.primaryPhotoSource.license
  )) {
    errors.push(`${hotel.id}: Commons image attribution metadata is incomplete`)
  }

  const gallery = [primary]
  for (const [role, images] of Object.entries(hotel.hotelImages ?? {})) {
    if (role === 'primary') continue
    if (!Array.isArray(images)) {
      errors.push(`${hotel.id}: property image role "${role}" must be an array`)
      continue
    }
    for (const [imageIndex, image] of images.entries()) {
      gallery.push(image)
      const sourceCollection = hotel.hotelImageSources?.[role]
      const source = Array.isArray(sourceCollection) ? sourceCollection[imageIndex] : sourceCollection
      if (isValidImageUrl(image) && new URL(image).hostname.endsWith('wikimedia.org') && !source) {
        errors.push(`${hotel.id}: Wikimedia property photo "${role}" is missing attribution metadata`)
      }
    }
  }

  const galleryUrls = new Set()
  for (const image of gallery) {
    if (!isValidImageUrl(image)) {
      errors.push(`${hotel.id}: invalid property image URL`)
      continue
    }
    propertyReferences += 1
    propertyUrls.add(image)
    propertyCounts.set(image, (propertyCounts.get(image) ?? 0) + 1)
    allUrls.add(image)
    if (galleryUrls.has(image)) errors.push(`${hotel.id}: duplicate image within hotel gallery`)
    galleryUrls.add(image)
  }

  for (const [roomType, images] of Object.entries(hotel.roomImages ?? {})) {
    if (!Array.isArray(images) || images.length === 0) {
      errors.push(`${hotel.id}: room image collection "${roomType}" is empty`)
      continue
    }
    for (const image of images) {
      if (!isValidImageUrl(image)) {
        errors.push(`${hotel.id}: invalid room image URL for "${roomType}"`)
        continue
      }
      roomReferences += 1
      roomUrls.add(image)
      allUrls.add(image)
    }
  }
  if (gallery.length < 2) errors.push(`${hotel.id}: expected a unique secondary property photograph`)
  for (const sources of Object.values(hotel.hotelImageSources ?? {})) {
    const records = Array.isArray(sources) ? sources : [sources]
    for (const source of records) {
      if (source && (!source.sourceUrl || !source.author || !source.license)) {
        errors.push(`${hotel.id}: property photo attribution metadata is incomplete`)
      }
      if (source && /\b(room|suite|bed|bedroom|bath|bathroom)\b/i.test(source.title ?? '')) {
        propertySourcesFlaggedAsRoomScenes += 1
        errors.push(`${hotel.id}: a room-scene source is assigned to the property gallery`)
      }
    }
  }
}

const duplicatePrimaryReferences = [...primaryCounts.values()]
  .reduce((total, count) => total + Math.max(0, count - 1), 0)
const primaryImagesReusedInOtherPropertyRoles = [...primaryCounts.keys()]
  .filter((url) => propertyCounts.get(url) > 1).length
const overlappingRoomAndPropertyUrls = [...roomUrls].filter((url) => propertyUrls.has(url))

if (hotels.length < 3560) errors.push(`Expected at least 3,560 hotels, found ${hotels.length}`)
if (duplicatePrimaryReferences > 0) errors.push(`${duplicatePrimaryReferences} duplicate primary image reference(s)`)
if (propertyReferences - propertyUrls.size > 0) {
  errors.push(`${propertyReferences - propertyUrls.size} duplicate property image reference(s) across the catalogue`)
}
if (primaryImagesReusedInOtherPropertyRoles > 0) {
  errors.push(`${primaryImagesReusedInOtherPropertyRoles} primary image(s) are reused in other hotel galleries`)
}
if (overlappingRoomAndPropertyUrls.length > 0) {
  errors.push(`${overlappingRoomAndPropertyUrls.length} room image URL(s) are also used as property images`)
}

const report = {
  hotels: hotels.length,
  uniquePrimaryImages: primaryCounts.size,
  uniquePrimaryImageAssets: primaryAssets.size,
  duplicatePrimaryReferences,
  primaryImagesReusedInOtherPropertyRoles,
  propertyImageReferences: propertyReferences,
  uniquePropertyImageUrls: propertyUrls.size,
  duplicateReferencesAcrossPropertyRoles: propertyReferences - propertyUrls.size,
  roomImageReferences: roomReferences,
  uniqueRoomImageUrls: roomUrls.size,
  roomPropertyImageOverlaps: overlappingRoomAndPropertyUrls.length,
  propertySourcesFlaggedAsRoomScenes,
  missingPrimaryImages: hotels.filter((hotel) => !hotel.hotelImages?.primary).length,
  hotelsMissingSecondaryPropertyPhoto: hotels.filter((hotel) => (
    [hotel.hotelImages?.primary, ...Object.values(hotel.hotelImages ?? {}).flatMap((images) => (
      Array.isArray(images) ? images : []
    ))].filter(Boolean).length < 2
  )).length,
  sampleListingsMissingLabel: hotels.filter((hotel) => !hotel.isSampleListing).length,
  uniqueUrlsToCheckRemotely: allUrls.size,
}

if (process.argv.includes('--remote')) {
  const urls = [...allUrls]
  const remoteFailures = []
  const remoteRateLimited = []
  let nextIndex = 0
  const workers = Array.from({ length: 12 }, async () => {
    while (nextIndex < urls.length) {
      const url = urls[nextIndex]
      nextIndex += 1
      try {
        const response = await fetch(url, {
          method: 'HEAD',
          signal: AbortSignal.timeout(15000),
        })
        if (response.status === 429) {
          remoteRateLimited.push(url)
        } else if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
          remoteFailures.push({ url, status: response.status })
        }
      } catch (error) {
        remoteFailures.push({ url, error: error.message })
      }
    }
  })
  await Promise.all(workers)
  report.remoteUrlsChecked = urls.length
  report.remoteUrlsRateLimited = remoteRateLimited.length
  report.remoteUrlFailures = remoteFailures.length
  report.remoteUrlsVerified = urls.length - remoteRateLimited.length - remoteFailures.length
  if (remoteFailures.length > 0 || remoteRateLimited.length > 0) {
    console.error(JSON.stringify({
      report,
      remoteFailures: remoteFailures.slice(0, 20),
      rateLimitedSamples: remoteRateLimited.slice(0, 20),
    }, null, 2))
    process.exitCode = 1
  }
}

console.log(JSON.stringify(report, null, 2))
if (errors.length > 0) {
  console.error(errors.slice(0, 30).join('\n'))
  console.error(`${errors.length} catalogue image validation error(s)`)
  process.exitCode = 1
}
