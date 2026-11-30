'use client';

import { useState } from 'react';
import { Mail, Loader2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // In production: await supabase.auth.signInWithOtp({ email })
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    setLoading(false);
  };

  if (sent) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center p-8 rounded-2xl holographic-border">
          <Mail className="w-12 h-12 text-gold mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Check your email</h2>
          <p className="text-gray-400">We sent a magic link to {email}. Click it to sign in.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full p-8 rounded-2xl holographic-border">
        <h1 className="text-3xl font-bold mb-2 text-center gold-text">Sign In</h1>
        <p className="text-center text-gray-400 mb-8">Enter your email to receive a magic link</p>
        
        <form onSubmit={handleMagicLink} className="space-y-4">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-zinc-900 border border-gold/30 rounded-xl focus:border-gold focus:outline-none"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gold text-black font-semibold rounded-xl hover:bg-gold-light disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Magic Link'}
          </button>
        </form>
      </div>
    </div>
  );
}
