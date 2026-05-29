import { RideResponse } from '../../types/types.ts';

interface Props {
  ride: RideResponse;
  onDelete: (id: number) => void;
}

const formatDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
};

export default function RideCard({ ride, onDelete }: Props) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{ride.title}</h3>
          <p className="text-sm text-gray-500">{ride.date} {ride.rideType && `· ${ride.rideType}`}</p>
        </div>
        <button
          onClick={() => onDelete(ride.id)}
          className="text-sm text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-gray-500">Distance</p>
          <p className="font-medium">{ride.distanceKm.toFixed(1)} km</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Duration</p>
          <p className="font-medium">{formatDuration(ride.durationSeconds)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Avg Speed</p>
          <p className="font-medium">{ride.avgSpeedKmh.toFixed(1)} km/h</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Elevation</p>
          <p className="font-medium">{ride.elevationMeters ?? '—'} m</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Avg Power</p>
          <p className="font-medium">{ride.avgWatts ? `${ride.avgWatts} W` : '—'}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">W/kg</p>
          <p className="font-medium">{ride.wattsPerKg ? ride.wattsPerKg.toFixed(2) : '—'}</p>
        </div>
      </div>
    </div>
  );
}