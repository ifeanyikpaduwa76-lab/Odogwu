/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { DriverLeaderboard } from './components/DriverLeaderboard';
import { TripHistory } from './components/TripHistory';
import { PerformanceChart } from './components/PerformanceChart';
import { PerformanceReport } from './components/PerformanceReport';
import { MOCK_DRIVERS, MOCK_TRIPS, DAILY_STATS, MOCK_DRIVER_PERFORMANCE } from './services/mockData';
import { 
  Activity, 
  Fuel, 
  MapPin, 
  Timer, 
  Search, 
  Bell, 
  ChevronDown 
} from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('overview');

  return (
    <div className="flex h-screen bg-[#F5F5F3]" id="app-root">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#F5F5F3]/80 backdrop-blur-md border-b border-[#141414]/10 px-8 py-4 flex items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#141414]/30" size={16} />
            <input 
              type="text" 
              placeholder="Search trucks, drivers, or routes..." 
              className="w-full bg-white border border-[#141414]/10 rounded-sm py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#141414]/30 transition-colors"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-[#141414]/60 hover:text-[#141414] transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#F5F5F3]"></span>
            </button>
            
            <div className="h-6 w-px bg-[#141414]/10"></div>
            
            <button className="flex items-center gap-3 hover:bg-[#141414]/5 p-1 rounded-sm transition-colors">
              <div className="text-right">
                <p className="text-sm font-semibold leading-tight">Ifeanyi K.</p>
                <p className="text-[10px] font-mono text-[#141414]/40 uppercase">Fleet Admin</p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-[#141414]/10 grayscale" 
              />
              <ChevronDown size={14} className="text-[#141414]/30" />
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="p-8 pb-16 space-y-8">
          {currentView === 'overview' ? (
            <>
              <section>
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-sans font-bold tracking-tighter">Fleet Overview</h2>
                    <p className="text-sm font-serif italic text-[#141414]/40 mt-1">Real-time performance metrics for the last 24 hours.</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-[#141414]/10 text-[10px] font-bold uppercase tracking-widest hover:bg-[#141414]/5 transition-colors">Today</button>
                    <button className="px-4 py-2 bg-white border border-[#141414]/10 text-[10px] font-bold uppercase tracking-widest hover:bg-[#141414]/5 transition-colors">Export CSV</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard 
                    title="Total Distance" 
                    value="42,150" 
                    unit="KM" 
                    icon={<Activity size={18} />} 
                    trend={{ value: 12.5, isUp: true }}
                    subtitle="vs last week"
                  />
                  <StatCard 
                    title="Fuel Efficiency" 
                    value="2.85" 
                    unit="KM/L" 
                    icon={<Fuel size={18} />} 
                    trend={{ value: 0.4, isUp: false }}
                    subtitle="fleet average"
                  />
                  <StatCard 
                    title="On-Trip Trucks" 
                    value="18" 
                    unit="/ 24" 
                    icon={<MapPin size={18} />} 
                    subtitle="currently active"
                  />
                  <StatCard 
                    title="Idle Time Avg" 
                    value="48.2" 
                    unit="MIN" 
                    icon={<Timer size={18} />} 
                    trend={{ value: 5.2, isUp: true }}
                    subtitle="per 100km"
                  />
                </div>
              </section>

              <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <PerformanceChart data={DAILY_STATS} />
                </div>
                <div>
                  <DriverLeaderboard drivers={MOCK_DRIVERS} />
                </div>
              </section>

              <section>
                <TripHistory trips={MOCK_TRIPS} />
              </section>
            </>
          ) : currentView === 'performance' ? (
            <PerformanceReport 
              dailyStats={DAILY_STATS} 
              driverPerformance={MOCK_DRIVER_PERFORMANCE} 
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-[#141414]/40">
              <Activity size={48} className="mb-4 opacity-20" />
              <h3 className="text-xl font-bold tracking-tight">Section Under Development</h3>
              <p className="text-sm font-serif italic mt-1 text-center max-w-xs">We are currently fine-tuning this part of the FleetPulse Logistics OS.</p>
              <button 
                onClick={() => setCurrentView('overview')}
                className="mt-8 px-6 py-2 bg-[#141414] text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#141414]/90 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
