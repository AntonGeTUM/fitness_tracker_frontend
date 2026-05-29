import client from './client';
import { RideResponse, RecordsResponse } from '../types/types.ts';

export const getRides = (params?: { from?: string; to?: string; minDistanceKm?: number; rideType?: string }) =>
  client.get<RideResponse[]>('/rides', { params });

export const getRide = (id: number) =>
  client.get<RideResponse>(`/rides/${id}`);

export const createRide = (data: {
  title: string;
  date: string;
  distanceKm: number;
  durationSeconds: number;
  elevationMeters?: number;
  avgWatts?: number;
  avgHeartRate?: number;
  rideType?: string;
}) => client.post<RideResponse>('/rides', data);

export const deleteRide = (id: number) =>
  client.delete(`/rides/${id}`);

export const getRecords = (period: 'alltime' | 'season' | 'last90' = 'alltime') =>
  client.get<RecordsResponse>('/records', { params: { period } });
