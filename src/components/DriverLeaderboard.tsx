import { Driver } from '../types';
import { Award, ShieldCheck, Fuel, Star } from 'lucide-react';

interface DriverLeaderboardProps {
  drivers: Driver[];
}

export function DriverLeaderboard({ drivers }: DriverLeaderboardProps) {
  const sortedDrivers = [...drivers].sort((a, b) => b.safetyScore - a.safetyScore);

  return (
    <div className="bg-white border border-[#141414]/10 overflow-hidden" id="driver-leaderboard">
      <div className="p-4 border-bottom border-[#141414]/10 flex items-center justify-between bg-[#141414]/5">
        <h3 className="text-xs font-serif italic uppercase tracking-widest text-[#141414]/60 flex items-center gap-2">
          <Award size={14} /> Top Performing Drivers
        </h3>
        <span className="text-[10px] font-mono text-[#141414]/40">N={drivers.length}</span>
      </div>
      
      <div className="divide-y divide-[#141414]/5">
        {sortedDrivers.map((driver, index) => (
          <div 
            key={driver.id} 
            className="p-4 flex items-center justify-between hover:bg-[#141414]/[0.02] transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="text-sm font-mono text-[#141414]/30 w-4">0{index + 1}</span>
              <img 
                src={driver.avatar} 
                alt={driver.name} 
                className="w-10 h-10 rounded-full grayscale group-hover:grayscale-0 transition-all border border-[#141414]/10"
              />
              <div>
                <p className="text-sm font-sans font-semibold text-[#141414]">{driver.name}</p>
                <p className="text-[10px] uppercase font-sans text-[#141414]/40 tracking-wider">
                  {driver.status.replace('-', ' ')}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-8">
              <div className="text-right">
                <p className="text-[10px] font-serif italic text-[#141414]/40">Safety</p>
                <div className="flex items-center gap-1 text-sm font-mono text-green-600">
                  <ShieldCheck size={12} /> {driver.safetyScore}
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-serif italic text-[#141414]/40">Economy</p>
                <div className="flex items-center gap-1 text-sm font-mono text-[#141414]">
                  <Fuel size={12} /> {driver.fuelEfficiency} <span className="text-[10px] text-[#141414]/40">L/KM</span>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-serif italic text-[#141414]/40">Rating</p>
                <div className="flex items-center gap-1 text-sm font-mono text-amber-500">
                  <Star size={12} fill="currentColor" /> {driver.rating}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
