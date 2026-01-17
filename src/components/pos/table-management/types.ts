export interface TableData {
  id: string;
  name: string;
  type: 'standard' | 'booth' | 'bar' | 'high-top' | 'private';
  shape: 'circle' | 'square' | 'rectangle' | 'booth';
  seats: {
    min: number;
    max: number;
  };
  dimensions: {
    width: number;
    height: number;
  };
  position: {
    x: number;
    y: number;
  };
  status: 'available' | 'occupied' | 'reserved' | 'cleaning' | 'hold';
  zoneId: string;
  canMerge: boolean;
  currentParty?: {
    id: string;
    name: string;
    size: number;
    serverId?: string;
    orderStatus?: 'not-ordered' | 'appetizers' | 'main-course' | 'dessert' | 'billed';
  };
  estimatedDeparture?: string;
  notes?: string;
}

export interface ZoneData {
  id: string;
  name: string;
  color: string;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  capacity: number;
  attributes: string[];
}

export interface ReservationData {
  id: string;
  customerName: string;
  contactNumber: string;
  email?: string;
  partySize: number;
  adults: number;
  children: number;
  date: string;
  time: string;
  duration: number;
  tableId: string;
  tablePreference?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'no-show';
  source: 'phone' | 'website' | 'app' | 'walk-in';
  specialRequests?: string[];
  deposit?: number;
  notes?: string;
}

export interface WaitlistEntry {
  id: string;
  customerName: string;
  contactNumber: string;
  partySize: number;
  checkInTime: string;
  estimatedWaitTime: number;
  actualWaitTime?: number;
  status: 'waiting' | 'notified' | 'arrived' | 'seated' | 'no-show';
  tablePreference?: string;
  zonePreference?: string;
  willingToSitAtBar: boolean;
  willingToSplit: boolean;
  vip: boolean;
  notes?: string;
}

export interface CustomerHistory {
  id: string;
  name: string;
  email?: string;
  phone: string;
  totalVisits: number;
  lastVisit: string;
  averagePartySize: number;
  preferredTable?: string;
  specialOccasions: string[];
  allergies?: string[];
  notes?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'server' | 'host' | 'manager' | 'admin';
  section: string;
  tablesAssigned: string[];
  shiftStart: string;
  shiftEnd: string;
  performance: {
    tablesServed: number;
    averageTurnover: number;
    customerRating: number;
  };
}

export interface AnalyticsData {
  hourlyOccupancy: Array<{
    hour: string;
    occupancy: number;
    reservations: number;
    walkIns: number;
  }>;
  turnoverData: Array<{
    day: string;
    averageTurnover: number;
    peakHour: string;
    capacityUtilization: number;
  }>;
  waitlistMetrics: {
    conversionRate: number;
    averageWaitTime: number;
    noShowRate: number;
  };
}
