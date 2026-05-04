'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      // Successfully logged in, redirect to dashboard
      router.push('/dashboard');
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#FFD400] relative overflow-hidden">
      {/* Decorative background blobs for better glassmorphism effect */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-black/10 rounded-full blur-3xl animate-pulse"></div>

      <div className="w-full max-w-md p-8 space-y-6 bg-white/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/40 relative z-10">
        <div className="text-center">
          <img src="/logo_transparent.svg" alt="SolventZ Logo" className="h-64 mx-auto mb-1" />
          <h1 className="text-3xl font-bold text-[#111111]">Admin</h1>
          <p className="mt-1 text-sm text-[#111111]/70">Sign in to access your dashboard</p>
        </div>

        {error && (
          <div className="p-4 text-sm text-red-700 bg-red-100 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mt-1 bg-white/50 backdrop-blur-sm border rounded-lg focus:ring-black focus:border-black border-white/50 outline-none placeholder-[#111111]/40 text-[#111111]"
              placeholder="admin@solventz.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 bg-white/50 backdrop-blur-sm border rounded-lg focus:ring-black focus:border-black border-white/50 outline-none placeholder-[#111111]/40 text-[#111111]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 text-white bg-black rounded-lg hover:bg-gray-900 focus:ring-4 focus:ring-black/20 disabled:opacity-50 transition-all font-semibold shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link href="/signup" className="text-black hover:underline font-bold">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
