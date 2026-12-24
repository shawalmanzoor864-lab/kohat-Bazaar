export interface LocationZone {
  zoneCode: string;
  name: string;
  landmark: string;
  whatsappChannel: string;
}

export interface LocationArea {
  code: string;
  zoneCode: string;
  zoneName: string;
  name: string;
  landmark: string;
  whatsappChannel: string;
  x: number;
  y: number;
}

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  locationCode: string;
  createdAt: string;
}

export type RequestStatus = 'pending_admin' | 'approved' | 'rejected' | 'matched';

export interface ShopResponse {
  id: string;
  requestId: string;
  shopName: string;
  shopPhone: string;
  locationCode: string;
  hasItem: boolean;
  price: string;
  readyTime: string;
  answerNote: string;
  distanceKm: number;
  createdAt: string;
  accepted: boolean;
}

export interface ItemRequest {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  locationCode: string;
  imageUrl: string;
  quantity: number;
  description: string;
  status: RequestStatus;
  adminNote: string;
  whatsappShareUrl: string;
  whatsappMessage: string;
  respondLink: string;
  createdAt: string;
  approvedAt: string | null;
  acceptedResponseId: string | null;
}

export interface NearbyShopGuide {
  id: string;
  shopName: string;
  category: string;
  locationCode: string;
  phone: string;
}

export interface LiveAlert {
  id: string;
  type: 'new_request' | 'approved_broadcast' | 'new_response' | 'deal_accepted' | 'rejected';
  title: string;
  message: string;
  requestId: string;
  customerId?: string;
  targetPage: 'register' | 'request' | 'progress' | 'respond' | 'admin' | 'customer';
  createdAt: string;
}

export const LOCATION_ZONES: LocationZone[] = [
  {
    zoneCode: '1',
    name: 'KDA',
    landmark: 'Kohat Development Authority Township',
    whatsappChannel: 'KDA Shops Group',
  },
  {
    zoneCode: '2',
    name: 'Kohat Cantt & PAF',
    landmark: 'Cantonment, CMH & Airbase',
    whatsappChannel: 'Kohat Cantt Shops Group',
  },
  {
    zoneCode: '3',
    name: 'Kohat City, Bazaars & Mohallas',
    landmark: 'Main Bazaar, Old City & Colonies',
    whatsappChannel: 'Kohat City Shops Group',
  },
  {
    zoneCode: '4',
    name: 'College Town, KUST & Bannu Road',
    landmark: 'University, Adda & Nearby UCs',
    whatsappChannel: 'College Town Shops Group',
  },
  {
    zoneCode: '5',
    name: 'Jungle Khel & Hangu Road',
    landmark: 'Western Kohat, Usterzai & Kachai',
    whatsappChannel: 'Hangu Road Shops Group',
  },
  {
    zoneCode: '6',
    name: 'Pindi Road, Togh Bala & Tunnel',
    landmark: 'Eastern City, Togh & Tanda Dam',
    whatsappChannel: 'Pindi Road Shops Group',
  },
  {
    zoneCode: '7',
    name: 'Kohat Outskirts & Rural UCs',
    landmark: 'Surrounding Villages & Valleys',
    whatsappChannel: 'Kohat Rural Shops Group',
  },
  {
    zoneCode: '8',
    name: 'Tehsil Gumbat',
    landmark: 'Gumbat, Billitang & Khushalgarh',
    whatsappChannel: 'Gumbat Shops Group',
  },
  {
    zoneCode: '9',
    name: 'Tehsil Lachi & Shakardara',
    landmark: 'Southern Kohat District',
    whatsappChannel: 'Lachi & Shakardara Group',
  },
  {
    zoneCode: '10',
    name: 'Dara Adam Khel & North',
    landmark: 'Tunnel North & Tribal Tehsil',
    whatsappChannel: 'Dara Adam Khel Group',
  },
];

export const LOCATIONS: LocationArea[] = [
  // Zone 1 — KDA (Kohat Development Authority)
  {
    code: '1.1',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Phase 1 / Main Gate',
    landmark: 'Near KDA Main Gate & Park',
    whatsappChannel: 'KDA Shops Group',
    x: 0.5,
    y: 0.5,
  },
  {
    code: '1.2',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Phase 2',
    landmark: 'Near KDA Mosque & Sector B',
    whatsappChannel: 'KDA Shops Group',
    x: 0.9,
    y: 0.7,
  },
  {
    code: '1.3',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Phase 3 / Sector C',
    landmark: 'Near Sector C Homes',
    whatsappChannel: 'KDA Shops Group',
    x: 1.2,
    y: 0.4,
  },
  {
    code: '1.4',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'KDA Market & Hospital Road',
    landmark: 'DHQ Teaching Hospital KDA & Plaza',
    whatsappChannel: 'KDA Shops Group',
    x: 0.7,
    y: 1.0,
  },
  {
    code: '1.5',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Sector A / Commercial Area',
    landmark: 'Main Commercial Block & Banks',
    whatsappChannel: 'KDA Shops Group',
    x: 0.6,
    y: 0.6,
  },
  {
    code: '1.6',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Sector B / Mosque Road',
    landmark: 'Central Jamia Masjid KDA',
    whatsappChannel: 'KDA Shops Group',
    x: 0.85,
    y: 0.6,
  },
  {
    code: '1.7',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Sector D & Park Area',
    landmark: 'Family Park & School Road',
    whatsappChannel: 'KDA Shops Group',
    x: 1.0,
    y: 0.9,
  },
  {
    code: '1.8',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Sector E / New Expansion',
    landmark: 'New Residential Extension',
    whatsappChannel: 'KDA Shops Group',
    x: 1.3,
    y: 0.75,
  },
  {
    code: '1.9',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Sector F & KDA Bypass',
    landmark: 'Near KDA Outer Bypass',
    whatsappChannel: 'KDA Shops Group',
    x: 1.4,
    y: 0.95,
  },
  {
    code: '1.10',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'Labour Colony KDA',
    landmark: 'Workers Housing Scheme',
    whatsappChannel: 'KDA Shops Group',
    x: 0.35,
    y: 0.85,
  },
  {
    code: '1.11',
    zoneCode: '1',
    zoneName: 'KDA',
    name: 'OGDCL / Staff Colony Area',
    landmark: 'Officers & Govt Staff Quarters',
    whatsappChannel: 'KDA Shops Group',
    x: 1.1,
    y: 1.1,
  },

  // Zone 2 — Kohat Cantt & PAF Base (closest zone to KDA)
  {
    code: '2.1',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'Cantt Bazaar',
    landmark: 'Main Market & Bakery Street',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 1.9,
    y: 1.5,
  },
  {
    code: '2.2',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'CMH Kohat Road',
    landmark: 'Combined Military Hospital',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 1.7,
    y: 1.9,
  },
  {
    code: '2.3',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'Officers Colony',
    landmark: 'Cantt Park & Garrison Area',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 2.3,
    y: 1.3,
  },
  {
    code: '2.4',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'Garrison Gate & Stadium Road',
    landmark: 'Sports Complex & Checkpost',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 2.0,
    y: 1.7,
  },
  {
    code: '2.5',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'PAF Base Kohat',
    landmark: 'Airbase Main Entrance & Market',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 2.4,
    y: 1.8,
  },
  {
    code: '2.6',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'PAF Colony / Airbase Quarters',
    landmark: 'Air Force Residential Area',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 2.55,
    y: 1.95,
  },
  {
    code: '2.7',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'Kohat Club & Mall Road',
    landmark: 'Officers Club & Green Avenue',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 1.8,
    y: 1.4,
  },
  {
    code: '2.8',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'Cadet College Kohat Road',
    landmark: 'Near Cadet College Gate',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 2.2,
    y: 1.1,
  },
  {
    code: '2.9',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'CSD Market & Station HQ',
    landmark: 'CSD Super Store Kohat',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 1.95,
    y: 1.65,
  },
  {
    code: '2.10',
    zoneCode: '2',
    zoneName: 'Kohat Cantt & PAF',
    name: 'Railway Station & Signal Road',
    landmark: 'Old Kohat Railway Station',
    whatsappChannel: 'Kohat Cantt Shops Group',
    x: 2.6,
    y: 1.6,
  },

  // Zone 3 — Kohat City, Bazaars & Old Mohallas
  {
    code: '3.1',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Main Bazaar / Ghanta Ghar',
    landmark: 'Clock Tower & Main Cloth Market',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.1,
    y: 2.2,
  },
  {
    code: '3.2',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Kachehri Chowk / Kutchery Bazaar',
    landmark: 'District Courts & Lawyers Market',
    whatsappChannel: 'Kohat City Shops Group',
    x: 2.8,
    y: 2.5,
  },
  {
    code: '3.3',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Tehsil Gate / Old City',
    landmark: 'Urban-II & Old Grain Market',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.5,
    y: 2.6,
  },
  {
    code: '3.4',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Liaquat Memorial Hospital Road',
    landmark: 'LMH Hospital & Medical Stores',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.0,
    y: 2.45,
  },
  {
    code: '3.5',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Bannu Gate / City Centre',
    landmark: 'Historic Gate & Main Chowk',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.25,
    y: 2.8,
  },
  {
    code: '3.6',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Hindu Mohalla',
    landmark: 'Historic Heritage Quarter',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.35,
    y: 2.35,
  },
  {
    code: '3.7',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Baqi Zai',
    landmark: 'Urban-VI Mohalla',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.6,
    y: 2.4,
  },
  {
    code: '3.8',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Merozai (Mirozai)',
    landmark: 'Urban-VI Settlement',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.7,
    y: 2.55,
  },
  {
    code: '3.9',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Malang Abad',
    landmark: 'Urban-IV Municipal Area',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.45,
    y: 2.9,
  },
  {
    code: '3.10',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Regi Shino Khel',
    landmark: 'Urban-II Residential Area',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.55,
    y: 2.2,
  },
  {
    code: '3.11',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Sabzi Mandi & Grain Market',
    landmark: 'Wholesale Vegetable & Fruit Market',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.3,
    y: 2.65,
  },
  {
    code: '3.12',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Tirah Bazaar & Chappal Market',
    landmark: 'Kohati Chappal & Handicrafts',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.15,
    y: 2.3,
  },
  {
    code: '3.13',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Khattak Colony',
    landmark: 'Urban-V Residential Colony',
    whatsappChannel: 'Kohat City Shops Group',
    x: 2.95,
    y: 2.75,
  },
  {
    code: '3.14',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Sher Pao Colony',
    landmark: 'Near City & Bannu Road',
    whatsappChannel: 'Kohat City Shops Group',
    x: 2.85,
    y: 2.95,
  },
  {
    code: '3.15',
    zoneCode: '3',
    zoneName: 'Kohat City, Bazaars & Mohallas',
    name: 'Muslimabad',
    landmark: 'Residential Locality Near City',
    whatsappChannel: 'Kohat City Shops Group',
    x: 3.4,
    y: 2.05,
  },

  // Zone 4 — College Town, KUST & Bannu Road
  {
    code: '4.1',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'College Town',
    landmark: 'Post Graduate College Road',
    whatsappChannel: 'College Town Shops Group',
    x: 2.5,
    y: 3.7,
  },
  {
    code: '4.2',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'KUST University Gate',
    landmark: 'Kohat University Main Gate',
    whatsappChannel: 'College Town Shops Group',
    x: 2.1,
    y: 4.3,
  },
  {
    code: '4.3',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Bannu Road / General Bus Stand',
    landmark: 'Main Adda & Transport Terminal',
    whatsappChannel: 'College Town Shops Group',
    x: 3.2,
    y: 3.9,
  },
  {
    code: '4.4',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'PG College & Hostel Road',
    landmark: 'Student Hostels & Bookshops',
    whatsappChannel: 'College Town Shops Group',
    x: 2.65,
    y: 3.55,
  },
  {
    code: '4.5',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'KIMS Medical College Area',
    landmark: 'Kohat Institute of Medical Sciences',
    whatsappChannel: 'College Town Shops Group',
    x: 2.25,
    y: 4.05,
  },
  {
    code: '4.6',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Sikandarabad',
    landmark: 'Residential Area Near University',
    whatsappChannel: 'College Town Shops Group',
    x: 2.8,
    y: 4.1,
  },
  {
    code: '4.7',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Jarma Bridge / Bannu Road Link',
    landmark: 'Southern Bridge Crossing',
    whatsappChannel: 'College Town Shops Group',
    x: 3.4,
    y: 4.35,
  },
  {
    code: '4.8',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Muhammadzai',
    landmark: 'Union Council Muhammadzai',
    whatsappChannel: 'College Town Shops Group',
    x: 2.4,
    y: 4.7,
  },
  {
    code: '4.9',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Nusrat Khel',
    landmark: 'Union Council Nusrat Khel',
    whatsappChannel: 'College Town Shops Group',
    x: 2.9,
    y: 4.65,
  },
  {
    code: '4.10',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Shah Pur',
    landmark: 'Union Council Shah Pur',
    whatsappChannel: 'College Town Shops Group',
    x: 3.6,
    y: 4.6,
  },
  {
    code: '4.11',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Ali Zai',
    landmark: 'Union Council Ali Zai',
    whatsappChannel: 'College Town Shops Group',
    x: 1.9,
    y: 4.85,
  },
  {
    code: '4.12',
    zoneCode: '4',
    zoneName: 'College Town, KUST & Bannu Road',
    name: 'Shadi Khel',
    landmark: 'Village & Minor Canal Area',
    whatsappChannel: 'College Town Shops Group',
    x: 3.1,
    y: 5.05,
  },

  // Zone 5 — Jungle Khel, Hangu Road & Western Kohat
  {
    code: '5.1',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Jungle Khel Main & Chowk',
    landmark: 'Main Chowk & Urban-III',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 4.2,
    y: 3.3,
  },
  {
    code: '5.2',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Hangu Road Bypass',
    landmark: 'Main Bypass Crossing',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 4.8,
    y: 3.7,
  },
  {
    code: '5.3',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Jarma / Chakarkot',
    landmark: 'Jarma Town & Bridge',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 5.5,
    y: 4.2,
  },
  {
    code: '5.4',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Jungle Khel Bazaar & Gate',
    landmark: 'Old Bazaar & Urban-I Link',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 4.0,
    y: 3.1,
  },
  {
    code: '5.5',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Bahadur Kot',
    landmark: 'Union Council Bahadur Kot',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 4.5,
    y: 3.9,
  },
  {
    code: '5.6',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Kharmatoo',
    landmark: 'Union Council Kharmatoo',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 5.2,
    y: 3.4,
  },
  {
    code: '5.7',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Usterzai Bala',
    landmark: 'Historic Town (Upper)',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 6.3,
    y: 3.8,
  },
  {
    code: '5.8',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Usterzai Payan',
    landmark: 'Historic Town (Lower)',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 6.0,
    y: 4.0,
  },
  {
    code: '5.9',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Kachai',
    landmark: 'Hangu Road Foothills Area',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 6.9,
    y: 3.5,
  },
  {
    code: '5.10',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Sher Kot',
    landmark: 'Sher Kot Town & UC',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 6.6,
    y: 4.2,
  },
  {
    code: '5.11',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Sheikhan & Raisan Link',
    landmark: 'Hangu Road Belt',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 7.4,
    y: 4.0,
  },
  {
    code: '5.12',
    zoneCode: '5',
    zoneName: 'Jungle Khel & Hangu Road',
    name: 'Bazeed Khel (Kahi Bazid Khel)',
    landmark: 'Western Tribal Heritage Area',
    whatsappChannel: 'Hangu Road Shops Group',
    x: 5.8,
    y: 3.1,
  },

  // Zone 6 — Pindi Road, Togh Bala & Tunnel Road
  {
    code: '6.1',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Rawalpindi Chowk',
    landmark: 'Pindi Road Main Square',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 4.1,
    y: 1.5,
  },
  {
    code: '6.2',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Togh Bala',
    landmark: 'Main Bazar & Petrol Pump',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 5.0,
    y: 1.3,
  },
  {
    code: '6.3',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Kohat Tunnel Road (South)',
    landmark: 'Tunnel Toll Plaza Approach',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 5.8,
    y: 0.9,
  },
  {
    code: '6.4',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Pindi Road Main Markets',
    landmark: 'Hardware, Auto & Timber Markets',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 4.45,
    y: 1.45,
  },
  {
    code: '6.5',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Togh Payan',
    landmark: 'Togh Bala Extension',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 5.3,
    y: 1.65,
  },
  {
    code: '6.6',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Togh Sarai / Industrial Area',
    landmark: 'Factories & Workshops Belt',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 4.75,
    y: 1.85,
  },
  {
    code: '6.7',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Tanda Dam Road',
    landmark: 'Lake View & Picnic Road',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 1.3,
    y: 2.8,
  },
  {
    code: '6.8',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Dhoda (Dhodha)',
    landmark: 'Union Council Dhoda',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 5.6,
    y: 2.0,
  },
  {
    code: '6.9',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Ziarat Sher Allah Dad',
    landmark: 'ZSA Dad Union Council',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 6.1,
    y: 1.8,
  },
  {
    code: '6.10',
    zoneCode: '6',
    zoneName: 'Pindi Road, Togh Bala & Tunnel',
    name: 'Barh & Togh Hills Road',
    landmark: 'Northern Foothills Settlement',
    whatsappChannel: 'Pindi Road Shops Group',
    x: 5.1,
    y: 0.75,
  },

  // Zone 7 — Kohat Outskirts & Rural Union Councils
  {
    code: '7.1',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Kamar Dand',
    landmark: 'Hillside Rural Area',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 6.7,
    y: 2.5,
  },
  {
    code: '7.2',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Marai Bala',
    landmark: 'Upper Marai Valley',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 7.2,
    y: 2.9,
  },
  {
    code: '7.3',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Marai Payan',
    landmark: 'Lower Marai Valley',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 7.0,
    y: 3.1,
  },
  {
    code: '7.4',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Gandiali Bala',
    landmark: 'Near Hangu-Kohat Border',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 7.6,
    y: 3.3,
  },
  {
    code: '7.5',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Gandiali Payan',
    landmark: 'Lower Gandiali Settlement',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 7.8,
    y: 3.5,
  },
  {
    code: '7.6',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Ibrahimzai Link',
    landmark: 'Outskirts Valley Settlement',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 8.1,
    y: 3.7,
  },
  {
    code: '7.7',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Suleman Khel / Rural Belt',
    landmark: 'Suburban Agricultural Area',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 6.4,
    y: 2.8,
  },
  {
    code: '7.8',
    zoneCode: '7',
    zoneName: 'Kohat Outskirts & Rural UCs',
    name: 'Togh Bala Rural-II',
    landmark: 'Outer Rural Union Council',
    whatsappChannel: 'Kohat Rural Shops Group',
    x: 6.2,
    y: 1.4,
  },

  // Zone 8 — Tehsil Gumbat & Eastern Kohat
  {
    code: '8.1',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Gumbat Main Town',
    landmark: 'Tehsil Headquarters & Main Bazar',
    whatsappChannel: 'Gumbat Shops Group',
    x: 8.6,
    y: 2.1,
  },
  {
    code: '8.2',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Billitang (Bilitang)',
    landmark: 'Major Town & Bazar',
    whatsappChannel: 'Gumbat Shops Group',
    x: 7.5,
    y: 2.2,
  },
  {
    code: '8.3',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Chorlaki',
    landmark: 'Union Council Chorlaki',
    whatsappChannel: 'Gumbat Shops Group',
    x: 9.2,
    y: 2.4,
  },
  {
    code: '8.4',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Khushalgarh',
    landmark: 'Indus River Bridge Crossing',
    whatsappChannel: 'Gumbat Shops Group',
    x: 10.2,
    y: 2.0,
  },
  {
    code: '8.5',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Surgul',
    landmark: 'Union Council Surgul',
    whatsappChannel: 'Gumbat Shops Group',
    x: 8.0,
    y: 2.6,
  },
  {
    code: '8.6',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Seni Gumbat',
    landmark: 'Eastern Gumbat Settlement',
    whatsappChannel: 'Gumbat Shops Group',
    x: 9.0,
    y: 1.9,
  },
  {
    code: '8.7',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Banda Fateh Khan',
    landmark: 'Gumbat Rural Road',
    whatsappChannel: 'Gumbat Shops Group',
    x: 9.5,
    y: 2.65,
  },
  {
    code: '8.8',
    zoneCode: '8',
    zoneName: 'Tehsil Gumbat',
    name: 'Kot / Khushalgarh Road',
    landmark: 'Eastern Highway Link',
    whatsappChannel: 'Gumbat Shops Group',
    x: 9.8,
    y: 2.2,
  },

  // Zone 9 — Tehsil Lachi & Shakardara (Southern Kohat)
  {
    code: '9.1',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Lachi Main Town (Urban)',
    landmark: 'Tehsil HQ & Indus Highway',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 4.5,
    y: 7.2,
  },
  {
    code: '9.2',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Lachi Rural',
    landmark: 'Surrounding Lachi Villages',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 5.0,
    y: 7.6,
  },
  {
    code: '9.3',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Shakardara Main Town (Urban)',
    landmark: 'Main Market & Oil Field Road',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 7.8,
    y: 9.4,
  },
  {
    code: '9.4',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Shakardara Rural-I',
    landmark: 'Union Council Rural-I',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 8.3,
    y: 9.7,
  },
  {
    code: '9.5',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Shakardara Rural-II',
    landmark: 'Union Council Rural-II',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 7.3,
    y: 9.8,
  },
  {
    code: '9.6',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Mandoori',
    landmark: 'Union Council Mandoori',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 5.5,
    y: 8.2,
  },
  {
    code: '9.7',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Sudal',
    landmark: 'Union Council Sudal',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 6.2,
    y: 8.0,
  },
  {
    code: '9.8',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Sumari Bala / Sumari Payan',
    landmark: 'Union Council Sumari',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 3.9,
    y: 6.8,
  },
  {
    code: '9.9',
    zoneCode: '9',
    zoneName: 'Tehsil Lachi & Shakardara',
    name: 'Darmalak',
    landmark: 'Indus Highway Town',
    whatsappChannel: 'Lachi & Shakardara Group',
    x: 4.8,
    y: 6.4,
  },

  // Zone 10 — Dara Adam Khel & Northern Kohat
  {
    code: '10.1',
    zoneCode: '10',
    zoneName: 'Dara Adam Khel & North',
    name: 'Dara Adam Khel Main Bazaar',
    landmark: 'Tehsil HQ & Indus Highway',
    whatsappChannel: 'Dara Adam Khel Group',
    x: 5.9,
    y: -2.0,
  },
  {
    code: '10.2',
    zoneCode: '10',
    zoneName: 'Dara Adam Khel & North',
    name: 'Zarghun Khel',
    landmark: 'Sub-area Near Dara Bazaar',
    whatsappChannel: 'Dara Adam Khel Group',
    x: 6.4,
    y: -2.3,
  },
  {
    code: '10.3',
    zoneCode: '10',
    zoneName: 'Dara Adam Khel & North',
    name: 'Akhorwal',
    landmark: 'Northern Dara Settlement',
    whatsappChannel: 'Dara Adam Khel Group',
    x: 5.5,
    y: -2.5,
  },
  {
    code: '10.4',
    zoneCode: '10',
    zoneName: 'Dara Adam Khel & North',
    name: 'Sheraki',
    landmark: 'Dara Valley Village',
    whatsappChannel: 'Dara Adam Khel Group',
    x: 6.2,
    y: -1.6,
  },
  {
    code: '10.5',
    zoneCode: '10',
    zoneName: 'Dara Adam Khel & North',
    name: 'Kohat Tunnel North Portal',
    landmark: 'Northern Tunnel Approach',
    whatsappChannel: 'Dara Adam Khel Group',
    x: 5.8,
    y: -0.9,
  },
  {
    code: '10.6',
    zoneCode: '10',
    zoneName: 'Dara Adam Khel & North',
    name: 'Bosti Khel',
    landmark: 'Western Dara Hills',
    whatsappChannel: 'Dara Adam Khel Group',
    x: 5.0,
    y: -2.2,
  },
];

export const REGISTERED_SHOPS: NearbyShopGuide[] = [
  {
    id: 'shop-1',
    shopName: 'KDA Fresh Mart',
    category: 'Groceries & Produce',
    locationCode: '1.4',
    phone: '+92 300 4112201',
  },
  {
    id: 'shop-2',
    shopName: 'Afridi General Store',
    category: 'Daily Essentials',
    locationCode: '1.2',
    phone: '+92 301 5521809',
  },
  {
    id: 'shop-3',
    shopName: 'Cantt Hardware & Sanitary',
    category: 'Hardware & Plumbing',
    locationCode: '2.1',
    phone: '+92 321 8840123',
  },
  {
    id: 'shop-4',
    shopName: 'Ghanta Ghar Daily Needs',
    category: 'Groceries & Kitchen',
    locationCode: '3.1',
    phone: '+92 333 7120491',
  },
  {
    id: 'shop-5',
    shopName: 'KUST Book & Electronics',
    category: 'Electronics & Household',
    locationCode: '4.2',
    phone: '+92 345 9012340',
  },
  {
    id: 'shop-6',
    shopName: 'Jungle Khel Sabzi & Tools',
    category: 'Produce & Tools',
    locationCode: '5.1',
    phone: '+92 312 6640982',
  },
  {
    id: 'shop-7',
    shopName: 'Pindi Road Mega Store',
    category: 'Household & Groceries',
    locationCode: '6.1',
    phone: '+92 315 2290814',
  },
  {
    id: 'shop-8',
    shopName: 'Gumbat Central Mart',
    category: 'Groceries & Daily Needs',
    locationCode: '8.1',
    phone: '+92 302 7781420',
  },
  {
    id: 'shop-9',
    shopName: 'Lachi Highway Store',
    category: 'General & Hardware',
    locationCode: '9.1',
    phone: '+92 304 9912540',
  },
  {
    id: 'shop-10',
    shopName: 'Shakardara Bazaar Traders',
    category: 'Household & Essentials',
    locationCode: '9.3',
    phone: '+92 331 4458902',
  },
  {
    id: 'shop-11',
    shopName: 'Dara Adam Khel Supply Hub',
    category: 'General & Tools',
    locationCode: '10.1',
    phone: '+92 313 6120345',
  },
];

const LEGACY_CODE_MAP: Record<string, string> = {
  'LOC-101': '1.1',
  'LOC-102': '2.1',
  'LOC-103': '3.1',
  'LOC-104': '4.1',
  'LOC-105': '5.1',
  'LOC-106': '6.1',
};

export function normalizeLocationCode(code: string): string {
  const trimmed = String(code ?? '').trim();
  if (LEGACY_CODE_MAP[trimmed]) {
    return LEGACY_CODE_MAP[trimmed];
  }
  const exact = LOCATIONS.find((l) => l.code === trimmed);
  if (exact) return exact.code;
  return LOCATIONS[0].code;
}

export function getLocationByCode(code: string): LocationArea {
  const normalized = normalizeLocationCode(code);
  return LOCATIONS.find((loc) => loc.code === normalized) ?? LOCATIONS[0];
}

export function getLocationsByZone(zoneCode: string): LocationArea[] {
  return LOCATIONS.filter((loc) => loc.zoneCode === zoneCode);
}

export function getZoneCode(code: string): string {
  return getLocationByCode(code).zoneCode;
}

/**
 * Friendly public area label shown to customers & shopkeepers.
 * Never reveals the internal numeric location code.
 */
export function getPublicAreaLabel(code: string): string {
  const loc = getLocationByCode(code);
  return `${loc.zoneName} · ${loc.name}`;
}

export function calculateDistanceKm(codeA: string, codeB: string): number {
  const a = getLocationByCode(codeA);
  const b = getLocationByCode(codeB);
  if (a.code === b.code) {
    return 0.2;
  }
  const raw = Math.hypot(a.x - b.x, a.y - b.y);
  if (a.zoneCode === b.zoneCode) {
    return Math.max(0.4, Math.min(1.2, Math.round(raw * 10) / 10));
  }
  return Math.max(0.8, Math.round(raw * 10) / 10);
}

export function getProximityScore(codeA: string, codeB: string): number {
  const a = getLocationByCode(codeA);
  const b = getLocationByCode(codeB);
  if (a.code === b.code) return 0; // Exact same sub-area
  if (a.zoneCode === b.zoneCode) return 1; // Same main zone (e.g. KDA 1.1 & 1.2)
  const zoneGap = Math.abs(Number(a.zoneCode) - Number(b.zoneCode));
  if (zoneGap === 1) return 2; // Next nearest zone (e.g. KDA 1 & Cantt 2)
  return 3 + zoneGap;
}

export function getProximityMessage(
  customerCode: string,
  shopCode: string,
  isClosestOverall: boolean
): string {
  const a = getLocationByCode(customerCode);
  const b = getLocationByCode(shopCode);
  if (a.code === b.code) {
    return 'Nearest to you · Same place';
  }
  if (a.zoneCode === b.zoneCode) {
    return isClosestOverall
      ? 'This shop is nearer to you · Same area'
      : 'Very close · Same area';
  }
  const zoneGap = Math.abs(Number(a.zoneCode) - Number(b.zoneCode));
  if (isClosestOverall) {
    return 'This shop is nearer to you';
  }
  if (zoneGap === 1) {
    return 'Nearby area';
  }
  return 'In Kohat';
}

export function formatDistanceLabel(km: number): string {
  return `${km.toFixed(1)} km away`;
}

export function getClosestShopsForLocation(
  locationCode: string
): Array<NearbyShopGuide & { distanceKm: number; proximityScore: number }> {
  return REGISTERED_SHOPS.map((shop) => ({
    ...shop,
    distanceKm: calculateDistanceKm(locationCode, shop.locationCode),
    proximityScore: getProximityScore(locationCode, shop.locationCode),
  })).sort((a, b) => {
    if (a.proximityScore !== b.proximityScore) return a.proximityScore - b.proximityScore;
    return a.distanceKm - b.distanceKm;
  });
}

export function sortResponsesByProximity(
  responses: ShopResponse[],
  customerLocationCode?: string
): ShopResponse[] {
  return [...responses].sort((a, b) => {
    if (a.accepted !== b.accepted) return a.accepted ? -1 : 1;
    if (a.hasItem !== b.hasItem) return a.hasItem ? -1 : 1;
    if (customerLocationCode) {
      const scoreA = getProximityScore(customerLocationCode, a.locationCode);
      const scoreB = getProximityScore(customerLocationCode, b.locationCode);
      if (scoreA !== scoreB) return scoreA - scoreB;
    }
    return a.distanceKm - b.distanceKm;
  });
}
