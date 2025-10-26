'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    // Handle register logic here
    console.log('Register attempt:', { email, password, fullName, agreeTerms });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-indigo-900 via-slate-900 to-green-900">
      {/* Magical Forest Background */}
      <div className="absolute inset-0">
        {/* Moon */}
        <div className="absolute top-20 right-32 w-24 h-24 bg-yellow-100 rounded-full shadow-2xl shadow-yellow-200 animate-pulse">
          <div className="absolute top-4 left-6 w-2 h-2 bg-gray-300 rounded-full"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-gray-300 rounded-full"></div>
          <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        {/* Trees */}
        <div className="absolute bottom-0 left-0 w-full h-96">
          {/* Tree silhouettes */}
          <div className="absolute bottom-0 left-10 w-8 h-64 bg-green-800 rounded-t-full transform -rotate-12"></div>
          <div className="absolute bottom-0 left-32 w-12 h-80 bg-green-800 rounded-t-full transform rotate-6"></div>
          <div className="absolute bottom-0 left-64 w-10 h-72 bg-green-800 rounded-t-full transform -rotate-3"></div>
          <div className="absolute bottom-0 right-32 w-14 h-88 bg-green-800 rounded-t-full transform rotate-12"></div>
          <div className="absolute bottom-0 right-64 w-9 h-76 bg-green-800 rounded-t-full transform -rotate-8"></div>
          <div className="absolute bottom-0 right-96 w-11 h-84 bg-green-800 rounded-t-full transform rotate-4"></div>
          
          {/* More trees for depth */}
          <div className="absolute bottom-0 left-20 w-6 h-48 bg-green-900 rounded-t-full transform -rotate-6"></div>
          <div className="absolute bottom-0 left-48 w-8 h-56 bg-green-900 rounded-t-full transform rotate-8"></div>
          <div className="absolute bottom-0 right-48 w-7 h-52 bg-green-900 rounded-t-full transform -rotate-4"></div>
          <div className="absolute bottom-0 right-20 w-9 h-60 bg-green-900 rounded-t-full transform rotate-10"></div>
        </div>

        {/* Fireflies */}
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-2/3 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/4 left-1/2 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-1/2 right-1/2 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '2.5s' }}></div>
      </div>

      {/* Register Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md border border-white/20 shadow-2xl">
          <h1 className="text-3xl font-bold text-white text-center mb-8">
            Register
          </h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                required
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                required
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                required
              />
            </div>
            
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 text-green-600 bg-white/20 border-white/30 rounded focus:ring-green-500 focus:ring-2 mt-1"
              />
              <label htmlFor="terms" className="ml-2 text-white/80 text-sm">
                I agree to the terms and conditions
              </label>
            </div>
            
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              REGISTER
            </button>
          </form>
          
          <div className="mt-6 text-center space-y-3">
            <p className="text-white/70 text-sm">
              Already have an account?{' '}
              <Link 
                href="/login" 
                className="text-green-400 hover:text-green-300 font-semibold underline"
              >
                Login
              </Link>
            </p>
            <Link 
              href="/" 
              className="block text-white/70 hover:text-white text-sm underline"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
