import { useState } from 'react';
import { createRide } from '../../api/rides';
import { RideResponse } from '../../types/types.ts';

interface Props {
  onCreated: (ride: RideResponse) => void;
}

export default function RideForm({ onCreated }: Props) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [distanceKm, setDistanceKm] = useState('');
  const [durationSeconds, setDurationSeconds] = useState('');
  const [elevationMeters, setElevationMeters] = useState('');
  const [avgWatts, setAvgWatts] = useState('');
  const [avgHeartRate, setAvgHeartRate] = useState('');
  const [rideType, setRideType] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await createRide({
        title,
        date,
        distanceKm: Number(distanceKm),
        durationSeconds: Number(durationSeconds),
        elevationMeters: elevationMeters ? Number(elevationMeters) : undefined,
        avgWatts: avgWatts ? Number(avgWatts) : undefined,
        avgHeartRate: avgHeartRate ? Number(avgHeartRate) : undefined,
        rideType: rideType || undefined,
      });
      onCreated(res.data);
    } catch {
      setError('Failed to create ride.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="font-semibold text-gray-900 mb-4">New Ride</h3>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Distance (km)</label>
            <input
              type="number"
              step="0.1"
              value={distanceKm}
              onChange={e => setDistanceKm(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (seconds)</label>
            <input
              type="number"
              value={durationSeconds}
              onChange={e => setDurationSeconds(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Elevation (m) <span className="text-gray-400">optional</span></label>
            <input
              type="number"
              value={elevationMeters}
              onChange={e => setElevationMeters(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Avg Power (W) <span className="text-gray-400">optional</span></label>
            <input
              type="number"
              value={avgWatts}
              onChange={e => setAvgWatts(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Avg HR <span className="text-gray-400">optional</span></label>
            <input
              type="number"
              value={avgHeartRate}
              onChange={e => setAvgHeartRate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ride Type <span className="text-gray-400">optional</span></label>
            <select
              value={rideType}
              onChange={e => setRideType(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">—</option>
              <option value="ROAD">Road</option>
              <option value="GRAVEL">Gravel</option>
              <option value="MTB">MTB</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 rounded text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : 'Save Ride'}
        </button>
      </form>
    </div>
  );
}