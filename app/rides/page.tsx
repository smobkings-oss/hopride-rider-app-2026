'use client';

import { useState, useEffect } from 'react';
import { Car, Clock, MapPin } from 'lucide-react';

interface Ride {
  id: string;
  type: 'instant' | 'scheduled';
  pickup: string;
  dropoff: string;
  status: string;
  fare: number;
  createdAt: string;
}

export default function MyRides() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In production: fetch from Supabase
    setTimeout(() => {
      setRides([
        {
          id: '1',
          type: 'instant',
          pickup: 'Downtown Toledo',
          dropoff: 'Toledo Express Airport',
          status: 'completed',
          fare: 28.50,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          type: 'scheduled',
          pickup: 'Perrysburg',
          dropoff: 'Fifth Third Field',
          status: 'requested',
          fare: 15.00,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20">Loading rides...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Rides</h1>
      
      {rides.length === 0 ? (
        <p className="text-gray-400 text-center py-12">No rides yet. Book your first one!</p>
      ) : (
        <div className="space-y-4">
          {rides.map((ride) => (
            <div key={ride.id} className="p-6 rounded-2xl holographic-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Car className="w-5 h-5 text-gold" />
                  <span className="font-semibold capitalize">{ride.type} Ride</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  ride.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-gold/20 text-gold'
                }`}>
                  {ride.status}
                </span>
              </div>
              <div className="space-y-1 text-sm text-gray-300">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {ride.pickup} → {ride.dropoff}</div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {new Date(ride.createdAt).toLocaleString()}</div>
                <div className="font-semibold text-gold">${ride.fare.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
