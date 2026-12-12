import { HOTEL_ROOM_PHOTO_LABELS } from './hotelRoomPhotoCatalog.js'

const categoryRoomNames = {
  Luxury: ['Deluxe King Room', 'Premier Suite', 'Signature Suite', 'Presidential Suite'],
  Boutique: ['Classic Room', 'Courtyard Room', 'Garden Suite', 'Signature Suite'],
  Business: ['Executive Room', 'Business Studio', 'Club Room', 'Executive Suite'],
  Budget: ['Standard Room', 'Compact Double Room', 'Twin Room', 'Family Room'],
  Family: ['Family Room', 'Garden Room', 'Connecting Room', 'Family Suite'],
  'Beach Resort': ['Garden Room', 'Coastal Room', 'Sea-view Suite', 'Private Villa'],
  Heritage: ['Heritage Room', 'Courtyard Suite', 'Grand Haveli Room', 'Royal Suite'],
  'Hill Resort': ['Valley Room', 'Forest Cottage', 'Mountain Suite', 'Panorama Villa'],
}

const roomPriceFactors = [1, 1.24, 1.58, 2.08]

function formatCityState(hotel) {
  if (hotel.city !== hotel.state) return `${hotel.city}, ${hotel.state}`
  return hotel.state === 'Delhi' ? 'Delhi (NCT)' : hotel.city
}

export function createHotelRoomOptions(hotel) {
  const roomNames = [...new Set([
    ...hotel.roomCategories,
    ...(categoryRoomNames[hotel.category] ?? ['Standard Room', 'Deluxe Room', 'Suite']),
  ])].slice(0, 4)
  const roomDescriptions = [
    'A thoughtfully arranged sample room with a restful layout and considered essentials.',
    'A more generous demo room with additional space to unwind between outings.',
    'An elevated sample category pairing extra room to relax with a little more privacy.',
    'The most spacious illustrative option, imagined for a slower and more indulgent stay.',
  ]
  const bedTypes = ['King bed', 'Twin or king bed', 'King bed with daybed', 'King bed']
  const cancellationOptions = [
    'Illustrative flexible cancellation until 48 hours before arrival.',
    'Demo policy: partial cancellation may apply within 48 hours of arrival.',
    'Illustrative policy: changes depend on the sample rate selected.',
    'Demo policy: this premium sample rate is non-refundable.',
  ]

  return roomNames.map((name, index) => {
    const isPresidentialLevel = index === 3 && /presidential|royal|villa|panorama/i.test(name)
    const roomImageKey = isPresidentialLevel
      ? 'presidentialSuite'
      : ['standard', 'deluxe', 'premium', 'executiveSuite'][index]

    return {
      id: `${hotel.id}-room-${index + 1}`,
      name,
      description: roomDescriptions[index],
      bedType: bedTypes[index],
      maxOccupancy: Math.min(hotel.maxGuests, 2 + (index % 3)),
      sizeM2: 28 + index * 12,
      includedAmenities: hotel.amenities.slice(0, Math.min(hotel.amenities.length, 3 + (index % 2))),
      breakfastIncluded: hotel.amenities.includes('Breakfast') && index % 2 === 0,
      cancellationPolicy: cancellationOptions[index],
      priceINR: Math.round((hotel.priceINR * roomPriceFactors[index]) / 100) * 100,
      image: hotel.roomImages[roomImageKey]?.[0] ?? '',
      imageAlt: `Representative sample ${HOTEL_ROOM_PHOTO_LABELS[roomImageKey]} for the ${name} at a ${hotel.category.toLowerCase()} in ${formatCityState(hotel)}; not an actual room at ${hotel.name}.`,
    }
  })
}
