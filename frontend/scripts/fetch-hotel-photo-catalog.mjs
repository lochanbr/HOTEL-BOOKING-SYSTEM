import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const categorySearches = {
  Luxury: ['luxury hotel', 'hotel exterior India', 'hotel building'],
  Boutique: ['boutique hotel', 'hotel exterior'],
  Business: ['business hotel', 'city hotel exterior'],
  Budget: ['budget hotel', 'hotel building India', 'hotel exterior'],
  Family: ['family resort hotel', 'family hotel', 'resort hotel'],
  'Beach Resort': ['beach resort', 'coastal resort hotel', 'resort hotel'],
  Heritage: ['heritage hotel', 'palace hotel India', 'historic hotel'],
  'Hill Resort': ['mountain hotel', 'hill station hotel', 'mountain resort'],
}

const allowedLicense = (license = '') => (
  /^CC BY(?:-SA)?(?:\s|$)/i.test(license)
  || /^CC0(?:\s|$)/i.test(license)
  || /public domain/i.test(license)
)

function plainText(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#0*39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function getQuota() {
  const argument = process.argv.find((value) => value.startsWith('--quota='))
  if (!argument) return 0
  const quota = Number(argument.split('=')[1])
  if (!Number.isInteger(quota) || quota < 1 || quota > 3000) {
    throw new Error('Provide --quota as a whole number between 1 and 3000.')
  }
  return quota
}

async function requestCommons(parameters) {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    let response
    try {
      response = await fetch(`https://commons.wikimedia.org/w/api.php?${parameters}`, {
        headers: {
          'User-Agent': 'StayEaseDemoCatalogue/1.0 (educational sample imagery; see project source)',
        },
        signal: AbortSignal.timeout(60000),
      })
    } catch (error) {
      if (attempt === 7) throw error
      const delay = Math.min(60000, 2000 * (2 ** attempt))
      console.warn(`Wikimedia Commons request failed; retrying in ${Math.ceil(delay / 1000)}s.`)
      await new Promise((resolve) => setTimeout(resolve, delay))
      continue
    }

    if (response.status === 429 && attempt < 7) {
      const retryAfter = Number(response.headers.get('retry-after'))
      const delay = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(120000, retryAfter * 1000)
        : Math.min(60000, 5000 * (attempt + 1))
      console.warn(`Wikimedia Commons rate limited the request; retrying in ${Math.ceil(delay / 1000)}s.`)
      await new Promise((resolve) => setTimeout(resolve, delay))
      continue
    }
    if (!response.ok) throw new Error(`Wikimedia Commons returned HTTP ${response.status}.`)

    const data = await response.json()
    if (data.error) {
      if (/too busy|too many requests/i.test(data.error.info) && attempt < 7) {
        const delay = Math.min(60000, 5000 * (attempt + 1))
        console.warn(`Wikimedia Commons is busy; retrying in ${Math.ceil(delay / 1000)}s.`)
        await new Promise((resolve) => setTimeout(resolve, delay))
        continue
      }
      throw new Error(`Wikimedia Commons search failed: ${data.error.info}`)
    }
    return data
  }
  throw new Error('Wikimedia Commons request failed after retries.')
}

async function fetchSearchPage(query, offset) {
  const parameters = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    srnamespace: '6',
    srlimit: '500',
    sroffset: String(offset),
    format: 'json',
  })
  return requestCommons(parameters)
}

async function fetchImageMetadata(pageIds) {
  const parameters = new URLSearchParams({
    action: 'query',
    pageids: pageIds.join('|'),
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|sha1|size|mime',
    iiextmetadatafilter: 'LicenseShortName|Artist|Credit|ImageDescription|LicenseUrl',
    iiurlwidth: '1280',
    format: 'json',
  })
  return requestCommons(parameters)
}

function toPhotoRecord(page) {
  const image = page.imageinfo?.[0]
  const metadata = image?.extmetadata ?? {}
  const imageUrl = image?.thumburl?.split('?')[0]
  const license = plainText(metadata.LicenseShortName?.value)
  const description = plainText(metadata.ImageDescription?.value)
  const subjectText = `${page.title} ${description}`.toLocaleLowerCase()
  const title = page.title.replace(/^File:/, '')
  const aspectRatio = image?.width / image?.height
  const dimensionsAreSuitable = image?.width >= 800 && image?.height >= 450 && aspectRatio >= 0.8 && aspectRatio <= 2.4
  const isRaster = /^image\/(jpeg|png|webp)$/i.test(image?.mime ?? '')
  const hasRasterFilename = /\.(jpe?g|png|webp)$/i.test(title)
  const hasImageUrl = /^https:\/\/(?:thumb|upload)\.wikimedia\.org\//i.test(imageUrl ?? '')
  const hasPropertySubject = /\b(hotel|resort|inn|lodge|guesthouse|guest house|motel|palace|haveli|villa)\b/.test(subjectText)
  const isOffTopicScene = /\b(road|highway|route|map|logo|billboard|poster|painting|drawing|stadium)\b/i.test(subjectText)
  const isRoomScene = /\b(room|suite|bed|bedroom|bath|bathroom)\b/i.test(title)

  if (
    !image?.sha1
    || !dimensionsAreSuitable
    || !isRaster
    || !hasRasterFilename
    || !hasImageUrl
    || !hasPropertySubject
    || isOffTopicScene
    || isRoomScene
    || !allowedLicense(license)
  ) {
    return null
  }

  return {
    id: image.sha1,
    url: imageUrl,
    sourceUrl: image.descriptionurl,
    title,
    description,
    author: plainText(metadata.Artist?.value || metadata.Credit?.value) || 'Wikimedia Commons contributor',
    license,
    licenseUrl: metadata.LicenseUrl?.value ?? '',
  }
}

async function collectCategoryPhotos(category, queries, quota, globallyUsedHashes, globallyUsedUrls) {
  const photos = []

  for (const query of queries) {
    for (let offset = 0; offset < 10000 && photos.length < quota; offset += 500) {
      const response = await fetchSearchPage(query, offset)
      const searchResults = response.query?.search ?? []
      if (searchResults.length === 0) break

      for (let batchStart = 0; batchStart < searchResults.length && photos.length < quota; batchStart += 50) {
        const batch = searchResults.slice(batchStart, batchStart + 50)
        const metadata = await fetchImageMetadata(batch.map((result) => result.pageid))
        const pagesById = metadata.query?.pages ?? {}

        for (const result of batch) {
          const page = pagesById[result.pageid]
          if (!page) continue
          page.title = result.title
          const photo = toPhotoRecord(page)
          if (!photo || globallyUsedHashes.has(photo.id) || globallyUsedUrls.has(photo.url)) continue
          globallyUsedHashes.add(photo.id)
          globallyUsedUrls.add(photo.url)
          photos.push(photo)
          if (photos.length === quota) break
        }
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }

      if (searchResults.length < 500) break
    }

    if (photos.length === quota) break
  }

  if (photos.length < quota) {
    throw new Error(`${category} photo pool has ${photos.length} unique licensed images; ${quota} are required.`)
  }
  return photos
}

const quota = getQuota()
const outputPath = path.resolve(fileURLToPath(new URL('../src/data/hotelPhotoCatalogCommons.js', import.meta.url)))
const [{ hotelCountsByCategory }, { HOTEL_PROPERTY_PHOTO_IDS }] = await Promise.all([
  import('../src/data/hotels.js'),
  import('../src/data/hotelPhotoCatalog.js'),
])

function isSuitableExistingPropertyPhoto(photo) {
  const title = photo.title ?? ''
  return !/\b(room|suite|bed|bedroom|bath|bathroom)\b/i.test(title)
    && !/\b(road|highway|route|map|logo|billboard|poster|painting|drawing|stadium)\b/i.test(title)
}

const requiredPhotoCounts = Object.fromEntries(Object.entries(hotelCountsByCategory).map(([category, count]) => {
  const curatedCount = HOTEL_PROPERTY_PHOTO_IDS[category]?.length ?? 0
  return [category, count + Math.max(0, count - curatedCount)]
}))
const targetPhotoCounts = Object.fromEntries(Object.entries(requiredPhotoCounts).map(([category, count]) => [
  category,
  Math.max(count, quota),
]))

async function loadExistingCatalog() {
  try {
    const source = await readFile(outputPath, 'utf8')
    const match = source.match(/export const WIKIMEDIA_HOTEL_PHOTOS = ([\s\S]+)\s*$/)
    if (!match) throw new Error('Existing photo catalogue has an unexpected format.')
    return JSON.parse(match[1])
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
}

async function saveCatalog(catalog) {
  const compactCatalog = Object.fromEntries(Object.entries(catalog).map(([category, photos]) => [
    category,
    photos.map(({ id, url, sourceUrl, title, author, license, licenseUrl }) => ({
      id,
      url,
      sourceUrl,
      title,
      author,
      license,
      licenseUrl,
    })),
  ]))
  const output = `// Wikimedia Commons sample property photographs; source and license metadata are retained for attribution.\nexport const WIKIMEDIA_HOTEL_PHOTOS = ${JSON.stringify(compactCatalog, null, 2)}\n`
  await writeFile(outputPath, output, 'utf8')
}

const catalog = await loadExistingCatalog()
for (const category of Object.keys(catalog)) {
  catalog[category] = catalog[category].filter(isSuitableExistingPropertyPhoto)
}
const usedHashes = new Set(Object.values(catalog).flatMap((photos) => photos.map((photo) => photo.id)))
const usedUrls = new Set(Object.values(catalog).flatMap((photos) => photos.map((photo) => photo.url)))

for (const [category, queries] of Object.entries(categorySearches)) {
  const categoryQuota = targetPhotoCounts[category] ?? 0
  const existingPhotos = catalog[category] ?? []
  if (existingPhotos.length >= categoryQuota) {
    catalog[category] = existingPhotos.slice(0, categoryQuota)
    console.log(`Reusing ${catalog[category].length} stored ${category} photographs.`)
    continue
  }

  const needed = categoryQuota - existingPhotos.length
  console.log(`Collecting ${needed} more ${category} photographs...`)
  catalog[category] = [
    ...existingPhotos,
    ...await collectCategoryPhotos(category, queries, needed, usedHashes, usedUrls),
  ]
  await saveCatalog(catalog)
  console.log(`Collected ${catalog[category].length} unique ${category} photographs.`)
}

await saveCatalog(catalog)
for (const [category, required] of Object.entries(targetPhotoCounts)) {
  if ((catalog[category]?.length ?? 0) < required) {
    throw new Error(`${category} needs ${required} distinct photos, but only ${catalog[category]?.length ?? 0} were collected.`)
  }
  catalog[category] = catalog[category].slice(0, required)
}
await saveCatalog(catalog)
const assignedImageCount = Object.values(catalog).reduce((total, photos) => total + photos.length, 0)
console.log(`Wrote ${assignedImageCount} distinct, attributed sample photographs to ${outputPath}.`)
