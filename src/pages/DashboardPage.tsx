import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getRecords } from '../api/rides';
import { RecordsResponse } from '../types/types.ts';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [records, setRecords] = useState<RecordsResponse | null>(null);

  useEffect(() => {
    getRecords('alltime')
      .then(res => setRecords(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-bold text-gray-900">Cycling API</h1>
        <div className="flex items-center gap-4">
          <Link to="/rides" className="text-sm text-blue-600 hover:underline">My Rides</Link>
          <span className="text-sm text-gray-600">{user?.email}</span>
          <button
            onClick={logout}
            className="text-sm text-red-600 hover:underline"
          >
            Sign out
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}
        </h2>

        {user && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm text-gray-500">Weight</p>
              <p className="text-xl font-semibold">{user.weightKg ? `${user.weightKg} kg` : '—'}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm text-gray-500">FTP</p>
              <p className="text-xl font-semibold">{user.ftpWatts ? `${user.ftpWatts} W` : '—'}</p>
            </div>
          </div>
        )}

        {records && (
          <>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">All-time Records</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg shadow p-4">
                <p className="text-sm text-gray-500">Longest Ride</p>
                <p className="text-xl font-semibold">{records.longestDistanceKm.toFixed(1)} km</p>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <p className="text-sm text-gray-500">Most Elevation</p>
                <p className="text-xl font-semibold">{records.mostElevationMeters} m</p>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <p className="text-sm text-gray-500">Highest Avg Power</p>
                <p className="text-xl font-semibold">{records.highestAvgWatts ? `${records.highestAvgWatts} W` : '—'}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <p className="text-sm text-gray-500">Highest Avg Speed</p>
                <p className="text-xl font-semibold">{records.highestAvgSpeedKmh.toFixed(1)} km/h</p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}