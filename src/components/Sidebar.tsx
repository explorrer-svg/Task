'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('sidebar');
      if (sidebar && !sidebar.contains(event.target as Node) && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'transactions', label: 'Transactions', icon: '💳' },
    { id: 'investments', label: 'Investments', icon: '💰' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const chartData = [
    { month: 'Jan', value: 8500, color: 'bg-blue-400' },
    { month: 'Feb', value: 9200, color: 'bg-green-400' },
    { month: 'Mar', value: 8800, color: 'bg-yellow-400' },
    { month: 'Apr', value: 10500, color: 'bg-purple-400' },
    { month: 'May', value: 11200, color: 'bg-pink-400' },
    { month: 'Jun', value: 11000, color: 'bg-indigo-400' },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        id="sidebar"
        className={`fixed top-0 right-0 h-full w-96 bg-black/30 backdrop-blur-xl border-l border-white/20 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          backgroundImage: 'url(/image.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Sidebar Header */}
        <div className="relative bg-gradient-to-b from-black/80 to-transparent p-6 border-b border-white/20">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            <span className="text-white text-lg">×</span>
          </button>
          <h2 className="text-2xl font-bold text-white mb-2">Dashboard</h2>
          <p className="text-white/70">Financial Overview</p>
        </div>

        {/* Tabs */}
        <div className="p-4 border-b border-white/20">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto h-full">
          {/* Balance Overview */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <h3 className="text-white text-lg font-semibold mb-4">Account Overview</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/70">Total Balance</span>
                <span className="text-green-400 font-bold text-xl">$11,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Available Credit</span>
                <span className="text-blue-400 font-semibold">$5,000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/70">Monthly Spending</span>
                <span className="text-red-400 font-semibold">$2,400</span>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <h3 className="text-white text-lg font-semibold mb-4">Balance Trend</h3>
            <div className="space-y-3">
              <div className="flex items-end justify-between h-32">
                {chartData.map((item, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2">
                    <div
                      className={`w-8 rounded-t ${item.color} transition-all duration-500`}
                      style={{ height: `${(item.value / maxValue) * 100}px` }}
                    />
                    <span className="text-white/70 text-xs">{item.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-white/60">
                <span>Min: $8,500</span>
                <span>Max: $11,200</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
              <div className="text-white/70 text-sm">This Month</div>
              <div className="text-green-400 text-xl font-bold">+$1,200</div>
              <div className="text-white/60 text-xs">+12.5%</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
              <div className="text-white/70 text-sm">Transactions</div>
              <div className="text-blue-400 text-xl font-bold">24</div>
              <div className="text-white/60 text-xs">+3 from last month</div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <h3 className="text-white text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { type: 'Deposit', amount: '+$500', time: '2 hours ago', color: 'text-green-400' },
                { type: 'Purchase', amount: '-$89', time: '1 day ago', color: 'text-red-400' },
                { type: 'Transfer', amount: '+$200', time: '3 days ago', color: 'text-green-400' },
                { type: 'Subscription', amount: '-$15', time: '1 week ago', color: 'text-red-400' },
              ].map((transaction, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0">
                  <div>
                    <div className="text-white font-medium">{transaction.type}</div>
                    <div className="text-white/60 text-sm">{transaction.time}</div>
                  </div>
                  <div className={`font-semibold ${transaction.color}`}>
                    {transaction.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Investment Portfolio */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <h3 className="text-white text-lg font-semibold mb-4">Portfolio</h3>
            <div className="space-y-3">
              {[
                { name: 'Stocks', value: '$4,500', change: '+8.2%', color: 'bg-green-500' },
                { name: 'Bonds', value: '$2,800', change: '+3.1%', color: 'bg-blue-500' },
                { name: 'Crypto', value: '$1,200', change: '-2.4%', color: 'bg-purple-500' },
                { name: 'Savings', value: '$2,500', change: '+1.8%', color: 'bg-yellow-500' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-white">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-semibold">{item.value}</div>
                    <div className={`text-xs ${item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {item.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button className="w-full bg-green-500/80 hover:bg-green-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors backdrop-blur-sm">
              Transfer Money
            </button>
            <button className="w-full bg-blue-500/80 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors backdrop-blur-sm">
              View Reports
            </button>
            <button className="w-full bg-purple-500/80 hover:bg-purple-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors backdrop-blur-sm">
              Investment Options
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
