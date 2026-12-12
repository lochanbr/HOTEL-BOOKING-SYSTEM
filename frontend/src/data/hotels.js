import { HOTEL_PROPERTY_PHOTO_IDS } from './hotelPhotoCatalog.js'
import { HOTEL_ROOM_PHOTO_IDS } from './hotelRoomPhotoCatalog.js'
import { WIKIMEDIA_HOTEL_PHOTOS } from './hotelPhotoCatalogCommons.js'

function unsplashPhoto(photoId, width = 1200) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`
}

function createSampleHotel({
  photoId,
  ...hotel
}) {
  return {
    ...hotel,
    photos: [unsplashPhoto(photoId)],
    isSampleListing: true,
    availability: {
      status: 'Illustrative sample',
      isLive: false,
    },
  }
}

export const HOTEL_CATEGORIES = [
  { value: 'Luxury', label: 'Luxury Hotels' },
  { value: 'Boutique', label: 'Boutique Hotels' },
  { value: 'Business', label: 'Business Hotels' },
  { value: 'Budget', label: 'Budget Hotels' },
  { value: 'Family', label: 'Family Hotels' },
  { value: 'Beach Resort', label: 'Beach Resorts' },
  { value: 'Heritage', label: 'Heritage Hotels' },
  { value: 'Hill Resort', label: 'Hill Resorts' },
]

export const FILTER_AMENITIES = [
  'Wi-Fi',
  'Swimming Pool',
  'Restaurant',
  'Breakfast',
  'Parking',
  'Air Conditioning',
  'Spa',
  'Fitness Centre',
  'Room Service',
  'Airport Transfer',
]

const foundingSampleHotels = [
  createSampleHotel({
    id: 'bengaluru-rain-tree-house',
    name: 'Rain Tree House',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: '18, Vasanth Nagar Main Road, Bengaluru, Karnataka 560052',
    description: 'A leafy city sanctuary with warm contemporary interiors and an intimate courtyard.',
    category: 'Boutique',
    stars: 4,
    guestScore: 4.8,
    reviewCount: 286,
    priceINR: 8400,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Air Conditioning', 'Parking'],
    roomCategories: ['Courtyard Room', 'Garden Suite'],
    maxGuests: 3,
    featured: true,
    photoId: 'photo-1611892440504-42a792e24d32',
  }),
  createSampleHotel({
    id: 'bengaluru-ivory-park-suites',
    name: 'Ivory Park Suites',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: '42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
    description: 'Effortless business stays with generous suites and a quietly polished city address.',
    category: 'Business',
    stars: 4,
    guestScore: 4.6,
    reviewCount: 193,
    priceINR: 6900,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning'],
    roomCategories: ['Executive Room', 'Studio Suite'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1582719508461-905c673771fd',
  }),
  createSampleHotel({
    id: 'mumbai-sea-glass-residence',
    name: 'Sea Glass Residence',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: '7, Cuffe Parade, Colaba, Mumbai, Maharashtra 400005',
    description: 'A refined coastal hideaway with open Arabian Sea views and considered modern comforts.',
    category: 'Luxury',
    stars: 5,
    guestScore: 4.9,
    reviewCount: 412,
    priceINR: 22400,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Spa', 'Air Conditioning'],
    roomCategories: ['Sea View Room', 'Harbour Suite'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1517248135467-4c7edcad34c4',
  }),
  createSampleHotel({
    id: 'mumbai-marine-courtyard',
    name: 'Marine Courtyard',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: '23, Marine Drive, Churchgate, Mumbai, Maharashtra 400020',
    description: 'An artful, small-scale stay tucked between the city’s grand boulevards and the sea.',
    category: 'Boutique',
    stars: 4,
    guestScore: 4.7,
    reviewCount: 321,
    priceINR: 12600,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Air Conditioning'],
    roomCategories: ['Classic Room', 'Corner Suite'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1584132967334-10e028bd69f7',
  }),
  createSampleHotel({
    id: 'goa-tide-and-tamarind',
    name: 'Tide & Tamarind',
    city: 'Candolim',
    state: 'Goa',
    address: 'House 84, Candolim Beach Road, Bardez, Goa 403515',
    description: 'A relaxed beach retreat pairing shaded gardens, slow breakfasts and easy days by the water.',
    category: 'Beach Resort',
    stars: 5,
    guestScore: 4.9,
    reviewCount: 538,
    priceINR: 18900,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Spa'],
    roomCategories: ['Garden Casita', 'Sea Breeze Villa'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1507525428034-b723cf961d3e',
  }),
  createSampleHotel({
    id: 'goa-casa-de-palms',
    name: 'Casa de Palms',
    city: 'Assagao',
    state: 'Goa',
    address: '11, Assagao–Anjuna Road, Bardez, Goa 403507',
    description: 'A sun-washed boutique escape in a quiet village, with Portuguese-inspired details.',
    category: 'Boutique',
    stars: 4,
    guestScore: 4.8,
    reviewCount: 244,
    priceINR: 11200,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Air Conditioning'],
    roomCategories: ['Palm Room', 'Casa Suite'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1519046904884-53103b34b206',
  }),
  createSampleHotel({
    id: 'delhi-gulmohar-courtyard',
    name: 'The Gulmohar Courtyard',
    city: 'Delhi',
    state: 'Delhi',
    address: '16, Sunder Nagar Market, New Delhi, Delhi 110003',
    description: 'A gracious heritage-inspired residence moments from Delhi’s galleries and gardens.',
    category: 'Heritage',
    stars: 5,
    guestScore: 4.8,
    reviewCount: 378,
    priceINR: 17800,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Spa', 'Air Conditioning'],
    roomCategories: ['Heritage Room', 'Gulmohar Suite'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1564507592333-c60657eea523',
  }),
  createSampleHotel({
    id: 'delhi-cedar-house-aerocity',
    name: 'Cedar House Aerocity',
    city: 'Delhi',
    state: 'Delhi',
    address: 'B-12, Aerocity Boulevard, Mahipalpur, New Delhi, Delhi 110037',
    description: 'A streamlined city base with restful rooms, attentive service and easy airport access.',
    category: 'Business',
    stars: 4,
    guestScore: 4.5,
    reviewCount: 465,
    priceINR: 9300,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning'],
    roomCategories: ['Business Room', 'Club Suite'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1600210492486-724fe5c67fb0',
  }),
  createSampleHotel({
    id: 'jaipur-rangmahal-haveli',
    name: 'Rangmahal Haveli',
    city: 'Jaipur',
    state: 'Rajasthan',
    address: '34, Gangapole Road, Brahampuri, Jaipur, Rajasthan 302002',
    description: 'A storied haveli setting with hand-finished details and a peaceful inner courtyard.',
    category: 'Heritage',
    stars: 5,
    guestScore: 4.9,
    reviewCount: 491,
    priceINR: 16200,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Spa'],
    roomCategories: ['Haveli Room', 'Maharani Suite'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1596394516093-501ba68a0ba6',
  }),
  createSampleHotel({
    id: 'jaipur-sunehri-courtyard',
    name: 'Sunehri Courtyard',
    city: 'Jaipur',
    state: 'Rajasthan',
    address: '8, Civil Lines Road, Civil Lines, Jaipur, Rajasthan 302006',
    description: 'A contemporary boutique stay in soft sandstone tones, made for unhurried city breaks.',
    category: 'Boutique',
    stars: 4,
    guestScore: 4.7,
    reviewCount: 209,
    priceINR: 9800,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning'],
    roomCategories: ['Sunehri Room', 'Terrace Suite'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1578683010236-d716f9a3f461',
  }),
  createSampleHotel({
    id: 'hyderabad-deccan-house',
    name: 'Deccan House',
    city: 'Hyderabad',
    state: 'Telangana',
    address: '5-9-24, Basheer Bagh Road, Hyderabad, Telangana 500029',
    description: 'A polished urban retreat bringing generous hospitality to the heart of the Deccan.',
    category: 'Luxury',
    stars: 5,
    guestScore: 4.8,
    reviewCount: 347,
    priceINR: 19400,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Spa'],
    roomCategories: ['Deccan Room', 'Nizam Suite'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1590490360182-c33d57733427',
  }),
  createSampleHotel({
    id: 'hyderabad-saffron-ledger',
    name: 'The Saffron Ledger',
    city: 'Hyderabad',
    state: 'Telangana',
    address: '2-60/3, Hitech City Main Road, Madhapur, Hyderabad, Telangana 500081',
    description: 'A design-minded business hotel with calm workspaces and thoughtful local touches.',
    category: 'Business',
    stars: 4,
    guestScore: 4.6,
    reviewCount: 276,
    priceINR: 7900,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning'],
    roomCategories: ['Studio Room', 'Executive Suite'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1540555700478-4be289fbecef',
  }),
  createSampleHotel({
    id: 'kochi-pepper-tide-house',
    name: 'Pepper Tide House',
    city: 'Kochi',
    state: 'Kerala',
    address: '28/318, Peter Celli Street, Fort Kochi, Kochi, Kerala 682001',
    description: 'A characterful coastal home with quiet verandahs and the old quarter just outside.',
    category: 'Boutique',
    stars: 4,
    guestScore: 4.8,
    reviewCount: 311,
    priceINR: 8800,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Air Conditioning'],
    roomCategories: ['Verandah Room', 'Pepper Suite'],
    maxGuests: 3,
    featured: true,
    photoId: 'photo-1499793983690-e29da59ef1c2',
  }),
  createSampleHotel({
    id: 'kochi-kadal-retreat',
    name: 'Kadal Retreat',
    city: 'Kochi',
    state: 'Kerala',
    address: '6, Vypin Beach Road, Njarackal, Kochi, Kerala 682505',
    description: 'A breezy waterside hideaway framed by palms, with Kerala-inspired cuisine and calm sea views.',
    category: 'Beach Resort',
    stars: 5,
    guestScore: 4.9,
    reviewCount: 263,
    priceINR: 15100,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Spa'],
    roomCategories: ['Lagoon Cottage', 'Kadal Villa'],
    maxGuests: 4,
    featured: false,
    photoId: 'photo-1520250497591-112f2f40a3f4',
  }),
  createSampleHotel({
    id: 'mysuru-jasmine-gate-palace',
    name: 'Jasmine Gate Palace',
    city: 'Mysuru',
    state: 'Karnataka',
    address: '21, Nazarbad Main Road, Mysuru, Karnataka 570010',
    description: 'An elegant heritage retreat with a garden setting and the city’s royal history close by.',
    category: 'Heritage',
    stars: 5,
    guestScore: 4.8,
    reviewCount: 233,
    priceINR: 13800,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking'],
    roomCategories: ['Palace Room', 'Jasmine Suite'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1510798831971-661eb04b3739',
  }),
  createSampleHotel({
    id: 'mysuru-silk-route-residency',
    name: 'Silk Route Residency',
    city: 'Mysuru',
    state: 'Karnataka',
    address: '44, Kalidasa Road, Jayalakshmipuram, Mysuru, Karnataka 570012',
    description: 'A relaxed boutique residence with locally crafted accents and an easy neighbourhood feel.',
    category: 'Boutique',
    stars: 3,
    guestScore: 4.5,
    reviewCount: 158,
    priceINR: 6100,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning'],
    roomCategories: ['Classic Room', 'Family Room'],
    maxGuests: 4,
    featured: false,
    photoId: 'photo-1505693416388-ac5ce068fe85',
  }),
  createSampleHotel({
    id: 'mangaluru-coast-and-coconut',
    name: 'Coast & Coconut',
    city: 'Mangaluru',
    state: 'Karnataka',
    address: '9, Someshwar Beach Road, Ullal, Mangaluru, Karnataka 575020',
    description: 'A laid-back shore-side escape with open-air dining and the sound of the Arabian Sea.',
    category: 'Beach Resort',
    stars: 4,
    guestScore: 4.7,
    reviewCount: 188,
    priceINR: 10500,
    amenities: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking'],
    roomCategories: ['Coconut Grove Room', 'Coast Villa'],
    maxGuests: 4,
    featured: false,
    photoId: 'photo-1500530855697-b586d89ba3ee',
  }),
  createSampleHotel({
    id: 'mangaluru-kadri-business-lodge',
    name: 'Kadri Business Lodge',
    city: 'Mangaluru',
    state: 'Karnataka',
    address: '3-12, Kadri Hills Road, Kadri, Mangaluru, Karnataka 575004',
    description: 'A practical, welcoming city base with comfortable rooms and easy access to local business districts.',
    category: 'Business',
    stars: 3,
    guestScore: 4.4,
    reviewCount: 146,
    priceINR: 5400,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning'],
    roomCategories: ['Standard Room', 'Business Room'],
    maxGuests: 3,
    featured: false,
    photoId: 'photo-1501785888041-af3ef285b470',
  }),
  createSampleHotel({
    id: 'ooty-fern-and-fog-retreat',
    name: 'Fern & Fog Retreat',
    city: 'Ooty',
    state: 'Tamil Nadu',
    address: '14, Fern Hill Road, Fern Hill, Ooty, Tamil Nadu 643004',
    description: 'A hillside hideaway among tall trees, made for misty mornings and fireside evenings.',
    category: 'Hill Resort',
    stars: 5,
    guestScore: 4.9,
    reviewCount: 298,
    priceINR: 14400,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Spa'],
    roomCategories: ['Forest Room', 'Fern Cottage'],
    maxGuests: 4,
    featured: true,
    photoId: 'photo-1519681393784-d120267933ba',
  }),
  createSampleHotel({
    id: 'ooty-blue-ridge-house',
    name: 'The Blue Ridge House',
    city: 'Ooty',
    state: 'Tamil Nadu',
    address: '6, Lovedale Junction Road, Lovedale, Ooty, Tamil Nadu 643003',
    description: 'A homely hill-country stay with long valley views and thoughtfully simple comforts.',
    category: 'Hill Resort',
    stars: 4,
    guestScore: 4.7,
    reviewCount: 207,
    priceINR: 9200,
    amenities: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking'],
    roomCategories: ['Valley Room', 'Blue Ridge Suite'],
    maxGuests: 4,
    featured: false,
    photoId: 'photo-1530789253388-582c481c54b0',
  }),
]

const destinationRegions = [
  {
    name: 'Andhra Pradesh', code: 'AP', pinPrefix: '53',
    places: [
      ['Visakhapatnam', 'Beach Road and the harbour edge', 'Bay of Bengal coastal walks', 6200, ['Luxury', 'Beach Resort', 'Business']],
      ['Vijayawada', 'Benz Circle and Bandar Road', 'Krishna River views and a lively market quarter', 4800, ['Business', 'Luxury', 'Boutique']],
      ['Tirupati', 'Tirumala Bypass Road', 'pilgrim routes, temple kitchens and a welcoming city rhythm', 5200, ['Heritage', 'Boutique', 'Business']],
      ['Araku Valley', 'Coffee Plantation Road', 'Eastern Ghats slopes, coffee gardens and cool mornings', 6800, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Rajahmundry', 'Godavari Bund Road', 'Godavari riverfronts and the rich delta landscape', 4500, ['Boutique', 'Heritage', 'Business']],
      ['Srisailam', 'Srisailam Ghat Road', 'forest-clad hills and the quiet Nallamala reserve', 5900, ['Heritage', 'Hill Resort', 'Boutique']],
    ],
  },
  {
    name: 'Arunachal Pradesh', code: 'AR', pinPrefix: '79',
    places: [
      ['Itanagar', 'Ganga Market Road', 'green ridgelines and the easy pace of the capital', 5800, ['Boutique', 'Business', 'Hill Resort']],
      ['Tawang', 'Old Market Road', 'high Himalayan passes, monastery bells and clear mountain air', 8500, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Ziro', 'Pine Grove Road', 'wide valley fields, pine forests and a creative highland culture', 7200, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Bomdila', 'Upper Gompa Road', 'orchards, cloud-wrapped ridges and far-reaching mountain views', 6600, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Pasighat', 'Siang River Road', 'the broad Siang valley and subtropical foothill scenery', 5100, ['Boutique', 'Hill Resort', 'Business']],
      ['Dirang', 'Sangti Valley Road', 'warm springs, apple orchards and quiet alpine valleys', 6900, ['Hill Resort', 'Boutique', 'Heritage']],
    ],
  },
  {
    name: 'Assam', code: 'AS', pinPrefix: '78',
    places: [
      ['Guwahati', 'Uzan Bazaar River Road', 'Brahmaputra sunsets and the energy of a river city', 6100, ['Luxury', 'Business', 'Boutique']],
      ['Kaziranga', 'Kohora Range Road', 'tea country, grassland horizons and the rhythms of the reserve', 9800, ['Hill Resort', 'Heritage', 'Luxury']],
      ['Majuli', 'Garamur Chariali Road', 'river-island monasteries, open fields and slow ferry crossings', 6400, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Tezpur', 'Cole Park Riverside Road', 'Brahmaputra banks, old gardens and wooded hill country', 5100, ['Boutique', 'Heritage', 'Business']],
      ['Jorhat', 'Thengal Road', 'Assam tea gardens and verandah afternoons beneath old trees', 5600, ['Heritage', 'Boutique', 'Business']],
      ['Dibrugarh', 'Chowkidinghee Road', 'tea-estate heritage and the broad upper Brahmaputra plain', 5200, ['Business', 'Boutique', 'Heritage']],
    ],
  },
  {
    name: 'Bihar', code: 'BR', pinPrefix: '80',
    places: [
      ['Patna', 'Gandhi Maidan Riverside Road', 'riverfront avenues and the layered history of the old capital', 4900, ['Business', 'Luxury', 'Boutique']],
      ['Bodh Gaya', 'Sujata Bypass Road', 'pilgrim gardens, quiet courtyards and a contemplative pace', 6200, ['Heritage', 'Boutique', 'Business']],
      ['Rajgir', 'Venu Van Road', 'wooded hills, hot springs and the calm of the valley', 5800, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Nalanda', 'Museum Road', 'ancient learning routes and a peaceful rural setting', 4700, ['Heritage', 'Boutique', 'Business']],
      ['Gaya', 'Falgu River Road', 'pilgrim traditions, market lanes and a warm local welcome', 4200, ['Heritage', 'Business', 'Boutique']],
      ['Bhagalpur', 'Vikramshila Riverside Road', 'silk-weaving lanes and the broad curves of the Ganga', 4400, ['Boutique', 'Heritage', 'Business']],
    ],
  },
  {
    name: 'Chhattisgarh', code: 'CG', pinPrefix: '49',
    places: [
      ['Raipur', 'Shankar Nagar Main Road', 'tree-lined avenues and the easy pace of a growing capital', 5200, ['Business', 'Luxury', 'Boutique']],
      ['Jagdalpur', 'Chitrakote Road', 'Bastar craft traditions, forest air and waterfall country', 6100, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Bilaspur', 'Vyapar Vihar Road', 'a relaxed central-city base among Chhattisgarhi food lanes', 4700, ['Business', 'Boutique', 'Luxury']],
      ['Sirpur', 'Mahanadi Heritage Road', 'river plains, archaeological trails and quiet village mornings', 5700, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Bastar', 'Kondagaon Craft Road', 'sal forests, local craft villages and a slower inland journey', 5400, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Ambikapur', 'Mainpat Hill Road', 'cool plateau air and the green edges of the Surguja hills', 5600, ['Hill Resort', 'Boutique', 'Business']],
    ],
  },
  {
    name: 'Goa', code: 'GA', pinPrefix: '40',
    places: [
      ['Panaji', 'Fontainhas Latin Quarter Road', 'Mandovi river evenings and Portuguese-era streetscapes', 7200, ['Boutique', 'Luxury', 'Business']],
      ['Candolim', 'Candolim Beach Approach', 'the soft rhythm of North Goa’s sandy shoreline', 8100, ['Beach Resort', 'Luxury', 'Boutique']],
      ['Assagao', 'Vagator-Anjuna Village Road', 'old village lanes, leafy compounds and independent cafés', 7500, ['Boutique', 'Heritage', 'Luxury']],
      ['Palolem', 'Palolem Beach Road', 'crescent-bay sunsets and palm-fringed South Goa coast', 7900, ['Beach Resort', 'Boutique', 'Luxury']],
      ['Margao', 'Margao Market Road', 'Goan market squares and the cultural crossroads of the south', 4900, ['Business', 'Heritage', 'Boutique']],
      ['Morjim', 'Morjim Beach Approach', 'wide open beaches, laterite lanes and quiet coastal afternoons', 8300, ['Beach Resort', 'Boutique', 'Luxury']],
    ],
  },
  {
    name: 'Gujarat', code: 'GJ', pinPrefix: '38',
    places: [
      ['Ahmedabad', 'Law Garden Heritage Road', 'pol houses, textile history and the bustle of the old city', 6500, ['Heritage', 'Luxury', 'Business']],
      ['Vadodara', 'Alkapuri Palace Road', 'museum gardens, grand boulevards and a cultured city centre', 5600, ['Heritage', 'Business', 'Boutique']],
      ['Bhuj', 'Hamirsar Lake Road', 'craft villages, white desert horizons and Kutch traditions', 7200, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Dwarka', 'Gomti Ghat Pilgrim Road', 'coastal temple routes and the salt air of the Saurashtra shore', 6900, ['Heritage', 'Beach Resort', 'Boutique']],
      ['Somnath', 'Prabhas Patan Coast Road', 'pilgrim paths, a sea-facing promenade and quiet dawn light', 6800, ['Heritage', 'Beach Resort', 'Boutique']],
      ['Surat', 'Athwa Gate Riverside Road', 'riverfront promenades and the celebrated food lanes of the south', 5800, ['Business', 'Luxury', 'Boutique']],
    ],
  },
  {
    name: 'Haryana', code: 'HR', pinPrefix: '12',
    places: [
      ['Gurugram', 'Golf Course Road', 'glass-fronted avenues, dining districts and a cosmopolitan pace', 8900, ['Luxury', 'Business', 'Boutique']],
      ['Faridabad', 'Surajkund Lake Road', 'green Aravalli edges and the creative Surajkund quarter', 6200, ['Business', 'Boutique', 'Luxury']],
      ['Kurukshetra', 'Brahma Sarovar Road', 'sacred tanks, heritage walks and a measured pilgrimage rhythm', 5400, ['Heritage', 'Boutique', 'Business']],
      ['Panchkula', 'Morni Hills Approach Road', 'garden-city calm and the first folds of the Shivaliks', 6500, ['Hill Resort', 'Business', 'Boutique']],
      ['Karnal', 'Karna Lake Road', 'lake gardens, fertile plains and a welcoming highway stop', 4900, ['Business', 'Boutique', 'Luxury']],
      ['Hisar', 'Blue Bird Lake Road', 'open Haryanvi skies and the historic lanes of the old town', 4600, ['Business', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'Himachal Pradesh', code: 'HP', pinPrefix: '17',
    places: [
      ['Shimla', 'The Ridge Mall Road', 'pine-shaded slopes, colonial hill lanes and crisp mountain mornings', 9300, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Manali', 'Old Manali Orchard Road', 'river valleys, cedar forests and snowline views in season', 9800, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Dharamshala', 'McLeod Ganj Temple Road', 'Dhauladhar panoramas and the contemplative pace of the hills', 8200, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Spiti', 'Kaza Monastery Road', 'high-altitude desert light, stone villages and wide-open silence', 10900, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Kasauli', 'Sunset Point Pine Road', 'quiet cantonment lanes, oak groves and long valley evenings', 8700, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Dalhousie', 'Gandhi Chowk Ridge Road', 'deodar forests, mountain meadows and unhurried walks', 9100, ['Hill Resort', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'Jharkhand', code: 'JH', pinPrefix: '83',
    places: [
      ['Ranchi', 'Morabadi Lake Road', 'waterfall trails, sal woods and a cool plateau-city climate', 5600, ['Business', 'Boutique', 'Hill Resort']],
      ['Deoghar', 'Baidyanath Dham Road', 'pilgrim courtyards, temple lanes and peaceful garden stays', 5300, ['Heritage', 'Boutique', 'Business']],
      ['Jamshedpur', 'Jubilee Park Avenue', 'garden-city boulevards and a distinctive industrial heritage', 5900, ['Business', 'Luxury', 'Boutique']],
      ['Netarhat', 'Sunrise Point Forest Road', 'pine ridges, sunrise viewpoints and the stillness of the plateau', 6400, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Hazaribagh', 'Canary Hill Forest Road', 'woodland trails, lake views and a restful highland escape', 5100, ['Hill Resort', 'Boutique', 'Business']],
      ['Dhanbad', 'Maithon Lake Approach', 'lake-country day trips and a comfortable urban base', 4900, ['Business', 'Boutique', 'Luxury']],
    ],
  },
  {
    name: 'Karnataka', code: 'KA', pinPrefix: '56',
    places: [
      ['Bengaluru', 'Vasanth Nagar Garden Road', 'garden-city neighbourhoods, contemporary dining and shaded avenues', 7800, ['Luxury', 'Boutique', 'Business']],
      ['Mysuru', 'Nazarbad Palace Road', 'royal boulevards, silk markets and the city’s celebrated palace quarter', 6200, ['Heritage', 'Boutique', 'Business']],
      ['Mangaluru', 'Panambur Coast Road', 'Arabian Sea breezes, coastal cuisine and a relaxed port-city spirit', 5900, ['Beach Resort', 'Business', 'Boutique']],
      ['Udupi', 'Malpe Harbour Road', 'temple-town traditions, coconut groves and nearby island beaches', 5600, ['Heritage', 'Beach Resort', 'Boutique']],
      ['Coorg', 'Madikeri Coffee Estate Road', 'coffee plantations, rain-washed hills and spice-scented forest paths', 8900, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Chikkamagaluru', 'Mullayanagiri Estate Road', 'coffee-country slopes, misty peaks and winding plantation roads', 8500, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Hampi', 'Kamalapura Stone Road', 'granite boulder landscapes, river crossings and ancient ruins', 7600, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Gokarna', 'Kudle Beach Approach', 'quiet coves, laterite headlands and laid-back Konkan evenings', 8200, ['Beach Resort', 'Boutique', 'Hill Resort']],
    ],
  },
  {
    name: 'Kerala', code: 'KL', pinPrefix: '67',
    places: [
      ['Kochi', 'Fort Kochi Harbour Road', 'backwater horizons, spice-lane history and a lively art scene', 6900, ['Boutique', 'Heritage', 'Luxury']],
      ['Munnar', 'Tea Museum Estate Road', 'rolling tea gardens, cool highland air and forested ridges', 8800, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Alleppey', 'Alappuzha Canal Walk', 'palm-lined canals, backwater mornings and the easy pace of the coast', 7900, ['Beach Resort', 'Boutique', 'Heritage']],
      ['Wayanad', 'Vythiri Forest Road', 'rainforest trails, spice gardens and the green folds of the Western Ghats', 8200, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Thiruvananthapuram', 'Kovalam Lighthouse Road', 'coastal promenades, temple heritage and warm southern hospitality', 6600, ['Beach Resort', 'Heritage', 'Business']],
      ['Kozhikode', 'Kappad Coast Road', 'Malabar food traditions, old trading lanes and long beach evenings', 5900, ['Boutique', 'Heritage', 'Business']],
      ['Thekkady', 'Periyar Forest Approach', 'cardamom-scented air, forest walks and a tranquil highland setting', 8500, ['Hill Resort', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'Madhya Pradesh', code: 'MP', pinPrefix: '45',
    places: [
      ['Bhopal', 'Upper Lake Promenade Road', 'lakeside sunsets, old-city food lanes and the ease of a garden capital', 6200, ['Luxury', 'Heritage', 'Business']],
      ['Indore', 'Rajwada Market Road', 'night-market flavours, historic courtyards and lively central streets', 5900, ['Business', 'Boutique', 'Luxury']],
      ['Jabalpur', 'Bhedaghat Marble Road', 'marble gorge landscapes, river excursions and leafy city gardens', 6500, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Khajuraho', 'Temple Heritage Road', 'sculpted temple avenues, quiet orchards and a contemplative pace', 7400, ['Heritage', 'Boutique', 'Luxury']],
      ['Gwalior', 'Fort View Palace Road', 'hilltop fort vistas, music heritage and regal old-town lanes', 6800, ['Heritage', 'Luxury', 'Boutique']],
      ['Orchha', 'Betwa Riverside Road', 'river bends, cenotaph walks and the stillness of a historic town', 7100, ['Heritage', 'Boutique', 'Hill Resort']],
    ],
  },
  {
    name: 'Maharashtra', code: 'MH', pinPrefix: '40',
    places: [
      ['Mumbai', 'Colaba Harbour Road', 'Arabian Sea views, lively art districts and the pulse of the island city', 9800, ['Luxury', 'Boutique', 'Business']],
      ['Pune', 'Koregaon Park Riverside Road', 'tree-lined lanes, independent cafés and a gracious urban rhythm', 6800, ['Business', 'Boutique', 'Luxury']],
      ['Nashik', 'Gangapur Dam Vineyard Road', 'vineyard country, riverfront temples and the light of the Deccan', 7600, ['Heritage', 'Boutique', 'Luxury']],
      ['Nagpur', 'Civil Lines Garden Road', 'central-city gardens, orange markets and a welcoming business hub', 5700, ['Business', 'Luxury', 'Boutique']],
      ['Mahabaleshwar', 'Venna Lake Hill Road', 'strawberry farms, forested plateaus and cool monsoon mist', 8900, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Lonavala', 'Tiger Point Valley Road', 'Sahyadri escarpments, waterfall trails and weekend hill air', 8400, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Aurangabad', 'Bibi Ka Maqbara Heritage Road', 'Deccan architecture, cave-country day trips and old-city craft', 7200, ['Heritage', 'Business', 'Boutique']],
      ['Kolhapur', 'Rankala Lake Road', 'lakeside promenades, regional cuisine and a proud cultural centre', 5500, ['Heritage', 'Business', 'Boutique']],
    ],
  },
  {
    name: 'Manipur', code: 'MN', pinPrefix: '79',
    places: [
      ['Imphal', 'Kangla Fort Heritage Road', 'valley views, lively markets and the calm of the surrounding hills', 5600, ['Boutique', 'Heritage', 'Business']],
      ['Ukhrul', 'Shirui Hills View Road', 'highland meadows, forest walks and broad mountain horizons', 6500, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Bishnupur', 'Loktak Lake Causeway Road', 'wetland light, floating-island landscapes and lakeside village life', 5900, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Churachandpur', 'Tuibuong Hillside Road', 'green ridges, close-knit craft traditions and a gentle hill-town pace', 5100, ['Boutique', 'Hill Resort', 'Business']],
      ['Tamenglong', 'Barak Valley Forest Road', 'forest waterfalls, limestone caves and a remote valley setting', 6200, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Senapati', 'Maram Ridge Road', 'pine-covered slopes, cool air and quiet routes through the highlands', 5700, ['Hill Resort', 'Boutique', 'Heritage']],
    ],
  },
  {
    name: 'Meghalaya', code: 'ML', pinPrefix: '79',
    places: [
      ['Shillong', 'Laitumkhrah Pine Road', 'cloud-soft ridgelines, music cafés and the charm of a hill capital', 7600, ['Boutique', 'Hill Resort', 'Heritage']],
      ['Sohra', 'Cherrapunji Falls View Road', 'waterfall valleys, limestone cliffs and rain-washed Khasi hills', 8400, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Dawki', 'Umngot Riverside Road', 'clear river shallows, forested banks and an unhurried borderland', 6900, ['Hill Resort', 'Boutique', 'Beach Resort']],
      ['Mawlynnong', 'Living Root Bridge Village Road', 'living-root bridges, tended gardens and quiet village paths', 6400, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Jowai', 'Thadlaskein Lake Road', 'limestone plateau scenery, lake-country walks and Pnar hospitality', 5900, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Tura', 'Nokrek Hills Approach', 'Garo Hills forest trails and a warm gateway to the western highlands', 5800, ['Hill Resort', 'Boutique', 'Business']],
    ],
  },
  {
    name: 'Mizoram', code: 'MZ', pinPrefix: '79',
    places: [
      ['Aizawl', 'Durtlang Ridge View Road', 'layered ridge-top neighbourhoods and the lively markets of the capital', 6500, ['Boutique', 'Business', 'Hill Resort']],
      ['Lunglei', 'Zobawk Hillside Road', 'dramatic ridgelines, cool plateau air and long valley views', 5800, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Champhai', 'Rih Dil Valley Road', 'vineyard slopes, open borderland scenery and quiet country lanes', 6200, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Serchhip', 'Vantawng Falls Approach Road', 'waterfall trails, forest edges and the stillness of the hills', 5600, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Kolasib', 'Tlawng River Road', 'river bends, bamboo groves and a restful northern gateway', 4900, ['Boutique', 'Hill Resort', 'Business']],
      ['Reiek', 'Reiek Tlang Nature Road', 'forest paths, traditional village architecture and highland sunsets', 6700, ['Hill Resort', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'Nagaland', code: 'NL', pinPrefix: '79',
    places: [
      ['Kohima', 'Kohima War Cemetery Ridge Road', 'ridge-top views, living heritage and the quiet of the Naga hills', 6900, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Dimapur', 'Green Park Airport Road', 'a welcoming valley base with easy access to local markets', 5200, ['Business', 'Boutique', 'Heritage']],
      ['Mokokchung', 'Town Centre Orchard Road', 'terraced hillsides, Ao craft traditions and cool evenings', 6100, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Mon', 'Longwa Border Ridge Road', 'highland villages, forested ridges and a distinctive Konyak heritage', 7200, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Tuensang', 'Town Ridge View Road', 'mountain market lanes and a calm base among eastern highlands', 5700, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Wokha', 'Doyang Lake Approach Road', 'lake-country views, forested slopes and the orchards of the Lotha hills', 6000, ['Hill Resort', 'Boutique', 'Heritage']],
    ],
  },
  {
    name: 'Odisha', code: 'OD', pinPrefix: '75',
    places: [
      ['Bhubaneswar', 'Old Town Temple Road', 'temple silhouettes, contemporary cafés and a green planned capital', 6500, ['Heritage', 'Business', 'Luxury']],
      ['Puri', 'Swargadwar Beach Approach', 'Bay of Bengal mornings, pilgrim routes and the warmth of coastal Odisha', 7400, ['Beach Resort', 'Heritage', 'Boutique']],
      ['Konark', 'Chandrabhaga Coast Road', 'stone-carved heritage, sea air and broad sands beyond the temple town', 7200, ['Heritage', 'Beach Resort', 'Boutique']],
      ['Cuttack', 'Mahanadi Riverfront Road', 'river-island views, silver filigree lanes and old-city hospitality', 5100, ['Heritage', 'Business', 'Boutique']],
      ['Gopalpur', 'Gopalpur-on-Sea Promenade', 'quiet beaches, casuarina groves and slow mornings by the shore', 8100, ['Beach Resort', 'Boutique', 'Hill Resort']],
      ['Sambalpur', 'Hirakud Dam View Road', 'reservoir horizons, handloom traditions and the broad western plain', 5400, ['Business', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'Punjab', code: 'PB', pinPrefix: '14',
    places: [
      ['Amritsar', 'Rambagh Garden Heritage Road', 'golden-hour walks, Punjabi food streets and a deeply welcoming city', 7800, ['Heritage', 'Luxury', 'Boutique']],
      ['Ludhiana', 'Sarabha Nagar Market Road', 'a lively commercial centre with generous Punjabi hospitality', 6200, ['Business', 'Luxury', 'Boutique']],
      ['Patiala', 'Qila Mubarak Heritage Road', 'courtyards, royal-era avenues and the gracious pace of Malwa', 6900, ['Heritage', 'Boutique', 'Business']],
      ['Jalandhar', 'Model Town Garden Road', 'heritage markets, green neighbourhoods and a relaxed urban stay', 5700, ['Business', 'Boutique', 'Heritage']],
      ['Anandpur Sahib', 'Virasat-e-Khalsa Approach Road', 'foothill scenery, sacred landmarks and a peaceful river valley', 6300, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Bathinda', 'Qila Mubarak Lake Road', 'historic fort walks, lake gardens and the warmth of southern Punjab', 5200, ['Heritage', 'Business', 'Boutique']],
    ],
  },
  {
    name: 'Rajasthan', code: 'RJ', pinPrefix: '30',
    places: [
      ['Jaipur', 'Civil Lines Pink City Road', 'rose-hued facades, craft bazaars and the architectural grace of the old city', 8200, ['Heritage', 'Luxury', 'Boutique']],
      ['Udaipur', 'Lake Pichola Ghat Road', 'lake palaces, narrow ghats and the soft light of the Aravalli hills', 9900, ['Heritage', 'Luxury', 'Boutique']],
      ['Jodhpur', 'Mehrangarh Fort View Road', 'indigo lanes, sandstone havelis and the dramatic edge of the Thar', 8400, ['Heritage', 'Boutique', 'Luxury']],
      ['Jaisalmer', 'Gadisar Lake Desert Road', 'golden fort walls, desert evenings and hand-carved sandstone details', 9300, ['Heritage', 'Hill Resort', 'Luxury']],
      ['Pushkar', 'Brahma Temple Lake Road', 'sacred lake steps, quiet bazaars and a gentle desert-town rhythm', 6900, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Ajmer', 'Ana Sagar Lake Road', 'lakefront walks, Sufi heritage and the bustle of an old trading town', 5900, ['Heritage', 'Business', 'Boutique']],
      ['Mount Abu', 'Nakki Lake Hill Road', 'cool hill air, forested paths and sunset views above the plains', 8700, ['Hill Resort', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'Sikkim', code: 'SK', pinPrefix: '73',
    places: [
      ['Gangtok', 'MG Marg Ridge Road', 'mountain panoramas, monastery paths and the easy charm of a hill capital', 8200, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Pelling', 'Pemayangtse Monastery View Road', 'Kanchenjunga horizons, forest trails and peaceful highland air', 8700, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Lachung', 'Yumthang Valley Approach Road', 'alpine river valleys, rhododendron slopes and crisp mountain mornings', 9600, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Namchi', 'Samdruptse Hill Road', 'wide southern Sikkim views and quiet monastery gardens', 7000, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Ravangla', 'Buddha Park Ridge Road', 'tea gardens, forest edges and a still, high mountain setting', 7600, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Yuksom', 'Dubdi Monastery Forest Road', 'old trailheads, dense woodland and a deep sense of mountain history', 8100, ['Heritage', 'Hill Resort', 'Boutique']],
    ],
  },
  {
    name: 'Tamil Nadu', code: 'TN', pinPrefix: '60',
    places: [
      ['Chennai', 'Santhome Coast Road', 'Bay of Bengal breezes, temple heritage and the energy of a coastal capital', 7900, ['Luxury', 'Business', 'Boutique']],
      ['Ooty', 'Fern Hill Garden Road', 'blue hills, tea slopes and the cool stillness of the Nilgiris', 8400, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Madurai', 'Meenakshi Temple Heritage Road', 'temple towers, jasmine markets and the rich food culture of the south', 6200, ['Heritage', 'Business', 'Boutique']],
      ['Kodaikanal', 'Coaker’s Walk Lake Road', 'pine trails, misty valleys and the quiet of a hill-country morning', 8600, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Thanjavur', 'Brihadeeswarar Temple Road', 'Chola-era artistry, rice-country views and a gracious old-town centre', 6300, ['Heritage', 'Boutique', 'Business']],
      ['Coimbatore', 'Race Course Garden Road', 'foothill air, textile-city heritage and relaxed neighbourhood dining', 5900, ['Business', 'Luxury', 'Boutique']],
      ['Rameswaram', 'Pamban Coast Approach Road', 'island sea air, pilgrimage routes and long coastal horizons', 7300, ['Heritage', 'Beach Resort', 'Boutique']],
    ],
  },
  {
    name: 'Telangana', code: 'TS', pinPrefix: '50',
    places: [
      ['Hyderabad', 'Banjara Hills Deccan Road', 'Deccan history, Irani café culture and the hum of a modern metropolis', 7900, ['Luxury', 'Business', 'Heritage']],
      ['Warangal', 'Thousand Pillar Temple Road', 'Kakatiya stonework, lake promenades and a calm heritage quarter', 5700, ['Heritage', 'Boutique', 'Business']],
      ['Karimnagar', 'Lower Manair Lake Road', 'reservoir views, craft traditions and the open Deccan landscape', 5200, ['Business', 'Heritage', 'Boutique']],
      ['Nizamabad', 'Pocharam Lake Approach Road', 'lake-country birdlife, green plains and quiet city gardens', 4900, ['Boutique', 'Business', 'Heritage']],
      ['Khammam', 'Munneru Riverside Road', 'riverbank evenings and a friendly base among Telangana’s eastern hills', 5100, ['Business', 'Boutique', 'Hill Resort']],
      ['Bhadrachalam', 'Godavari Temple Ghat Road', 'Godavari river rituals, forested banks and devotional heritage', 6200, ['Heritage', 'Boutique', 'Hill Resort']],
    ],
  },
  {
    name: 'Tripura', code: 'TR', pinPrefix: '79',
    places: [
      ['Agartala', 'Ujjayanta Palace Garden Road', 'palace gardens, bamboo craft and the welcoming pace of the capital', 5800, ['Heritage', 'Business', 'Boutique']],
      ['Udaipur', 'Tripura Sundari Lake Road', 'temple lakes, old palace traces and green southern Tripura', 6200, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Neermahal', 'Rudrasagar Lake Causeway', 'lake reflections, palace architecture and slow waterside evenings', 7000, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Jampui Hills', 'Betlingchhip Ridge Road', 'orange orchards, highland cloudscapes and a quiet hilltop retreat', 7500, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Kamalasagar', 'Kamalasagar Lake Road', 'borderland lake views, temple courtyards and peaceful village paths', 5100, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Ambassa', 'Longtharai Forest Road', 'rolling uplands, bamboo groves and a calm base in the north', 5400, ['Hill Resort', 'Boutique', 'Business']],
    ],
  },
  {
    name: 'Uttar Pradesh', code: 'UP', pinPrefix: '20',
    places: [
      ['Lucknow', 'Hazratganj Nawabi Road', 'Nawabi courtyards, kebab lanes and the gracious rhythm of Awadh', 7600, ['Heritage', 'Luxury', 'Business']],
      ['Varanasi', 'Assi Ghat Riverside Road', 'Ganga dawns, old-city alleys and the living traditions of the ghats', 8500, ['Heritage', 'Boutique', 'Luxury']],
      ['Agra', 'Taj Nature Walk Road', 'Mughal gardens, marble craft and river-side heritage walks', 7900, ['Heritage', 'Luxury', 'Business']],
      ['Prayagraj', 'Civil Lines Sangam Road', 'river confluences, colonial avenues and the storied old quarter', 5900, ['Heritage', 'Business', 'Boutique']],
      ['Mathura', 'Vishram Ghat Heritage Road', 'temple lanes, river rituals and the warm spirit of Braj', 5700, ['Heritage', 'Boutique', 'Business']],
      ['Ayodhya', 'Saryu Riverfront Road', 'riverfront promenades, sacred architecture and a reflective city pace', 7200, ['Heritage', 'Boutique', 'Business']],
      ['Jhansi', 'Rani Mahal Fort Road', 'Bundelkhand stonework, fort walks and open plateau scenery', 5400, ['Heritage', 'Business', 'Boutique']],
    ],
  },
  {
    name: 'Uttarakhand', code: 'UK', pinPrefix: '24',
    places: [
      ['Dehradun', 'Rajpur Road Forest Edge', 'sal forests, foothill breezes and the easy rhythm of the Doon Valley', 6900, ['Boutique', 'Business', 'Hill Resort']],
      ['Rishikesh', 'Tapovan Ganga View Road', 'riverbank mornings, yoga gardens and the sound of the Ganga', 8200, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Nainital', 'Mall Road Lake View', 'lake reflections, cedar slopes and the calm of a Kumaon hill town', 9000, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Mussoorie', 'Landour Ridge Walk Road', 'cloud-wrapped ridges, old promenades and long valley views', 9400, ['Hill Resort', 'Heritage', 'Luxury']],
      ['Auli', 'Joshimath Meadow Approach', 'high Himalayan meadows, crisp air and expansive snowline scenery', 10800, ['Hill Resort', 'Boutique', 'Luxury']],
      ['Almora', 'Bright End Corner Ridge Road', 'Kumaoni craft, pine-covered ridges and quiet mountain horizons', 7200, ['Heritage', 'Hill Resort', 'Boutique']],
      ['Kausani', 'Anasakti Ashram Valley Road', 'tea gardens, sunrise peaks and a serene Kumaon landscape', 7700, ['Hill Resort', 'Heritage', 'Boutique']],
    ],
  },
  {
    name: 'West Bengal', code: 'WB', pinPrefix: '70',
    places: [
      ['Kolkata', 'Park Street Heritage Road', 'grand civic avenues, bookshops and the layered culture of the city', 7600, ['Heritage', 'Luxury', 'Business']],
      ['Darjeeling', 'Chowrasta Tea Garden Road', 'tea-estate mornings, toy-train heritage and far Himalayan views', 9000, ['Hill Resort', 'Heritage', 'Boutique']],
      ['Kalimpong', 'Deolo Hill View Road', 'orchards, monastery gardens and a gentle eastern Himalayan outlook', 7900, ['Hill Resort', 'Boutique', 'Heritage']],
      ['Siliguri', 'Mahananda Forest Approach', 'tea-country edges, forest trails and a convenient foothill base', 5600, ['Business', 'Boutique', 'Hill Resort']],
      ['Digha', 'New Digha Sea Road', 'open Bay of Bengal beaches and the relaxed rhythm of a seaside town', 7200, ['Beach Resort', 'Boutique', 'Heritage']],
      ['Shantiniketan', 'Amar Kutir Art Road', 'red-earth lanes, open-air learning and the creative legacy of Bolpur', 6900, ['Heritage', 'Boutique', 'Hill Resort']],
      ['Murshidabad', 'Hazarduari Palace Riverside Road', 'riverfront palaces, silk weaving and the history of Bengal', 6500, ['Heritage', 'Boutique', 'Business']],
    ],
  },
]

const demoPropertyNames = [
  'Rainshadow House',
  'Sandalwood Courtyard',
  'Copperleaf Retreat',
  'Amber Arch Residency',
  'Riverstone Lodge',
  'Fern & Fig Pavilion',
  'Blue Heron Hideaway',
  'The Quiet Banyan',
  'Monsoon Courtyard',
  'Moonstone Terrace',
  'Marigold Bungalow',
  'Silverpine Retreat',
  'Wild Fig House',
  'Stone & Silk Lodge',
  'Jasmine Gate Residency',
  'Cloudline Pavilion',
  'Mango Grove Courtyard',
  'Ivory Lantern House',
  'Peppervine Retreat',
  'Cedar & Clay Lodge',
  'The Open Verandah',
  'Golden Hour Stay',
  'Bamboo & Brook House',
  'Palash Grove Retreat',
  'The Lotus Window',
  'The Long View Lodge',
  'Teakwood Terrace',
  'Hillshade Courtyard',
  'Saltwind Residency',
  'Dawn Chorus House',
]

const descriptionPatterns = [
  (hotel, place) => `${hotel.name} is a demo ${categoryDescriptions[hotel.category]} in ${hotel.city}, shaped by ${place.setting} and made for a slower kind of stay.`,
  (hotel, place) => `Set near ${place.setting} in ${hotel.city}, this illustrative ${categoryDescriptions[hotel.category]} pairs local character with thoughtful everyday comforts.`,
  (hotel, place) => `A sample stay inspired by ${place.setting}, ${hotel.name} offers an unhurried base for discovering ${hotel.city} and its surroundings.`,
  (hotel, place) => `In ${hotel.city}, this fictional ${categoryDescriptions[hotel.category]} brings together ${place.setting}, regional flavours and quietly comfortable rooms.`,
  (hotel, place) => `${hotel.name} is an illustrative retreat for exploring ${place.setting}, with warm hospitality and a relaxed sense of place.`,
  (hotel, place) => `Designed as a demo listing, this ${categoryDescriptions[hotel.category]} sets a calm pace close to ${place.setting} in ${hotel.city}.`,
  (hotel, place) => `A considered sample address in ${hotel.city}, with ${place.setting} close by and welcoming spaces to return to.`,
  (hotel, place) => `This fictional ${categoryDescriptions[hotel.category]} takes its cues from ${place.setting}, pairing regional details with easygoing comfort.`,
  (hotel, place) => `For a slower ${hotel.city} escape, this demo stay brings together ${place.setting}, attentive touches and restful rooms.`,
  (hotel, place) => `${hotel.name} is a sample of the ${hotel.city} stay: grounded in ${place.setting} and imagined for memorable local journeys.`,
]

const categoryPriceFactors = {
  Luxury: 2.15,
  Boutique: 1.28,
  Business: 1.12,
  Budget: 0.72,
  Family: 1.06,
  'Beach Resort': 1.68,
  Heritage: 1.55,
  'Hill Resort': 1.6,
}

const categoryStars = {
  Luxury: [4, 5],
  Boutique: [3, 4, 5],
  Business: [3, 4],
  Budget: [2, 3],
  Family: [3, 4],
  'Beach Resort': [3, 4, 5],
  Heritage: [3, 4, 5],
  'Hill Resort': [3, 4, 5],
}

const categoryDescriptions = {
  Luxury: 'luxury hotel',
  Boutique: 'boutique hotel',
  Business: 'business hotel',
  Budget: 'budget-friendly hotel',
  Family: 'family hotel',
  'Beach Resort': 'beach resort',
  Heritage: 'heritage stay',
  'Hill Resort': 'hill retreat',
}

const categoryAmenities = {
  Luxury: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning', 'Spa', 'Fitness Centre', 'Room Service', 'Airport Transfer'],
  Boutique: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning', 'Room Service'],
  Business: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning', 'Fitness Centre', 'Room Service'],
  Budget: ['Wi-Fi', 'Breakfast', 'Parking', 'Air Conditioning'],
  Family: ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning', 'Room Service'],
  'Beach Resort': ['Wi-Fi', 'Swimming Pool', 'Restaurant', 'Breakfast', 'Parking', 'Spa', 'Room Service', 'Airport Transfer'],
  Heritage: ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Air Conditioning', 'Spa', 'Room Service'],
  'Hill Resort': ['Wi-Fi', 'Restaurant', 'Breakfast', 'Parking', 'Spa', 'Room Service', 'Airport Transfer'],
}

const roomNames = {
  Luxury: ['Deluxe King Room', 'Premier Suite', 'Signature Suite', 'Grand Room'],
  Boutique: ['Courtyard Room', 'Garden Room', 'Terrace Suite', 'Classic Room'],
  Business: ['Executive Room', 'Business Studio', 'Club Room', 'Workstay Suite'],
  Budget: ['Standard Room', 'Compact Double Room', 'Twin Room', 'Family Room'],
  Family: ['Family Room', 'Garden Room', 'Connecting Room', 'Family Suite'],
  'Beach Resort': ['Coastal Room', 'Garden Casita', 'Sea-view Suite', 'Pool Villa'],
  Heritage: ['Heritage Room', 'Courtyard Suite', 'Grand Haveli Room', 'Garden Pavilion'],
  'Hill Resort': ['Valley Room', 'Forest Cottage', 'Mountain Suite', 'Fireplace Room'],
}

const propertyPhotoRoles = [
  { role: 'lobby', pattern: /\b(lobby|reception|atrium|lounge)\b/i },
  { role: 'pool', pattern: /\b(pool|swimming)\b/i },
  { role: 'restaurant', pattern: /\b(restaurant|dining|cafe|bar)\b/i },
  { role: 'propertyFacilities', pattern: /\b(garden|courtyard|terrace|spa|gym|fitness|facility)\b/i },
]

const propertyPhotoRoleLabels = {
  exterior: 'hotel exterior',
  lobby: 'hotel lobby',
  pool: 'hotel swimming pool',
  restaurant: 'hotel restaurant',
  propertyFacilities: 'hotel property facility',
}

function getPropertyPhotoRole(photo) {
  const title = photo.title ?? ''
  return propertyPhotoRoles.find(({ pattern }) => pattern.test(title))?.role ?? 'exterior'
}

function createHotelImageCollections(hotel) {
  const photoIndex = categoryPhotoIndexes[hotel.category]
  const curatedPhotoIds = HOTEL_PROPERTY_PHOTO_IDS[hotel.category] ?? []
  const primaryPhotoId = curatedPhotoIds[photoIndex]
  const supplementaryPhoto = primaryPhotoId
    ? null
    : WIKIMEDIA_HOTEL_PHOTOS[hotel.category]?.[photoIndex - curatedPhotoIds.length]
  const secondaryPhoto = WIKIMEDIA_HOTEL_PHOTOS[hotel.category]?.[
    supplementalPrimaryCounts[hotel.category] + photoIndex
  ]
  if (!primaryPhotoId && !supplementaryPhoto) {
    throw new Error(`Missing unique sample hotel photograph for ${hotel.category}: ${hotel.id}`)
  }
  categoryPhotoIndexes[hotel.category] += 1
  const hotelImages = {
    primary: primaryPhotoId ? unsplashPhoto(primaryPhotoId) : supplementaryPhoto.url,
    exterior: [],
    lobby: [],
    pool: [],
    restaurant: [],
    propertyFacilities: [],
  }
  const hotelImageSources = {
    primary: supplementaryPhoto,
  }
  const hotelImageLabels = {
    primary: supplementaryPhoto
      ? propertyPhotoRoleLabels[getPropertyPhotoRole(supplementaryPhoto)]
      : propertyPhotoRoleLabels.exterior,
  }
  if (secondaryPhoto) {
    const secondaryRole = getPropertyPhotoRole(secondaryPhoto)
    hotelImages[secondaryRole].push(secondaryPhoto.url)
    hotelImageSources[secondaryRole] = [secondaryPhoto]
    hotelImageLabels[secondaryRole] = propertyPhotoRoleLabels[secondaryRole]
  }
  const roomImages = Object.fromEntries(Object.entries(HOTEL_ROOM_PHOTO_IDS).map(([roomType, imageIds]) => [
    roomType,
    imageIds.map((imageId) => unsplashPhoto(imageId)),
  ]))

  return {
    ...hotel,
    isSampleListing: true,
    sampleListingLabel: 'Sample listing',
    primaryPhotoSource: supplementaryPhoto,
    hotelImageSources,
    hotelImageLabels,
    hotelImages,
    roomImages,
    photos: [hotelImages.primary],
  }
}

const sampleAvailability = {
  status: 'Illustrative sample',
  isLive: false,
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const existingIds = new Set(foundingSampleHotels.map((hotel) => hotel.id))
const existingNames = new Set(foundingSampleHotels.map((hotel) => hotel.name.toLocaleLowerCase()))

function createRegionalSample(region, regionIndex, place, placeIndex, ordinal, categoryOrdinal) {
  const category = categoryOrdinal < 2
    ? 'Budget'
    : categoryOrdinal < 4
      ? 'Family'
      : place.categories[(categoryOrdinal - 4 + regionIndex + placeIndex) % place.categories.length]
  const nameIndex = (ordinal + placeIndex * 3 + regionIndex * 7) % demoPropertyNames.length
  let name = `${demoPropertyNames[nameIndex]} — ${place.city}`
  if (existingNames.has(name.toLocaleLowerCase())) name = `${name} ${region.name}`
  existingNames.add(name.toLocaleLowerCase())

  const id = `sample-${region.code.toLowerCase()}-${slugify(place.city)}-${String(ordinal + 1).padStart(2, '0')}`
  if (existingIds.has(id)) throw new Error(`Duplicate hotel id generated: ${id}`)
  existingIds.add(id)

  const starsAvailable = categoryStars[category]
  const stars = starsAvailable[(ordinal + placeIndex + regionIndex) % starsAvailable.length]
  const scoreTenths = 41 + ((regionIndex * 5 + placeIndex * 3 + ordinal * 2) % 9)
  const priceVariation = [0.92, 1.06, 1.22, 1.38, 1.62][ordinal % 5]
  const priceINR = Math.round((place.basePrice * categoryPriceFactors[category] * priceVariation) / 100) * 100
  const amenityChoices = categoryAmenities[category]
  const amenities = amenityChoices.filter((_, amenityIndex) => (
    (amenityIndex + ordinal + placeIndex) % 4 !== 0
  ))
  const rooms = roomNames[category]
  const firstRoomIndex = (ordinal + placeIndex) % rooms.length
  const pinTail = String(101 + ((regionIndex * 173 + placeIndex * 89 + ordinal * 37) % 9898)).padStart(4, '0')
  const number = 11 + regionIndex * 19 + placeIndex * 23 + ordinal * 7
  const hotel = {
    id,
    name,
    city: place.city,
    state: region.name,
    address: `${number}, ${place.locality}, ${place.city}, ${region.name} ${region.pinPrefix}${pinTail}`,
    description: '',
    category,
    stars,
    guestScore: Number((scoreTenths / 10).toFixed(1)),
    reviewCount: 24 + ((regionIndex * 97 + placeIndex * 41 + ordinal * 53) % 870),
    priceINR,
    amenities,
    roomCategories: [rooms[firstRoomIndex], rooms[(firstRoomIndex + 2) % rooms.length]],
    maxGuests: 2 + ((ordinal + placeIndex) % 5),
    featured: (ordinal + placeIndex * 2 + regionIndex) % 7 === 0,
    availability: sampleAvailability,
  }
  const descriptionPattern = descriptionPatterns[(regionIndex + placeIndex + ordinal) % descriptionPatterns.length]
  hotel.description = descriptionPattern(hotel, place)
  existingNames.add(hotel.name.toLocaleLowerCase())

  return hotel
}

const categoryPhotoIndexes = Object.fromEntries(
  HOTEL_CATEGORIES.map(({ value }) => [value, 0]),
)

const regionalSampleHotels = destinationRegions.flatMap((region, regionIndex) => {
  return region.places.flatMap((placeData, placeIndex) => {
    const place = {
      city: placeData[0],
      locality: placeData[1],
      setting: placeData[2],
      basePrice: placeData[3],
      categories: placeData[4],
    }
    const foundingCount = foundingSampleHotels.filter(
      (hotel) => hotel.state === region.name && hotel.city === place.city,
    ).length
    return Array.from({ length: Math.max(0, 20 - foundingCount) }, (_, index) => (
      createRegionalSample(region, regionIndex, place, placeIndex, foundingCount + index, index)
    ))
  })
})

const delhiRegion = {
  name: 'Delhi',
  code: 'DL',
  pinPrefix: '11',
}
const delhiFoundingCount = foundingSampleHotels.filter(
  (hotel) => hotel.state === delhiRegion.name && hotel.city === delhiRegion.name,
).length
const delhiSampleHotels = Array.from({ length: Math.max(0, 20 - delhiFoundingCount) }, (_, index) => (
  createRegionalSample(delhiRegion, destinationRegions.length, {
    city: 'Delhi',
    locality: 'Aerocity and central New Delhi',
    setting: 'heritage avenues, diplomatic gardens and the energy of the capital',
    basePrice: 9200,
    categories: ['Luxury', 'Business', 'Heritage', 'Boutique'],
  }, 0, delhiFoundingCount + index, index)
))

const hotelRecords = [
  ...foundingSampleHotels,
  ...regionalSampleHotels,
  ...delhiSampleHotels,
]
const categoryHotelCounts = Object.fromEntries(HOTEL_CATEGORIES.map(({ value }) => [
  value,
  hotelRecords.filter((hotel) => hotel.category === value).length,
]))
const supplementalPrimaryCounts = Object.fromEntries(HOTEL_CATEGORIES.map(({ value }) => [
  value,
  Math.max(0, categoryHotelCounts[value] - (HOTEL_PROPERTY_PHOTO_IDS[value]?.length ?? 0)),
]))
export const hotels = hotelRecords.map(createHotelImageCollections)
export const states = destinationRegions.map((region) => region.name)
export const hotelRegions = [
  ...states,
  ...new Set(hotels.map((hotel) => hotel.state).filter((region) => !states.includes(region))),
]
export const citiesByState = Object.fromEntries(hotelRegions.map((state) => [
  state,
  [...new Set(hotels.filter((hotel) => hotel.state === state).map((hotel) => hotel.city))].sort(),
]))
export const cities = [...new Set(hotels.map((hotel) => hotel.city))].sort()
export const hotelCountsByState = Object.fromEntries(states.map((state) => [
  state,
  hotels.filter((hotel) => hotel.state === state).length,
]))
const supportedDestinations = new Set([
  ...destinationRegions.flatMap((region) => region.places.map((place) => `${region.name}|${place[0]}`)),
  `${delhiRegion.name}|Delhi`,
  ...hotels.map((hotel) => `${hotel.state}|${hotel.city}`),
])
export const hotelCountsByDestination = Object.fromEntries(
  [...supportedDestinations].map((destination) => [
    destination,
    hotels.filter((hotel) => `${hotel.state}|${hotel.city}` === destination).length,
  ]),
)
export const hotelCountsByCategory = categoryHotelCounts

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
