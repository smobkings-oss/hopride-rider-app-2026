'use client';

import { useState, useEffect } from 'react';
import { MapPin, Clock, Calendar, Navigation, DollarSign, Loader2, Zap } from 'lucide-react';

type RideType = 'instant' | 'scheduled';

export default function BookRide() {
  const [rideType, setRideType] = useState<RideType>('instant');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [estimate, setEstimate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [usingLocation, setUsingLocation] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('type') === 'scheduled') setRideType('scheduled');
  }, []);

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    setUsingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPickup(`Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`);
        setUsingLocation(false);
        calculateEstimate();
      },
      () => {
        alert('Unable to retrieve your location. Please enter address manually.');
        setUsingLocation(false);
      }
    );
  };

  const calculateEstimate = () => {
    if (!pickup || !dropoff) return;
    const base = 8.5;
    const distanceFactor = Math.random() * 18 + 4;
    const surge = rideType === 'instant' ? 1.0 : 1.12;
    const fare = Math.round((base + distanceFactor) * surge * 100) / 100;
    setEstimate(fare);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !dropoff) return;
    if (rideType === 'scheduled' && (!scheduledDate || !scheduledTime)) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center p-8 rounded-2xl holographic-border">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <Navigation className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Ride Requested!</h2>
          <p className="text-gray-400 mb-4">
            {rideType === 'instant' 
              ? 'Matching you with a nearby driver now...' 
              : `Your ride is scheduled for ${scheduledDate} at ${scheduledTime}.`}
          </p>
          {estimate && (
            <p className="text-gold font-semibold text-xl mb-6">
              Estimated fare: ${estimate.toFixed(2)}
            </p>
          )}
          <button
            onClick={() => {
              setSubmitted(false);
              setPickup('');
              setDropoff('');
              setEstimate(null);
            }}
            className="px-6 py-3 border border-gold/50 rounded-xl hover:bg-gold/10 transition"
          >
            Book Another Ride
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
        Book Your <span className="gold-text">Ride</span>
      </h1>
      <p className="text-center text-gray-400 mb-8">Instant hop-on or schedule ahead across NW Ohio</p>

      <div className="flex p-1 bg-zinc-900 rounded-xl mb-8 border border-gold/20">
        <button
          onClick={() => setRideType('instant')}
          className={`flex-1 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
            rideType === 'instant' 
              ? 'bg-gold text-black' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Zap className="w-4 h-4" /> Instant Ride
        </button>
        <button
          onClick={() => setRideType('scheduled')}
          className={`flex-1 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
            rideType === 'scheduled' 
              ? 'bg-gold text-black' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" /> Schedule Ahead
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
            <MapPin className="w-4 h-4 text-gold" /> Pickup Location
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter pickup address"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              onBlur={calculateEstimate}
              className="flex-1 px-4 py-3 bg-zinc-900 border border-gold/30 rounded-xl focus:border-gold focus:outline-none transition"
              required
            />
            <button
              type="button"
              onClick={useCurrentLocation}
              disabled={usingLocation}
              className="px-4 py-3 border border-gold/40 rounded-xl hover:bg-gold/10 transition text-sm whitespace-nowrap"
            >
              {usingLocation ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Use Current'}
            </button>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
            <MapPin className="w-4 h-4 text-gold" /> Dropoff Location
          </label>
          <input
            type="text"
            placeholder="Where are you going?"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            onBlur={calculateEstimate}
            className="w-full px-4 py-3 bg-zinc-900 border border-gold/30 rounded-xl focus:border-gold focus:outline-none transition"
            required
          />
        </div>

        {rideType === 'scheduled' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                <Calendar className="w-4 h-4 text-gold" /> Date
              </label>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-gold/30 rounded-xl focus:border-gold focus:outline-none"
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                <Clock className="w-4 h-4 text-gold" /> Time
              </label>
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-gold/30 rounded-xl focus:border-gold focus:outline-none"
                required
              />
            </div>
          </div>
        )}

        {estimate && (
          <div className="p-4 rounded-xl border border-gold/30 bg-gold/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-gold" />
              <span>Estimated Fare</span>
            </div>
            <span className="text-2xl font-bold text-gold">${estimate.toFixed(2)}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !pickup || !dropoff || (rideType === 'scheduled' && (!scheduledDate || !scheduledTime))}
          className="w-full py-4 bg-gradient-to-r from-gold-light to-gold text-black font-bold text-lg rounded-xl hover:opacity-90 disabled:opacity-50 transition shadow-lg shadow-gold/20 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Requesting...
            </>
          ) : rideType === 'instant' ? (
            'Request Instant Ride'
          ) : (
            'Schedule Ride'
          )}
        </button>
      </form>

      <p className="text-center text-xs text-gray-500 mt-6">
        By requesting a ride you agree to our terms. Drivers are independent contractors. 
        Service area: NW Ohio (Toledo metro and surrounding areas).
      </p>
    </div>
  );
}
