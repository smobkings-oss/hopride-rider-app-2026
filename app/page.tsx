import Link from "next/link";
import { MapPin, Clock, Shield, Car, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-black/50 mb-8 text-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Now serving NW Ohio
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hop on.<br />
            <span className="gold-text">Ride instantly or schedule.</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Premium rides across Toledo, Perrysburg, Findlay, Fremont, Tiffin and surrounding areas. 
            Tesla fleet. Transparent pricing. Drivers get paid better.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="px-8 py-4 bg-gradient-to-r from-gold-light to-gold text-black font-semibold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-gold/25 flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" /> Instant Ride
            </Link>
            <Link
              href="/book?type=scheduled"
              className="px-8 py-4 border border-gold/50 text-gold font-semibold rounded-xl hover:bg-gold/10 transition flex items-center justify-center gap-2"
            >
              <Clock className="w-5 h-5" /> Schedule Ahead
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: "Instant Hop-On", desc: "Request a ride now and get matched with a nearby driver in minutes." },
            { icon: Clock, title: "Scheduled Rides", desc: "Book ahead for airport runs, appointments, or nights out. No stress." },
            { icon: MapPin, title: "Local NW Ohio", desc: "Built for Toledo metro and surrounding communities. We know the roads." },
            { icon: Shield, title: "Safe & Transparent", desc: "Verified drivers, real-time tracking, clear pricing with no surprises." },
            { icon: Car, title: "Tesla Fleet", desc: "Premium quiet, clean, modern vehicles with local drivers who care." },
          ].map((f, i) => (
            <div key={i} className="p-6 rounded-2xl holographic-border">
              <f.icon className="w-10 h-10 text-gold mb-4" />
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center bg-zinc-950/50">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to hop on?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Drivers earn more. Riders get premium service. Everyone wins in NW Ohio.</p>
        <Link
          href="/book"
          className="inline-block px-10 py-4 bg-gold text-black font-bold rounded-xl hover:bg-gold-light transition text-lg"
        >
          Place a Ride Order
        </Link>
      </section>
    </div>
  );
}
