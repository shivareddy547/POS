import { TableData, ZoneData, ReservationData, WaitlistEntry, CustomerHistory, StaffMember, AnalyticsData } from './types';

export const mockTables: TableData[] = [
  {
    id: 'T1',
    name: 'Table 1',
    type: 'standard',
    shape: 'circle',
    seats: { min: 2, max: 4 },
    dimensions: { width: 60, height: 60 },
    position: { x: 50, y: 50 },
    status: 'available',
    zoneId: 'main-dining',
    canMerge: true
  },
  {
    id: 'T2',
    name: 'Table 2',
    type: 'standard',
    shape: 'square',
    seats: { min: 4, max: 6 },
    dimensions: { width: 70, height: 70 },
    position: { x: 150, y: 50 },
    status: 'occupied',
    zoneId: 'main-dining',
    canMerge: true,
    currentParty: {
      id: 'P1',
      name: 'Smith Family',
      size: 5,
      serverId: 'S1',
      orderStatus: 'main-course'
    },
    estimatedDeparture: '19:45'
  },
  {
    id: 'T3',
    name: 'Table 3',
    type: 'booth',
    shape: 'booth',
    seats: { min: 4, max: 6 },
    dimensions: { width: 80, height: 60 },
    position: { x: 250, y: 50 },
    status: 'reserved',
    zoneId: 'main-dining',
    canMerge: false
  },
  {
    id: 'B1',
    name: 'Booth 1',
    type: 'booth',
    shape: 'rectangle',
    seats: { min: 6, max: 8 },
    dimensions: { width: 90, height: 70 },
    position: { x: 50, y: 150 },
    status: 'available',
    zoneId: 'patio',
    canMerge: true
  },
  {
    id: 'BAR1',
    name: 'Bar Seat 1',
    type: 'bar',
    shape: 'circle',
    seats: { min: 1, max: 1 },
    dimensions: { width: 40, height: 40 },
    position: { x: 400, y: 50 },
    status: 'occupied',
    zoneId: 'bar-area',
    canMerge: false,
    currentParty: {
      id: 'P2',
      name: 'John Doe',
      size: 1,
      orderStatus: 'dessert'
    }
  },
  {
    id: 'HT1',
    name: 'High Top 1',
    type: 'high-top',
    shape: 'circle',
    seats: { min: 2, max: 4 },
    dimensions: { width: 55, height: 55 },
    position: { x: 200, y: 200 },
    status: 'cleaning',
    zoneId: 'bar-area',
    canMerge: true
  },
  {
    id: 'PR1',
    name: 'Private Room',
    type: 'private',
    shape: 'rectangle',
    seats: { min: 8, max: 12 },
    dimensions: { width: 120, height: 100 },
    position: { x: 350, y: 150 },
    status: 'reserved',
    zoneId: 'private-dining',
    canMerge: true
  }
];

export const mockZones: ZoneData[] = [
  {
    id: 'main-dining',
    name: 'Main Dining',
    color: '#3b82f6',
    position: { x: 30, y: 30, width: 300, height: 200 },
    capacity: 40,
    attributes: ['indoor', 'non-smoking']
  },
  {
    id: 'patio',
    name: 'Patio',
    color: '#10b981',
    position: { x: 30, y: 150, width: 200, height: 200 },
    capacity: 30,
    attributes: ['outdoor', 'smoking-allowed']
  },
  {
    id: 'bar-area',
    name: 'Bar Area',
    color: '#8b5cf6',
    position: { x: 350, y: 30, width: 200, height: 200 },
    capacity: 20,
    attributes: ['indoor', 'bar-seating']
  },
  {
    id: 'private-dining',
    name: 'Private Dining',
    color: '#f59e0b',
    position: { x: 350, y: 150, width: 150, height: 120 },
    capacity: 15,
    attributes: ['indoor', 'private', 'vip']
  }
];

export const mockReservations: ReservationData[] = [
  {
    id: 'R1',
    customerName: 'John Smith',
    contactNumber: '+1234567890',
    email: 'john@example.com',
    partySize: 4,
    adults: 4,
    children: 0,
    date: '2024-01-15',
    time: '19:00',
    duration: 1.5,
    tableId: 'T3',
    status: 'confirmed',
    source: 'website',
    specialRequests: ['anniversary']
  },
  {
    id: 'R2',
    customerName: 'Jane Doe',
    contactNumber: '+1234567891',
    partySize: 2,
    adults: 2,
    children: 0,
    date: '2024-01-15',
    time: '20:30',
    duration: 1.5,
    tableId: 'T1',
    status: 'pending',
    source: 'phone',
    specialRequests: ['window seat']
  },
  {
    id: 'R3',
    customerName: 'Company Party',
    contactNumber: '+1234567892',
    email: 'events@company.com',
    partySize: 10,
    adults: 10,
    children: 0,
    date: '2024-01-15',
    time: '18:00',
    duration: 3,
    tableId: 'PR1',
    status: 'confirmed',
    source: 'app',
    specialRequests: ['birthday cake', 'separate checks']
  },
  {
    id: 'R4',
    customerName: 'Regular Customer',
    contactNumber: '+1234567893',
    partySize: 6,
    adults: 4,
    children: 2,
    date: '2024-01-16',
    time: '19:30',
    duration: 2,
    tableId: 'B1',
    status: 'confirmed',
    source: 'website',
    deposit: 50
  }
];

export const mockWaitlist: WaitlistEntry[] = [
  {
    id: 'W1',
    customerName: 'Alice Johnson',
    contactNumber: '+1234567900',
    partySize: 3,
    checkInTime: '19:15',
    estimatedWaitTime: 25,
    status: 'waiting',
    willingToSitAtBar: true,
    willingToSplit: false,
    vip: false
  },
  {
    id: 'W2',
    customerName: 'Bob Wilson',
    contactNumber: '+1234567901',
    partySize: 2,
    checkInTime: '19:20',
    estimatedWaitTime: 30,
    status: 'notified',
    willingToSitAtBar: true,
    willingToSplit: false,
    vip: false
  },
  {
    id: 'W3',
    customerName: 'VIP Guest',
    contactNumber: '+1234567902',
    partySize: 4,
    checkInTime: '19:25',
    estimatedWaitTime: 15,
    status: 'waiting',
    willingToSitAtBar: false,
    willingToSplit: false,
    vip: true,
    notes: 'Regular customer, prefers booth'
  },
  {
    id: 'W4',
    customerName: 'Family Group',
    contactNumber: '+1234567903',
    partySize: 8,
    checkInTime: '19:10',
    estimatedWaitTime: 45,
    status: 'arrived',
    willingToSitAtBar: false,
    willingToSplit: true,
    vip: false,
    notes: 'Waiting for private room'
  }
];

export const mockCustomers: CustomerHistory[] = [
  {
    id: 'C1',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '+1234567890',
    totalVisits: 12,
    lastVisit: '2024-01-10',
    averagePartySize: 3.5,
    preferredTable: 'T3',
    specialOccasions: ['anniversary'],
    allergies: ['peanuts'],
    notes: 'Prefers quiet corner table'
  },
  {
    id: 'C2',
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+1234567891',
    totalVisits: 8,
    lastVisit: '2024-01-12',
    averagePartySize: 2,
    preferredTable: 'window seat',
    specialOccasions: [],
    allergies: [],
    notes: 'Regular lunch customer'
  },
  {
    id: 'C3',
    name: 'VIP Guest',
    email: 'vip@example.com',
    phone: '+1234567902',
    totalVisits: 25,
    lastVisit: '2024-01-14',
    averagePartySize: 4,
    preferredTable: 'PR1',
    specialOccasions: ['birthday', 'anniversary'],
    allergies: ['shellfish'],
    notes: 'High-value customer, comp dessert on birthdays'
  }
];

export const mockStaff: StaffMember[] = [
  {
    id: 'S1',
    name: 'Sarah Johnson',
    role: 'server',
    section: 'Main Dining',
    tablesAssigned: ['T1', 'T2', 'T3'],
    shiftStart: '16:00',
    shiftEnd: '23:00',
    performance: {
      tablesServed: 8,
      averageTurnover: 45,
      customerRating: 4.8
    }
  },
  {
    id: 'S2',
    name: 'Mike Wilson',
    role: 'server',
    section: 'Bar Area',
    tablesAssigned: ['BAR1', 'HT1'],
    shiftStart: '17:00',
    shiftEnd: '01:00',
    performance: {
      tablesServed: 6,
      averageTurnover: 35,
      customerRating: 4.6
    }
  },
  {
    id: 'H1',
    name: 'Emily Davis',
    role: 'host',
    section: 'All',
    tablesAssigned: [],
    shiftStart: '15:00',
    shiftEnd: '22:00',
    performance: {
      tablesServed: 0,
      averageTurnover: 0,
      customerRating: 4.9
    }
  }
];

export const mockAnalytics: AnalyticsData = {
  hourlyOccupancy: [
    { hour: '17:00', occupancy: 30, reservations: 5, walkIns: 3 },
    { hour: '18:00', occupancy: 60, reservations: 8, walkIns: 5 },
    { hour: '19:00', occupancy: 85, reservations: 12, walkIns: 8 },
    { hour: '20:00', occupancy: 90, reservations: 10, walkIns: 10 },
    { hour: '21:00', occupancy: 75, reservations: 8, walkIns: 7 },
    { hour: '22:00', occupancy: 50, reservations: 5, walkIns: 4 }
  ],
  turnoverData: [
    { day: 'Monday', averageTurnover: 55, peakHour: '19:00', capacityUtilization: 65 },
    { day: 'Tuesday', averageTurnover: 50, peakHour: '19:30', capacityUtilization: 70 },
    { day: 'Wednesday', averageTurnover: 52, peakHour: '20:00', capacityUtilization: 75 },
    { day: 'Thursday', averageTurnover: 48, peakHour: '20:30', capacityUtilization: 85 },
    { day: 'Friday', averageTurnover: 45, peakHour: '19:00', capacityUtilization: 95 },
    { day: 'Saturday', averageTurnover: 40, peakHour: '20:00', capacityUtilization: 100 }
  ],
  waitlistMetrics: {
    conversionRate: 85,
    averageWaitTime: 28,
    noShowRate: 15
  }
};
