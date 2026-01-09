// bus ticketing/steps/constants.ts
import { Smartphone } from 'lucide-react';

export const ZAMBIAN_CITIES = [
  'Lusaka', 'Ndola', 'Kitwe', 'Livingstone', 'Chipata', 
  'Solwezi', 'Kabwe', 'Chingola', 'Mufulira', 'Kasama'
];

export interface BusTrip {
  id: string;
  operator: string;
  type: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  seatsAvailable: number;
  rating: number;
  station: string;
  color: string;
  distance: string;
  stops: string[];
}

export const MOCK_BUSES: BusTrip[] = [
  {
    id: '1',
    operator: 'Daily Mail',
    type: 'Luxury Coach',
    departureTime: '06:00',
    arrivalTime: '10:30',
    duration: '4h 30m',
    price: 280,
    seatsAvailable: 12,
    rating: 4.8,
    station: 'Intercity Terminus, Lusaka',
    color: 'bg-[rgb(0,172,238)]',
    distance: '316 km',
    stops: ['Kabwe', 'Kapiri Mposhi', 'Ndola']
  },
  {
    id: '2',
    operator: 'Daily Mail',
    type: 'Executive',
    departureTime: '08:30',
    arrivalTime: '13:15',
    duration: '4h 45m',
    price: 350,
    seatsAvailable: 5,
    rating: 4.9,
    station: 'Levy Junction Mall',
    color: 'bg-slate-800',
    distance: '316 km',
    stops: ['Chibombo', 'Kabwe', 'Kapiri Mposhi']
  },
  {
    id: '3',
    operator: 'Daily Mail',
    type: 'Standard',
    departureTime: '14:00',
    arrivalTime: '19:00',
    duration: '5h 00m',
    price: 220,
    seatsAvailable: 24,
    rating: 4.2,
    station: 'Intercity Terminus, Lusaka',
    color: 'bg-[rgb(0,172,238)]',
    distance: '316 km',
    stops: ['Kabwe', 'Kapiri Mposhi', 'Ndola', 'Kitwe']
  }
];

export interface MobileMoneyProvider {
  id: string;
  name: string;
  iconName: string; // Just store the icon name
  colors: string;
}

export const MOBILE_MONEY_PROVIDERS: MobileMoneyProvider[] = [
  { 
    id: 'mtn', 
    name: 'MTN Mobile Money', 
    iconName: 'Smartphone',
    colors: 'bg-yellow-500 hover:bg-yellow-600'
  },
  { 
    id: 'airtel', 
    name: 'Airtel Money', 
    iconName: 'Smartphone',
    colors: 'bg-red-500 hover:bg-red-600'
  },
  { 
    id: 'zamtel', 
    name: 'Zamtel Kwacha', 
    iconName: 'Smartphone',
    colors: 'bg-blue-500 hover:bg-blue-600'
  },
  { 
    id: 'kazang', 
    name: 'Kazang', 
    iconName: 'Smartphone',
    colors: 'bg-green-500 hover:bg-green-600'
  }
];