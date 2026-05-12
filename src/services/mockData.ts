import { Driver, Trip, DailyMetric, DriverPerformance } from '../types';

export const MOCK_DRIVERS: Driver[] = [
  {
    id: '1',
    name: 'Marcus Thorne',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop',
    totalTrips: 124,
    totalDistance: 14500,
    fuelEfficiency: 2.8,
    safetyScore: 94,
    status: 'on-trip',
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&auto=format&fit=crop',
    totalTrips: 98,
    totalDistance: 11200,
    fuelEfficiency: 3.1,
    safetyScore: 98,
    status: 'active',
    rating: 5.0,
  },
  {
    id: '3',
    name: 'David Chen',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop',
    totalTrips: 156,
    totalDistance: 18900,
    fuelEfficiency: 2.6,
    safetyScore: 82,
    status: 'resting',
    rating: 4.7,
  },
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: 'T1',
    driverId: '1',
    date: '2024-05-10',
    startTime: '06:00',
    endTime: '14:30',
    origin: 'Chicago, IL',
    destination: 'Detroit, MI',
    distance: 450,
    fuelConsumed: 160,
    idleTime: 45,
    avgSpeed: 85,
    status: 'completed',
  },
  {
    id: 'T2',
    driverId: '1',
    date: '2024-05-11',
    startTime: '07:30',
    endTime: '12:00',
    origin: 'Detroit, MI',
    destination: 'Cleveland, OH',
    distance: 270,
    fuelConsumed: 95,
    idleTime: 20,
    avgSpeed: 92,
    status: 'completed',
  },
  {
    id: 'T3',
    driverId: '2',
    date: '2024-05-11',
    startTime: '05:00',
    endTime: '18:00',
    origin: 'Austin, TX',
    destination: 'New Orleans, LA',
    distance: 820,
    fuelConsumed: 260,
    idleTime: 60,
    avgSpeed: 88,
    status: 'completed',
  },
];

export const DAILY_STATS: DailyMetric[] = [
  { date: 'May 05', trips: 45, completedTrips: 42, distance: 12400, fuelCost: 4200 },
  { date: 'May 06', trips: 40, completedTrips: 38, distance: 11800, fuelCost: 3950 },
  { date: 'May 07', trips: 48, completedTrips: 45, distance: 14200, fuelCost: 4800 },
  { date: 'May 08', trips: 52, completedTrips: 50, distance: 16500, fuelCost: 5500 },
  { date: 'May 09', trips: 50, completedTrips: 48, distance: 15800, fuelCost: 5200 },
  { date: 'May 10', trips: 55, completedTrips: 52, distance: 17200, fuelCost: 5800 },
  { date: 'May 11', trips: 50, completedTrips: 47, distance: 15200, fuelCost: 5100 },
];

export const MOCK_DRIVER_PERFORMANCE: DriverPerformance[] = [
  {
    driverId: '1',
    driverName: 'Marcus Thorne',
    date: '2024-05-11',
    tripsAssigned: 3,
    tripsCompleted: 3,
    efficiencyScore: 98,
    delayMinutes: 0
  },
  {
    driverId: '2',
    driverName: 'Sarah Jenkins',
    date: '2024-05-11',
    tripsAssigned: 4,
    tripsCompleted: 4,
    efficiencyScore: 100,
    delayMinutes: 0
  },
  {
    driverId: '3',
    driverName: 'David Chen',
    date: '2024-05-11',
    tripsAssigned: 3,
    tripsCompleted: 2,
    efficiencyScore: 85,
    delayMinutes: 45
  },
  {
    driverId: '1',
    driverName: 'Marcus Thorne',
    date: '2024-05-10',
    tripsAssigned: 4,
    tripsCompleted: 4,
    efficiencyScore: 95,
    delayMinutes: 12
  },
  {
    driverId: '2',
    driverName: 'Sarah Jenkins',
    date: '2024-05-10',
    tripsAssigned: 3,
    tripsCompleted: 3,
    efficiencyScore: 99,
    delayMinutes: 5
  },
];
