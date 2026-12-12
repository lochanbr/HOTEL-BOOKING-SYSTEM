export const destinations = [
  {
    name: 'Udaipur',
    country: 'India',
    stays: '28 exceptional stays',
    image: 'photo-1590050752117-238cb0fb12b1',
    alt: 'Heritage palace overlooking the lakes of Udaipur',
  },
  {
    name: 'Amalfi Coast',
    country: 'Italy',
    stays: '36 exceptional stays',
    image: 'photo-1533105079780-92b9be482077',
    alt: 'Colorful cliffside villas along the Amalfi Coast',
  },
  {
    name: 'Kyoto',
    country: 'Japan',
    stays: '19 exceptional stays',
    image: 'photo-1493976040374-85c8e12f0c0e',
    alt: 'Traditional streets and temples in Kyoto',
  },
  {
    name: 'Jaipur',
    country: 'India',
    stays: '24 exceptional stays',
    image: 'photo-1599661046827-dacff0c0f09a',
    alt: 'Pink sandstone architecture in Jaipur',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    stays: '42 exceptional stays',
    image: 'photo-1537996194471-e657df975ab4',
    alt: 'Tropical coastline and temple in Bali',
  },
  {
    name: 'The Maldives',
    country: 'Indian Ocean',
    stays: '17 exceptional stays',
    image: 'photo-1514282401047-d79a71a590e8',
    alt: 'Overwater villas in the Maldives',
  },
]

export const hotels = [
  {
    name: 'The Leela Palace',
    location: 'Udaipur, India',
    rating: '4.98',
    reviews: '328 reviews',
    price: '₹38,500',
    description: 'Lakeside grandeur, with the soul of a royal residence.',
    image: 'photo-1566073771259-6a8506099945',
    alt: 'Grand palace hotel set beside a lake',
    tag: 'GUEST FAVOURITE',
  },
  {
    name: 'Casa Angelina',
    location: 'Amalfi Coast, Italy',
    rating: '4.96',
    reviews: '214 reviews',
    price: '₹52,800',
    description: 'A serene, design-led hideaway above the Mediterranean.',
    image: 'photo-1516483638261-f4dbaf036963',
    alt: 'Pastel coastal village on the Italian Riviera',
    tag: 'RARE FIND',
  },
  {
    name: 'Aman Kyoto',
    location: 'Kyoto, Japan',
    rating: '4.99',
    reviews: '186 reviews',
    price: '₹96,200',
    description: 'An intimate sanctuary tucked into a secret forest garden.',
    image: 'photo-1449158743715-0a90ebb6d2d8',
    alt: 'Quiet Japanese garden framed by autumn trees',
    tag: 'EDITOR’S PICK',
  },
  {
    name: 'The Oberoi Udaivilas',
    location: 'Udaipur, India',
    rating: '4.97',
    reviews: '402 reviews',
    price: '₹71,000',
    description: 'A lakeside palace where every detail tells a story.',
    image: 'photo-1571896349842-33c89424de2d',
    alt: 'Illuminated luxury resort courtyard at dusk',
    tag: 'SIGNATURE STAY',
  },
]

export const testimonials = [
  {
    quote:
      'Every detail felt considered, from the first recommendation to the quietest morning by the lake. We came home already planning the next one.',
    name: 'Ananya Mehta',
    location: 'Mumbai, India',
    initials: 'AM',
  },
  {
    quote:
      'StayEase understood the kind of trip we wanted before we did. Casa Angelina was every bit as special as the photographs promised.',
    name: 'Oliver Bennett',
    location: 'London, United Kingdom',
    initials: 'OB',
  },
  {
    quote:
      'A wonderfully human way to find somewhere extraordinary. The Kyoto stay was the highlight of our entire trip through Japan.',
    name: 'Sofia Laurent',
    location: 'Paris, France',
    initials: 'SL',
  },
]

export const photoUrl = (photoId, width = 1200) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`
