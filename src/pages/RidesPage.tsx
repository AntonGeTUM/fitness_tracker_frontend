import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRides, deleteRide } from '../api/rides';
import { RideResponse } from '../types/types.ts';
import RideCard from '../components/rides/RideCard';
import RideForm from '../components/rides/RideForm';

export default function RidesPage() {
  const [rides, setRides] = useState<RideResponse[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRides = () => {
    getRides()
      .then(res => setRides(res.data))
      .catch(() => {})
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const handleDelete = async (id: number) => {
    await deleteRide(id);
    setRides(prev => prev.filter(r => r.id !== id));
  };

  const handleCreated = (ride: RideResponse) => {
    setRides(prev => [ride, ...prev]);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-lg font-bold text-gray-900">Cycling API</Link>
        <span className="text-sm text-gray-500">My Rides</span>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Rides</h2>
          <button
            onClick={() => setShowForm(prev => !prev)}
            className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700"
          >
            {showForm ? 'Cancel' : '+ New Ride'}
          </button>
        </div>

        {showForm && (
          <div className="mb-6">
            <RideForm onCreated={handleCreated} />
          </div>
        )}

        {isLoading && <p className="text-sm text-gray-500">Loading...</p>}

        {!isLoading && rides.length === 0 && (
          <p className="text-sm text-gray-500">No rides yet.</p>
        )}

        <div className="space-y-4">
          {rides.map(ride => (
            <RideCard key={ride.id} ride={ride} onDelete={handleDelete} />
          ))}
        </div>
      </main>
    </div>
  );
}