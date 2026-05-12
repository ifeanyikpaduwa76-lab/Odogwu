import { Trip } from '../types';
import { MapPin, Clock, Truck, ChevronRight } from 'lucide-react';

interface TripHistoryProps {
  trips: Trip[];
}

export function TripHistory({ trips }: TripHistoryProps) {
  return (
    <div className="bg-white border border-[#141414]/10" id="trip-history">
      <div className="p-4 border-b border-[#141414]/10 flex items-center justify-between bg-[#141414]/5">
        <h3 className="text-xs font-serif italic uppercase tracking-widest text-[#141414]/60 flex items-center gap-2">
          <Truck size={14} /> Recent Daily Trips
        </h3>
        <button className="text-[10px] font-sans font-bold uppercase tracking-tighter text-[#141414] hover:underline underline-offset-4">
          Export Log
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#141414]/10 text-[10px] font-serif italic uppercase text-[#141414]/40 bg-[#141414]/[0.02]">
              <th className="px-6 py-3 font-normal">Trip ID</th>
              <th className="px-6 py-3 font-normal">Route</th>
              <th className="px-6 py-3 font-normal">Time / Dur.</th>
              <th className="px-6 py-3 font-normal text-right">Dist. (KM)</th>
              <th className="px-6 py-3 font-normal text-right">Avg Speed</th>
              <th className="px-6 py-3 font-normal text-right">Idle Time</th>
              <th className="px-6 py-3 font-normal text-right">Status</th>
              <th className="px-6 py-3 font-normal"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#141414]/5">
            {trips.map((trip) => (
              <tr 
                key={trip.id} 
                className="hover:bg-[#141414]/[0.02] transition-colors group cursor-pointer"
              >
                <td className="px-6 py-4 font-mono text-xs text-[#141414]/60">#{trip.id}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#141414]">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      {trip.origin}
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#141414]">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                      {trip.destination}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#141414]/60">
                    <Clock size={12} />
                    {trip.startTime} - {trip.endTime}
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono text-sm">{trip.distance}</td>
                <td className="px-6 py-4 text-right font-mono text-sm text-[#141414]/60">{trip.avgSpeed} <span className="text-[10px]">KM/H</span></td>
                <td className="px-6 py-4 text-right font-mono text-sm text-amber-600">{trip.idleTime} <span className="text-[10px]">MIN</span></td>
                <td className="px-6 py-4 text-right">
                  <span className={`text-[10px] font-bold uppercase rounded-sm px-2 py-0.5 ${
                    trip.status === 'completed' ? 'bg-green-100 text-green-700' : 
                    trip.status === 'delayed' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {trip.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight size={16} className="text-[#141414]/20 group-hover:text-[#141414] transition-colors" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
