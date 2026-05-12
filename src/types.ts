export interface Driver {
  id: string;
  name: string;
  avatar: string;
  totalTrips: number;
  totalDistance: number; // km
  fuelEfficiency: number; // km/L
  safetyScore: number; // 0-100
  status: 'active' | 'resting' | 'on-trip';
  rating: number;
}

export interface Trip {
  id: string;
  driverId: string;
  date: string;
  startTime: string;
  endTime: string;
  origin: string;
  destination: string;
  distance: number;
  fuelConsumed: number;
  idleTime: number; // minutes
  avgSpeed: number;
  status: 'completed' | 'delayed' | 'in-progress';
}

export interface DailyMetric {
  date: string;
  trips: number;
  completedTrips: number;
  distance: number;
  fuelCost: number;
}

export interface DriverPerformance {
  driverId: string;
  driverName: string;
  date: string;
  tripsAssigned: number;
  tripsCompleted: number;
  efficiencyScore: number;
  delayMinutes: number;
}
