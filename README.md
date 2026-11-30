# HopRide | A2B Rides Rider App

Premium local ride-hailing platform focused on NW Ohio. Riders can place **instant** or **scheduled** ride orders.

## Tech Stack
- **Next.js 16** (App Router) + TypeScript + Tailwind CSS v4
- **Supabase** (Auth, Postgres + PostGIS, Realtime)
- Ready for **Capacitor** native iOS/Android wrapping
- Black / Gold / Holographic branding

## Features (MVP)
- Instant ride requests with current location support
- Scheduled rides (date + time picker with min date)
- Magic link authentication (placeholder)
- Ride estimate (placeholder - ready for Google Distance Matrix)
- My Rides history page
- Clean black/gold UI optimized for mobile
- Full Supabase schema with RLS, PostGIS, driver locations, ride status flow

## Quick Start

1. **Clone & install**
   ```bash
   npm install
   ```

2. **Environment**
   Copy `.env.example` to `.env.local` and fill in your Supabase keys:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Database**
   - Create a Supabase project
   - Run `supabase/schema.sql` in the SQL Editor
   - Enable Realtime on `rides` and `driver_locations` tables

4. **Run**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Next Steps
- [ ] Real Google Maps / Mapbox autocomplete + geocoding
- [ ] Live driver matching + Supabase Realtime tracking
- [ ] Stripe payments + Connect for driver payouts
- [ ] Driver app screens (accept ride, navigation, status updates)
- [ ] Admin dashboard (live map, user management)
- [ ] Capacitor build for App Store / Google Play
- [ ] Push notifications
- [ ] Surge pricing
- [ ] Tesla fleet integration

## Deployment
- Web: Vercel (recommended)
- Marketing site: Keep on GoDaddy
- Mobile: Capacitor → TestFlight / Play Console

**Service areas**: Toledo, Perrysburg, Findlay, Fremont, Tiffin, Maumee, Holland, and surrounding NW Ohio / SE Michigan.

Built driver-first. Premium for riders. Local by design.
