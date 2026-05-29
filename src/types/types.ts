export interface AuthResponse {
  token: string;
}

export interface UserResponse {
  id: number;
  email: string;
  weightKg: number | null;
  ftpWatts: number | null;
  createdAt: string;
}

export interface RideResponse {
  id: number;
  title: string;
  date: string;
  distanceKm: number;
  durationSeconds: number;
  elevationMeters: number | null;
  avgWatts: number | null;
  avgHeartRate: number | null;
  rideType: 'ROAD' | 'GRAVEL' | 'MTB' | null;
  avgSpeedKmh: number;
  wattsPerKg: number | null;
  createdAt: string;
}

export interface RecordsResponse {
  longestDistanceKm: number;
  mostElevationMeters: number;
  highestAvgWatts: number;
  highestAvgSpeedKmh: number;
}