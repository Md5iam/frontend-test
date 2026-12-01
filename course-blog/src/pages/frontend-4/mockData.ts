export type ShipmentStatus = 'Delivered' | 'In Transit' | 'Pending' | 'Delayed'

export interface Shipment {
  id: string
  recipient: string
  destination: string
  service: string
  eta: string
  status: ShipmentStatus
  weightKg: number
}

export interface DailyDeliveryPoint {
  day: string
  delivered: number
  dispatched: number
}

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: 'CMS-4092',
    recipient: 'Northside Hardware',
    destination: 'Seattle, WA',
    service: 'Same-Day Express',
    eta: 'Today, 15:30',
    status: 'In Transit',
    weightKg: 3.4,
  },
  {
    id: 'CMS-4091',
    recipient: 'Greenleaf Pharmacy',
    destination: 'Bellevue, WA',
    service: 'Scheduled Fleet',
    eta: 'Delivered, 11:15',
    status: 'Delivered',
    weightKg: 1.2,
  },
  {
    id: 'CMS-4090',
    recipient: 'Harbor Books',
    destination: 'Tacoma, WA',
    service: 'Next-Day Standard',
    eta: 'Tomorrow, 10:00',
    status: 'Pending',
    weightKg: 4.8,
  },
  {
    id: 'CMS-4089',
    recipient: 'Cascade Roasters',
    destination: 'Redmond, WA',
    service: 'Same-Day Express',
    eta: 'Delivered, 09:40',
    status: 'Delivered',
    weightKg: 6.1,
  },
  {
    id: 'CMS-4088',
    recipient: 'Beacon Clinic',
    destination: 'Everett, WA',
    service: 'Priority Medical',
    eta: 'Weather hold (+2h)',
    status: 'Delayed',
    weightKg: 0.9,
  },
  {
    id: 'CMS-4087',
    recipient: 'Cedar & Loom',
    destination: 'Kirkland, WA',
    service: 'Next-Day Standard',
    eta: 'Today, 17:00',
    status: 'In Transit',
    weightKg: 2.5,
  },
]

export const DELIVERIES_OVER_TIME: DailyDeliveryPoint[] = [
  { day: 'Mon', delivered: 142, dispatched: 158 },
  { day: 'Tue', delivered: 168, dispatched: 180 },
  { day: 'Wed', delivered: 194, dispatched: 210 },
  { day: 'Thu', delivered: 176, dispatched: 192 },
  { day: 'Fri', delivered: 228, dispatched: 245 },
  { day: 'Sat', delivered: 185, dispatched: 198 },
  { day: 'Sun', delivered: 134, dispatched: 144 },
]
