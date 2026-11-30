export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  occupancy: string;
  priceLabel: string;
  numericTariff: number;
  taxNote: string;
  shortDescription: string;
  fullDescription: string;
  viewType: string;
  mealPlan: string;
  coolingType: string;
  facilities: string[];
  images: string[];
  imagePositions?: string[];
}

export interface AttractionItem {
  id: string;
  name: string;
  category: string;
  location: string;
  distanceNote: string;
  travelTimeNote: string;
  description: string;
  mapsQueryUrl: string;
  image: string;
  objectPosition?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  providerType: 'hotel' | 'third-party';
  providerLabel: string;
  bestTime: string;
  description: string;
  highlights: string[];
  image: string;
  objectPosition?: string;
}

export interface AmenityItem {
  id: string;
  name: string;
  category: 'Core Hotel Facility' | 'Room & Comfort' | 'Guest Support';
  verifiedNote: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Property & Pool' | 'Rooms & Suites' | 'Dining' | 'Rushikonda & Vizag';
  objectPosition?: string;
}

export const SITE_INFO = {
  hotelName: 'SIERA BEACH HOTEL',
  category: 'Resort Hotel',
  googleRating: '4.2',
  googleReviewCountApprox: '1.1K',
  address: 'Beach Rd, near IT SEZ, Pedda Rushikonda, Rushikonda, Andhra Pradesh 530045, India',
  shortLocation: 'Beach Rd, Rushikonda, Visakhapatnam',
  mapsUrl: 'https://share.google/ivoCsYhwnNSE02T8T',
  frontDeskDisplay: '+91 02269711843',
  frontDeskTel: 'tel:+9102269711843',
  email: 'support.reservation.desk@gmail.com',
  emailHref: 'mailto:support.reservation.desk@gmail.com',
  whatsappDisplayLabel: 'WhatsApp Booking',
  // Domain placeholder used for canonical links & sitemap when not on live custom domain
  canonicalDomainPlaceholder: 'https://[DOMAIN_PLACEHOLDER]',
  // Official room tariff source reference
  roomSourceUrl: 'https://room-category-price-list.lovable.app/',
} as const;

export const RESERVATION_GUIDELINES = [
  'Booking will not be confirmed without advance payment.',
  'Same-day room availability cannot be guaranteed.',
] as const;

export const HERO_IMAGE = '/src/assets/images/hero_siera_coastal_resort_1796015572135.jpg';
export const RUSHIKONDA_IMAGE = '/src/assets/images/rushikonda_beach_coastline_1796015572637.jpg';
export const POOL_IMAGE = '/src/assets/images/resort_pool_courtyard_1796015572473.jpg';
export const DINING_IMAGE = '/src/assets/images/coastal_dining_breakfast_1796015573220.jpg';
export const THOTLAKONDA_IMAGE = '/src/assets/images/thotlakonda_heritage_view_1796015573818.jpg';
export const VIZAG_COAST_IMAGE = '/src/assets/images/vizag_coastal_drive_1796015575030.jpg';
// Authentic uploaded SIERA BEACH HOTEL & Rushikonda photos
export const HOTEL_EXTERIOR_IMAGE = '/assets/aistudio/IMG_d5cb59dc-e965-4022-b85a-5566b93c3ba6_9232b378.jpg';
export const HOTEL_ENTRANCE_IMAGE = '/assets/aistudio/IMG_cd9443c4-8b69-4fee-a904-8b116ea5d4db_2df643c8.webp';
export const ROOFTOP_HORIZON_IMAGE = '/assets/aistudio/IMG_675bd012-7424-4ae7-aafc-7c4634b33202_8177122e.webp';
export const BALCONY_OCEAN_VIEW_IMAGE = '/assets/aistudio/IMG_60e43958-539f-478a-884c-323f573b0517_2acb8948.webp';
export const COASTAL_ROAD_VIEW_IMAGE = '/assets/aistudio/IMG_3054df1f-00b6-4418-8c6a-4ddfdb13182b_4a84a977.webp';
export const KING_SUITE_DECOR_IMAGE = '/assets/aistudio/IMG_8b375afa-ed55-4f73-aed7-65e09188408e_8a92dc02.webp';
export const CELEBRATION_ROOM_IMAGE = '/assets/aistudio/IMG_ab387938-3b86-4428-bcc4-f8d97b1191b4_101abe44.webp';
export const OCEAN_ROOM_IMAGE = '/assets/aistudio/IMG_fc260856-d89d-4ed9-a1b8-3df99ed2a1ba_c5ef99c2.jpg';
export const BALCONY_BREAKFAST_IMAGE = '/assets/aistudio/IMG_d98292b4-c184-4823-8528-173dea3337e9_e7f7766c.webp';
export const RUSHIKONDA_SHORE_IMAGE = '/assets/aistudio/IMG_d5536351-332c-4e23-9f23-ea539fe70925_a6c4a383.webp';
export const KAILASAGIRI_IMAGE = '/src/assets/images/attr_kailasagiri_hilltop_1796016610747.jpg';
export const SUBMARINE_MUSEUM_IMAGE = '/src/assets/images/attr_submarine_rk_beach_1796016611048.jpg';
export const SANCTUARY_FOREST_IMAGE = '/src/assets/images/attr_zoo_sanctuary_1796016611510.jpg';
export const COASTAL_TEMPLE_IMAGE = '/src/assets/images/attr_iskcon_temple_1796016612599.jpg';

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'non-ac-room',
    slug: 'non-ac-room',
    name: 'Non-AC Room',
    occupancy: '2 Adults',
    priceLabel: '₹5,000/ night',
    numericTariff: 5000,
    taxNote: 'Published tariff as listed',
    shortDescription:
      'Comfortable coastal stay for 2 adults with ceiling fan ventilation, complimentary breakfast, Wi-Fi, LED/Smart TV, and attached bathroom.',
    fullDescription:
      'Designed for couples or solo coastal travellers seeking a straightforward, comfortable base in Rushikonda. The Non-AC Room accommodates up to 2 Adults and pairs natural ceiling fan airflow with daily breakfast, free Wi-Fi, an LED / Smart TV, and a private attached bathroom.',
    viewType: 'Property Courtyard',
    mealPlan: 'Breakfast Included',
    coolingType: 'Ceiling Fan',
    facilities: ['Breakfast', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', '2 Adults', 'Ceiling Fan'],
    images: ['/images/rooms/nonac-1.jpg', '/images/rooms/nonac-2.jpg', '/images/rooms/nonac-3.jpg'],
    imagePositions: ['object-[50%_72%]', 'object-[50%_68%]', 'object-[50%_58%]'],
  },
  {
    id: 'ac-deluxe-room',
    slug: 'ac-deluxe-room',
    name: 'AC Deluxe Room',
    occupancy: '2 Pax',
    priceLabel: '₹7,500 + Tax/ night',
    numericTariff: 7500,
    taxNote: '+ Applicable Taxes',
    shortDescription:
      'Air-conditioned room for 2 guests featuring window views, complimentary breakfast, free Wi-Fi, LED/Smart TV, and attached bathroom.',
    fullDescription:
      'Ideal for leisure visitors and IT SEZ business travellers in Rushikonda, the AC Deluxe Room accommodates 2 Pax in climate-controlled comfort. Includes a bright window view, complimentary morning breakfast, free Wi-Fi, LED / Smart TV, and an attached bathroom.',
    viewType: 'Window View',
    mealPlan: 'Breakfast Included',
    coolingType: 'Air Conditioning',
    facilities: ['Breakfast', 'Window View', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Air Conditioning'],
    images: ['/images/rooms/deluxe-1.jpg', '/images/rooms/deluxe-2.jpg', '/images/rooms/deluxe-3.jpg'],
  },
  {
    id: 'ac-double-room',
    slug: 'ac-double-room',
    name: 'AC Double Room',
    occupancy: '2–3 Pax',
    priceLabel: '₹8,500 + Tax/ night',
    numericTariff: 8500,
    taxNote: '+ Applicable Taxes',
    shortDescription:
      'Spacious air-conditioned accommodation for 2–3 guests with valley views, breakfast & lunch included, free Wi-Fi, and Smart TV.',
    fullDescription:
      'Tailored for small families or friends exploring Visakhapatnam, the AC Double Room accommodates 2–3 Pax and features scenic valley views. Stays include both breakfast and lunch, air conditioning, free Wi-Fi, LED / Smart TV, and a private attached bathroom.',
    viewType: 'Valley View',
    mealPlan: 'Breakfast & Lunch Included',
    coolingType: 'Air Conditioning',
    facilities: ['Breakfast & Lunch', 'Valley View', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Air Conditioning'],
    images: ['/images/rooms/double-1.jpg', '/images/rooms/double-2.jpg', '/images/rooms/double-3.jpg'],
  },
  {
    id: 'ac-family-room',
    slug: 'ac-family-room',
    name: 'AC Family Room',
    occupancy: '3 Pax',
    priceLabel: '₹10,000 + Tax/ night',
    numericTariff: 10000,
    taxNote: '+ Applicable Taxes',
    shortDescription:
      'Family-ready air-conditioned room for 3 guests with mountain views, breakfast & lunch, free Wi-Fi, Smart TV, and attached bathroom.',
    fullDescription:
      'Crafted for relaxed family holidays along the Rushikonda coastline, the AC Family Room hosts 3 Pax with soothing mountain views. Guests enjoy air conditioning, included breakfast and lunch, free Wi-Fi, an LED / Smart TV, and an attached bathroom.',
    viewType: 'Mountain View',
    mealPlan: 'Breakfast & Lunch Included',
    coolingType: 'Air Conditioning',
    facilities: ['Breakfast & Lunch', 'Mountain View', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Air Conditioning'],
    images: ['/images/rooms/family-1.jpg', '/images/rooms/family-2.jpg', '/images/rooms/family-3.jpg'],
  },
  {
    id: 'ac-suites-room',
    slug: 'ac-suites-room',
    name: 'AC Suites Room',
    occupancy: '2–3 Pax',
    priceLabel: '₹20,000/ night',
    numericTariff: 20000,
    taxNote: 'Published tariff as listed',
    shortDescription:
      'Private cottage suite for 2–3 guests with balcony view and full-board dining (breakfast, lunch & dinner), Wi-Fi, and Smart TV.',
    fullDescription:
      'Offering enhanced privacy and resort living, the AC Suites Room is a Private Cottage accommodation for 2–3 Pax with a breezy balcony view. All three daily meals—Breakfast, Lunch & Dinner—are included alongside free Wi-Fi, LED / Smart TV, and an attached bathroom.',
    viewType: 'Balcony View · Private Cottage',
    mealPlan: 'Breakfast, Lunch & Dinner Included',
    coolingType: 'Air Conditioning',
    facilities: ['Private Cottage', 'Balcony View', 'Breakfast, Lunch & Dinner', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom'],
    images: ['/images/rooms/suite-1.jpg', '/images/rooms/suite-2.jpg', '/images/rooms/suite-3.jpg'],
  },
  {
    id: 'ac-suites-loft-room',
    slug: 'ac-suites-loft-room',
    name: 'AC Suites Loft Room',
    occupancy: 'Premium Suite',
    priceLabel: '₹25,000 + Tax/ night',
    numericTariff: 25000,
    taxNote: '+ Applicable Taxes',
    shortDescription:
      'Flagship premium private cottage featuring a private swimming pool, 2 king-size beds, bathtub, Wi-Fi, and all-meals dining.',
    fullDescription:
      'Our flagship retreat at SIERA BEACH HOTEL. The AC Suites Loft Room is a Premium Private Cottage appointed with 2 King Size Beds, a Private Swimming Pool, and an in-suite bathtub. Includes Breakfast, Lunch & Dinner as well as complimentary Wi-Fi for a complete coastal getaway.',
    viewType: 'Premium Private Cottage',
    mealPlan: 'Breakfast, Lunch & Dinner Included',
    coolingType: 'Air Conditioning',
    facilities: [
      'Breakfast, Lunch & Dinner',
      'Premium Private Cottage',
      'Private Swimming Pool',
      'Free Wi-Fi',
      'Bathtub',
      '2 King Size Beds',
    ],
    images: [
      '/images/rooms/loft-1.jpg',
      '/images/rooms/loft-2.jpg',
      '/images/rooms/loft-3.jpg',
      '/images/rooms/loft-4.jpg',
      '/images/rooms/loft-5.jpg',
    ],
  },
];

export const VERIFIED_AMENITIES: AmenityItem[] = [
  {
    id: 'swimming-pool',
    name: 'Outdoor Swimming Pool',
    category: 'Core Hotel Facility',
    verifiedNote: 'Listed hotel facility (private pool also included in AC Suites Loft Room)',
    description:
      'Unwind beside the resort outdoor swimming pool after morning beach walks or sightseeing along Visakhapatnam’s scenic coast.',
  },
  {
    id: 'free-parking',
    name: 'Free On-Site Parking',
    category: 'Core Hotel Facility',
    verifiedNote: 'Listed hotel facility for staying guests',
    description:
      'Convenient complimentary parking on property grounds for guests arriving by personal vehicle or coastal road-trip rental.',
  },
  {
    id: 'free-wifi',
    name: 'Complimentary Wi-Fi',
    category: 'Core Hotel Facility',
    verifiedNote: 'Included across all 6 room categories',
    description:
      'Reliable high-speed wireless internet access across rooms and common spaces—ideal for leisure streaming and IT SEZ remote work.',
  },
  {
    id: 'breakfast-dining',
    name: 'Daily Breakfast & Meal Plans',
    category: 'Core Hotel Facility',
    verifiedNote: 'Breakfast included on all categories; Lunch/Dinner on select room categories',
    description:
      'Start mornings with included breakfast across every room tier, with lunch and dinner included on select double, family, and suite plans.',
  },
  {
    id: 'climate-entertainment',
    name: 'Air Conditioning & Smart TV',
    category: 'Room & Comfort',
    verifiedNote: 'AC in Deluxe, Double, Family & Suite tiers; Ceiling Fan in Non-AC Room',
    description:
      'Each room includes an LED / Smart TV and private attached bathroom, with climate control options matched to your chosen room category.',
  },
  {
    id: 'private-cottages',
    name: 'Private Cottages & Balcony Views',
    category: 'Room & Comfort',
    verifiedNote: 'Available in AC Suites Room and AC Suites Loft Room',
    description:
      'Upgrade to private cottage layouts featuring open balcony views, 2 king-size beds, bathtubs, or a private swimming pool.',
  },
  {
    id: 'front-desk-assistance',
    name: 'Reservation Front Desk Support',
    category: 'Guest Support',
    verifiedNote: 'Direct front desk telephone, email, WhatsApp Booking & live chat',
    description:
      'Reach our reservation desk for tariff questions, advance payment confirmation, group enquiries, and Rushikonda travel directions.',
  },
];

export const NEARBY_ATTRACTIONS: AttractionItem[] = [
  {
    id: 'rushikonda-beach',
    name: 'Rushikonda Beach',
    category: 'Beach & Coastline',
    location: 'Rushikonda, Visakhapatnam',
    distanceNote: 'Approx. 1.5–2 km',
    travelTimeNote: '~5–7 min drive',
    description:
      'Famous for its sweeping golden shoreline backed by lush green Eastern Ghats hills, Rushikonda Beach is Visakhapatnam’s premier coastal bay for morning walks, sea views, and licensed water recreation.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Rushikonda+Beach+Visakhapatnam',
    image: RUSHIKONDA_IMAGE,
  },
  {
    id: 'thotlakonda',
    name: 'Thotlakonda Buddhist Monastery',
    category: 'Ancient Heritage',
    location: 'Mangamaripeta Hill, Bheemunipatnam Rd',
    distanceNote: 'Approx. 5–6 km north',
    travelTimeNote: '~10–12 min drive',
    description:
      'Dating back over two millennia to the Satavahana era, this tranquil hilltop complex preserves ancient stone stupas, viharas, and rock-cut cisterns overlooking the Bay of Bengal.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Thotlakonda+Buddhist+Complex+Visakhapatnam',
    image: THOTLAKONDA_IMAGE,
  },
  {
    id: 'indira-gandhi-zoo',
    name: 'Indira Gandhi Zoological Park',
    category: 'Wildlife & Family',
    location: 'Seethakonda Reserve Forest, NH-16',
    distanceNote: 'Approx. 6 km',
    travelTimeNote: '~12–15 min drive',
    description:
      'Set within the Kambalakonda reserve forest valley, this expansive zoological park is home to diverse Indian and exotic wildlife in spacious, tree-shaded natural enclosures.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Indira+Gandhi+Zoological+Park+Visakhapatnam',
    image: SANCTUARY_FOREST_IMAGE,
  },
  {
    id: 'ramakrishna-beach',
    name: 'Ramakrishna Beach',
    category: 'City Waterfront',
    location: 'Beach Road, Visakhapatnam',
    distanceNote: 'Approx. 9–10 km south',
    travelTimeNote: '~18–22 min drive',
    description:
      'Known locally as RK Beach, Visakhapatnam’s iconic urban shoreline comes alive at sunrise and dusk with promenade walks, local street snacks, and coastal breeze.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Ramakrishna+Beach+Visakhapatnam',
    image: VIZAG_COAST_IMAGE,
  },
  {
    id: 'ins-kursura',
    name: 'INS Kursura Submarine Museum',
    category: 'Maritime Museum',
    location: 'RK Beach Road, Visakhapatnam',
    distanceNote: 'Approx. 9–10 km south',
    travelTimeNote: '~18–22 min drive',
    description:
      'Step inside a decommissioned Indian Navy Kalvari-class submarine preserved on the sands of RK Beach to experience naval engineering and maritime history firsthand.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=INS+Kursura+Submarine+Museum+Visakhapatnam',
    image: SUBMARINE_MUSEUM_IMAGE,
  },
  {
    id: 'kailasagiri',
    name: 'Kailasagiri Hill Park',
    category: 'Hilltop Viewpoint',
    location: 'Hill Top Rd, Kailasagiri, Visakhapatnam',
    distanceNote: 'Approx. 6–8 km south-west',
    travelTimeNote: '~15–18 min drive',
    description:
      'Perched atop a coastal ridge overlooking both the city and sea, Kailasagiri offers manicured gardens, the giant Shiva-Parvati statues, ropeway rides, and panoramic coastal views.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Kailasagiri+Hill+Park+Visakhapatnam',
    image: KAILASAGIRI_IMAGE,
  },
  {
    id: 'tenneti-park',
    name: 'Tenneti Park',
    category: 'Coastal Park',
    location: 'Jodugullapalem, Beach Road',
    distanceNote: 'Approx. 5–6 km south',
    travelTimeNote: '~10–14 min drive',
    description:
      'An oceanfront cliffside park along Beach Road featuring shaded lawns, sea-facing seating, and unobstructed views of rocky coves and rolling waves below.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Tenneti+Park+Visakhapatnam',
    image: BALCONY_OCEAN_VIEW_IMAGE,
  },
  {
    id: 'iskcon-temple',
    name: 'ISKCON Temple',
    category: 'Spiritual & Culture',
    location: 'Sagar Nagar, Beach Road',
    distanceNote: 'Approx. 2.5–3 km south',
    travelTimeNote: '~6–8 min drive',
    description:
      'A peaceful coastal spiritual complex located along Sagar Nagar Beach Road, celebrated for its serene architecture, evening aarti, and calm oceanfront ambience.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=ISKCON+Temple+Sagar+Nagar+Visakhapatnam',
    image: COASTAL_TEMPLE_IMAGE,
  },
  {
    id: 'venkateswara-temple',
    name: 'Sri Venkateswara Swamy Temple, Rushikonda',
    category: 'Hilltop Shrine',
    location: 'Endada Hilltop, near Rushikonda',
    distanceNote: 'Approx. 2–3 km',
    travelTimeNote: '~6–10 min drive',
    description:
      'Often called Vizag’s Mini Tirumala, this prominent TTD-administered hilltop shrine near Rushikonda combines devotional architecture with sweeping views of the Bay of Bengal.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=TTD+Sri+Venkateswara+Swamy+Temple+Rushikonda+Visakhapatnam',
    image: ROOFTOP_HORIZON_IMAGE,
  },
  {
    id: 'kambalakonda',
    name: 'Kambalakonda Wildlife Sanctuary',
    category: 'Nature & Trekking',
    location: 'Madhurawada / NH-16, Visakhapatnam',
    distanceNote: 'Approx. 7–8 km inland',
    travelTimeNote: '~15–18 min drive',
    description:
      'A dry evergreen forest sanctuary in the Eastern Ghats offering eco-tourism trails, scenic watchtowers, lake views, and birdwatching amidst lush coastal hills.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Kambalakonda+Wildlife+Sanctuary+Visakhapatnam',
    image: SANCTUARY_FOREST_IMAGE,
  },
  {
    id: 'dolphins-nose',
    name: "Dolphin's Nose Lighthouse",
    category: 'Coastal Landmark',
    location: 'Yarada / Port Area, Visakhapatnam',
    distanceNote: 'Approx. 15–16 km south',
    travelTimeNote: '~30–35 min drive',
    description:
      'Rising dramatically on a rocky headland shaped like a dolphin’s nose, this historic coastal viewpoint overlooks Visakhapatnam harbour, ships at anchor, and Yarada Beach.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Dolphins+Nose+Lighthouse+Visakhapatnam',
    image: COASTAL_ROAD_VIEW_IMAGE,
  },
  {
    id: 'mangamaripeta-beach',
    name: 'Mangamaripeta Beach',
    category: 'Scenic Bay',
    location: 'Mangamaripeta, Bheemunipatnam Rd',
    distanceNote: 'Approx. 4–5 km north',
    travelTimeNote: '~8–10 min drive',
    description:
      'A quieter northern stretch of coastline past Rushikonda known for its natural rock arch formation, rustic fishing boats, and tranquil sunrise views along the Bheemili drive.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Mangamaripeta+Beach+Visakhapatnam',
    image: RUSHIKONDA_SHORE_IMAGE,
    objectPosition: 'object-[50%_68%]',
  },
];

export const ACTIVITIES_LIST: ActivityItem[] = [
  {
    id: 'pool-leisure',
    title: 'Poolside Relaxation & Courtyard Dining',
    providerType: 'hotel',
    providerLabel: 'Provided Directly at SIERA BEACH HOTEL',
    bestTime: 'Morning & Late Afternoon',
    description:
      'Enjoy unhurried hours beside our outdoor swimming pool and savour freshly prepared breakfast or full-board dining depending on your room package.',
    highlights: ['Outdoor Swimming Pool', 'Complimentary Wi-Fi', 'Breakfast & Meal Plans'],
    image: POOL_IMAGE,
  },
  {
    id: 'beach-walks',
    title: 'Coastal Beach Walks Along Rushikonda',
    providerType: 'third-party',
    providerLabel: 'Nearby Public Coastal Activity (Rushikonda Shoreline)',
    bestTime: '5:30 AM – 7:30 AM / 5:00 PM – 6:30 PM',
    description:
      'Take refreshing barefoot walks along the golden crescent sands of Rushikonda and Mangamaripeta while watching local fishing catamarans launch at dawn.',
    highlights: ['Rushikonda Beach (~5–7 min)', 'Mangamaripeta Beach (~8–10 min)'],
    image: RUSHIKONDA_SHORE_IMAGE,
    objectPosition: 'object-[50%_68%]',
  },
  {
    id: 'sunrise-sunset',
    title: 'Sunrise & Golden Hour Horizon Viewing',
    providerType: 'third-party',
    providerLabel: 'Nearby Coastal Viewpoints (Public Access)',
    bestTime: 'Sunrise (Bay of Bengal) & Dusk (Hilltop Parks)',
    description:
      'Because Visakhapatnam faces east over the Bay of Bengal, mornings reward early risers with vivid sunrises over the ocean, while dusk paints Kailasagiri and Tenneti Park in warm gold.',
    highlights: ['East-facing Bay of Bengal sunrises', 'Tenneti Park & Kailasagiri views'],
    image: BALCONY_OCEAN_VIEW_IMAGE,
  },
  {
    id: 'beach-photography',
    title: 'Coastal & Heritage Photography',
    providerType: 'third-party',
    providerLabel: 'Self-Guided Nearby Sightseeing',
    bestTime: 'Golden Hour Morning & Late Afternoon',
    description:
      'Capture the dramatic meeting of Eastern Ghats hills and ocean spray at Rushikonda headland, ancient stupas at Thotlakonda, and the sweeping curve of Beach Road.',
    highlights: ['Thotlakonda stone ruins', 'Mangamaripeta coastal arch', 'Beach Road curve'],
    image: THOTLAKONDA_IMAGE,
  },
  {
    id: 'water-recreation',
    title: 'Nearby Water-Based Recreation',
    providerType: 'third-party',
    providerLabel: 'Operated by Independent Licensed Vendors at Rushikonda Beach',
    bestTime: '9:00 AM – 4:30 PM (Weather & Tide Permitting)',
    description:
      'Independent third-party water sports operators along Rushikonda Beach offer seasonal activities such as speed boat rides, jet skiing, and guided kayaking subject to weather and local port rules.',
    highlights: ['Third-party operator bookings on-site at beach', 'Seasonal & tide dependent'],
    image: RUSHIKONDA_IMAGE,
  },
  {
    id: 'local-sightseeing',
    title: 'Vizag Coastal Road & Museum Trail',
    providerType: 'third-party',
    providerLabel: 'Nearby City Attractions & Public Parks',
    bestTime: 'Half-Day or Full-Day Itinerary',
    description:
      'Follow Beach Road south past Tenneti Park and Kailasagiri to Ramakrishna Beach, the INS Kursura Submarine Museum, and Dolphin’s Nose Lighthouse.',
    highlights: ['INS Kursura Submarine Museum', 'Kailasagiri Hill Park', 'RK Beach Promenade'],
    image: SUBMARINE_MUSEUM_IMAGE,
  },
  {
    id: 'nature-experiences',
    title: 'Eastern Ghats Nature & Sanctuary Trails',
    providerType: 'third-party',
    providerLabel: 'Forest Department & Eco-Tourism Sites',
    bestTime: '7:00 AM – 11:00 AM',
    description:
      'Explore the green coastal ridges of Kambalakonda Wildlife Sanctuary and the shaded forest grounds of Indira Gandhi Zoological Park just minutes inland from Rushikonda.',
    highlights: ['Kambalakonda eco-trails', 'Indira Gandhi Zoological Park'],
    image: SANCTUARY_FOREST_IMAGE,
  },
  {
    id: 'cultural-temples',
    title: 'Cultural & Temple Visits',
    providerType: 'third-party',
    providerLabel: 'Independent Religious & Heritage Landmarks',
    bestTime: 'Morning Darshan or Evening Aarti',
    description:
      'Experience Visakhapatnam’s spiritual and historical roots with short drives to the hilltop Sri Venkateswara Swamy Temple (TTD), ISKCON Temple at Sagar Nagar, and Thotlakonda Monastery.',
    highlights: ['Sri Venkateswara Swamy Temple', 'ISKCON Sagar Nagar', 'Thotlakonda Ruins'],
    image: COASTAL_TEMPLE_IMAGE,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-exterior',
    src: HOTEL_EXTERIOR_IMAGE,
    alt: 'SIERA BEACH HOTEL building exterior and blue signboard along Beach Road, Rushikonda',
    caption: 'SIERA BEACH HOTEL — Rushikonda coastal facade & entrance',
    category: 'Property & Pool',
    objectPosition: 'object-[50%_42%]',
  },
  {
    id: 'gal-entrance',
    src: HOTEL_ENTRANCE_IMAGE,
    alt: 'SIERA BEACH HOTEL main welcome signboard and multi-story building entrance in Rushikonda',
    caption: 'Welcome driveway and main building exterior in Pedda Rushikonda',
    category: 'Property & Pool',
    objectPosition: 'object-[50%_58%]',
  },
  {
    id: 'gal-rooftop',
    src: ROOFTOP_HORIZON_IMAGE,
    alt: 'Shaded rooftop terrace overlooking Rushikonda green hills and Bay of Bengal',
    caption: 'Shaded coastal rooftop terrace overlooking Rushikonda hills and sea',
    category: 'Property & Pool',
  },
  {
    id: 'gal-balcony-ocean',
    src: BALCONY_OCEAN_VIEW_IMAGE,
    alt: 'Glass-railing hotel balcony looking across Beach Road to the Bay of Bengal',
    caption: 'Panoramic Bay of Bengal & Beach Road view from the hotel balcony',
    category: 'Property & Pool',
  },
  {
    id: 'gal-hero',
    src: HERO_IMAGE,
    alt: 'SIERA BEACH HOTEL coastal resort terrace overlooking Rushikonda shoreline at golden hour',
    caption: 'Golden-hour coastal horizon near Rushikonda',
    category: 'Property & Pool',
  },
  {
    id: 'gal-pool',
    src: POOL_IMAGE,
    alt: 'Outdoor swimming pool and stone sun deck at SIERA BEACH HOTEL',
    caption: 'Outdoor swimming pool courtyard surrounded by tropical palms',
    category: 'Property & Pool',
  },
  {
    id: 'gal-balcony-breakfast',
    src: BALCONY_BREAKFAST_IMAGE,
    alt: 'Fresh South Indian breakfast plate served overlooking Rushikonda beach and Bay of Bengal',
    caption: 'Morning breakfast with Rushikonda sea views',
    category: 'Dining',
    objectPosition: 'object-[50%_62%]',
  },
  {
    id: 'gal-dining',
    src: DINING_IMAGE,
    alt: 'Coastal breakfast dining spread with South Indian and continental options',
    caption: 'Breakfast dining veranda at SIERA BEACH HOTEL',
    category: 'Dining',
  },
  {
    id: 'gal-king-decor',
    src: KING_SUITE_DECOR_IMAGE,
    alt: 'King bedroom with crisp white linens, dark headboard, teal accent cushions, and leafy window at SIERA BEACH HOTEL',
    caption: 'King bedroom with upholstered headboard, teal pillows & bright window',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-celebration-room',
    src: CELEBRATION_ROOM_IMAGE,
    alt: 'Guest room prepared with swan towel decor and teal pillows at SIERA BEACH HOTEL',
    caption: 'Special occasion room presentation with towel art & warm headboard lighting',
    category: 'Rooms & Suites',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'gal-ocean-window',
    src: OCEAN_ROOM_IMAGE,
    alt: 'Ocean-facing guest room window overlooking Rushikonda palms and Bay of Bengal',
    caption: 'Direct sea-breeze view framed from our upper-floor guest room window',
    category: 'Rooms & Suites',
    objectPosition: 'object-[50%_42%]',
  },
  {
    id: 'gal-loft-1',
    src: '/images/rooms/loft-1.jpg',
    alt: 'AC Suites Loft Room interior with private pool and king beds at SIERA BEACH HOTEL',
    caption: 'AC Suites Loft Room — Premium Private Cottage',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-loft-2',
    src: '/images/rooms/loft-2.jpg',
    alt: 'AC Suites Loft Room private swimming pool view',
    caption: 'Private swimming pool attached to AC Suites Loft Room',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-loft-3',
    src: '/images/rooms/loft-3.jpg',
    alt: 'AC Suites Loft Room king beds and spacious cottage lounge area',
    caption: 'Spacious Loft Cottage bedding and lounge layout',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-suite-1',
    src: '/images/rooms/suite-1.jpg',
    alt: 'AC Suites Room private cottage balcony accommodation',
    caption: 'AC Suites Room — Private Cottage & Balcony View',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-suite-2',
    src: '/images/rooms/suite-2.jpg',
    alt: 'AC Suites Room interior seating and bedding detail',
    caption: 'AC Suites Room — Private Cottage Interior',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-family-1',
    src: '/images/rooms/family-1.jpg',
    alt: 'AC Family Room comfortable bedding for 3 guests',
    caption: 'AC Family Room — Mountain View Stay for 3 Pax',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-double-1',
    src: '/images/rooms/double-1.jpg',
    alt: 'AC Double Room with valley view and modern amenities',
    caption: 'AC Double Room — Valley View Accommodation',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-double-2',
    src: '/images/rooms/double-2.jpg',
    alt: 'AC Double Room wide view showing seating and bright lighting',
    caption: 'AC Double Room — Bright Interior & Comfort',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-deluxe-1',
    src: '/images/rooms/deluxe-1.jpg',
    alt: 'AC Deluxe Room crisp bedding and window view',
    caption: 'AC Deluxe Room — Climate-Controlled Comfort',
    category: 'Rooms & Suites',
  },
  {
    id: 'gal-nonac-1',
    src: '/images/rooms/nonac-1.jpg',
    alt: 'Non-AC Room bright interior for 2 adults',
    caption: 'Non-AC Room — Essential Coastal Stay',
    category: 'Rooms & Suites',
    objectPosition: 'object-[50%_72%]',
  },
  {
    id: 'gal-rushikonda-shore',
    src: RUSHIKONDA_SHORE_IMAGE,
    alt: 'Calm foaming Bay of Bengal waves at Rushikonda Beach near SIERA BEACH HOTEL',
    caption: 'Gentle waves along Rushikonda sandy shore',
    category: 'Rushikonda & Vizag',
    objectPosition: 'object-[50%_68%]',
  },
  {
    id: 'gal-coastal-road',
    src: COASTAL_ROAD_VIEW_IMAGE,
    alt: 'Elevated view of Beach Road greenery and Rushikonda shoreline from SIERA BEACH HOTEL',
    caption: 'Beach Road greenery & Bay of Bengal coastline right in front of the hotel',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-rushikonda',
    src: RUSHIKONDA_IMAGE,
    alt: 'Rushikonda Beach golden bay and Eastern Ghats hills near SIERA BEACH HOTEL',
    caption: 'Rushikonda Beach crescent shoreline minutes from the hotel',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-kailasagiri',
    src: KAILASAGIRI_IMAGE,
    alt: 'Kailasagiri Hill Park coastal viewpoint overlooking Bay of Bengal in Visakhapatnam',
    caption: 'Kailasagiri Hill Park panoramic coast overlook',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-submarine',
    src: SUBMARINE_MUSEUM_IMAGE,
    alt: 'INS Kursura Submarine Museum on Ramakrishna Beach shoreline in Visakhapatnam',
    caption: 'INS Kursura Submarine Museum along RK Beach',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-thotlakonda',
    src: THOTLAKONDA_IMAGE,
    alt: 'Thotlakonda Buddhist Monastery coastal stupas overlooking the sea',
    caption: 'Ancient Thotlakonda Buddhist Monastery along the northern coast',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-sanctuary',
    src: SANCTUARY_FOREST_IMAGE,
    alt: 'Kambalakonda Wildlife Sanctuary green Eastern Ghats forest trail and lake',
    caption: 'Kambalakonda Wildlife Sanctuary & Indira Gandhi Zoo reserve greens',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-temple',
    src: COASTAL_TEMPLE_IMAGE,
    alt: 'Traditional coastal temple complex near Sagar Nagar Beach Road, Visakhapatnam',
    caption: 'Coastal temple serenity along Visakhapatnam Beach Road',
    category: 'Rushikonda & Vizag',
  },
  {
    id: 'gal-vizag-drive',
    src: VIZAG_COAST_IMAGE,
    alt: 'Visakhapatnam Beach Road promenade and Kailasagiri hills at sunrise',
    caption: 'Visakhapatnam Beach Road connecting Rushikonda to Kailasagiri',
    category: 'Rushikonda & Vizag',
  },
];
