'use client';

import { useState } from 'react';
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  const [balance] = useState(11000);
  const [points] = useState(4500);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-indigo-900 via-slate-900 to-green-900">
      {/* Magical Forest Background */}
      <div className="absolute inset-0">
        {/* Moon */}
        <div className="absolute top-20 left-32 w-24 h-24 bg-yellow-100 rounded-full shadow-2xl shadow-yellow-200 animate-pulse">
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

        {/* Water/Lake */}
        <div className="absolute bottom-0 left-0 w-1/2 h-32 bg-blue-800/30 rounded-t-full"></div>
        <div className="absolute bottom-0 left-4 w-3 h-3 bg-gray-600 rounded-full"></div>
        <div className="absolute bottom-2 left-8 w-2 h-2 bg-green-600 rounded-full"></div>
        <div className="absolute bottom-1 left-12 w-2.5 h-2.5 bg-green-600 rounded-full"></div>

        {/* Fireflies */}
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-2/3 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/4 left-1/2 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-1/2 right-1/2 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '2.5s' }}></div>
        <div className="absolute bottom-8 left-16 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-12 left-24 w-2 h-2 bg-yellow-300 rounded-full animate-ping" style={{ animationDelay: '1.2s' }}></div>
      </div>

      {/* Transparent Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">👤</span>
            </div>
            <span className="text-white text-xl font-bold">{balance.toLocaleString()}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-yellow-400 text-lg">❤️</span>
            <span className="text-white text-xl font-bold">{points.toLocaleString()}</span>
          </div>
          
          <button 
            onClick={toggleSidebar}
            className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-lg transition-colors"
          >
            <div className="space-y-1">
              <div className="w-6 h-0.5 bg-white/70"></div>
              <div className="w-6 h-0.5 bg-white/70"></div>
              <div className="w-6 h-0.5 bg-white/70"></div>
            </div>
          </button>
        </div>
      </div>

      {/* Right Side Panel */}
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-20 bg-black/20 backdrop-blur-sm rounded-2xl p-4 w-16">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-white text-sm">14|| 251</div>
          <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg">
            <div className="w-0 h-0 border-l-4 border-l-white border-y-4 border-y-transparent ml-1"></div>
          </div>
          <div className="flex flex-col space-y-2">
            <div className="w-2 h-8 bg-white/30 rounded-full"></div>
            <div className="w-2 h-8 bg-white/60 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 pt-20 pb-32 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              Forest Double
            </h1>
            <p className="text-white/70 text-xl max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Login Section */}
          <div className="text-center mb-16">
            <Link
              href="/login"
              className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Login to Your Account
            </Link>
          </div>

          {/* Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-white text-lg font-semibold mb-2">Account Balance</h3>
              <p className="text-green-400 text-2xl font-bold">${balance.toLocaleString()}</p>
              <p className="text-white/60 text-sm mt-2">Available funds</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-white text-lg font-semibold mb-2">Loyalty Points</h3>
              <p className="text-yellow-400 text-2xl font-bold">{points.toLocaleString()}</p>
              <p className="text-white/60 text-sm mt-2">Redeemable rewards</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-white text-lg font-semibold mb-2">Transactions</h3>
              <p className="text-blue-400 text-2xl font-bold">24</p>
              <p className="text-white/60 text-sm mt-2">This month</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <h3 className="text-white text-lg font-semibold mb-2">Savings Rate</h3>
              <p className="text-purple-400 text-2xl font-bold">4.2%</p>
              <p className="text-white/60 text-sm mt-2">Annual interest</p>
            </div>
          </div>

          {/* Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
              <h2 className="text-white text-2xl font-bold mb-4">Financial Services</h2>
              <p className="text-white/70 mb-4">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              <p className="text-white/70">
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
              <h2 className="text-white text-2xl font-bold mb-4">Investment Options</h2>
              <p className="text-white/70 mb-4">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
              </p>
              <p className="text-white/70">
                Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio nam libero tempore cum soluta nobis est eligendi.
              </p>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 h-24 flex items-center justify-center">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 h-24 flex items-center justify-center">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 h-24 flex items-center justify-center">
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 h-24 flex items-center justify-center">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </div>
  );
}
