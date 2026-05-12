import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  TrendingUp, 
  Calendar,
  Download,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  Cell
} from 'recharts';
import { DailyMetric, DriverPerformance } from '../types';
import { motion } from 'motion/react';

interface PerformanceReportProps {
  dailyStats: DailyMetric[];
  driverPerformance: DriverPerformance[];
}

export function PerformanceReport({ dailyStats, driverPerformance }: PerformanceReportProps) {
  const latestStats = dailyStats[dailyStats.length - 1];
  const completionRate = Math.round((latestStats.completedTrips / latestStats.trips) * 100);
  
  const totalCompleted = dailyStats.reduce((acc, curr) => acc + curr.completedTrips, 0);
  const totalTrips = dailyStats.reduce((acc, curr) => acc + curr.trips, 0);
  const avgCompletionRate = Math.round((totalCompleted / totalTrips) * 100);

  return (
    <div className="space-y-8" id="performance-report">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-sans font-bold tracking-tighter">Performance Report</h2>
          <p className="text-sm font-serif italic text-[#141414]/40 mt-1">Detailed tracking of daily trip success and driver efficiency.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#141414]/10 text-[10px] font-bold uppercase tracking-widest hover:bg-[#141414]/5 transition-colors">
            <Calendar size={12} />
            May 2024
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#141414]/10 text-[10px] font-bold uppercase tracking-widest hover:bg-[#141414]/5 transition-colors">
            <Filter size={12} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#141414] text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#141414]/90 transition-colors shadow-lg shadow-[#141414]/20">
            <Download size={12} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#141414] text-white p-8 rounded-sm relative overflow-hidden group"
        >
          <div className="relative z-10">
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-4">Overall Success Rate</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tighter">{avgCompletionRate}%</span>
              <TrendingUp size={20} className="text-green-400" />
            </div>
            <p className="text-xs text-white/40 mt-4 leading-relaxed">
              Target attained for {dailyStats.filter(s => (s.completedTrips/s.trips) >= 0.9).length} out of {dailyStats.length} days analyzed.
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
            <CheckCircle2 size={160} />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-[#141414]/10 p-8 rounded-sm"
        >
          <p className="text-[10px] font-mono text-[#141414]/40 uppercase tracking-[0.2em] mb-4">Completed Today</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tighter">{latestStats.completedTrips}</span>
            <span className="text-lg font-mono text-[#141414]/30 uppercase">/ {latestStats.trips}</span>
          </div>
          <div className="mt-6 h-2 bg-[#141414]/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#141414] transition-all duration-1000 ease-out" 
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-[#141414]/10 p-8 rounded-sm"
        >
          <p className="text-[10px] font-mono text-[#141414]/40 uppercase tracking-[0.2em] mb-4">Efficiency Loss</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold tracking-tighter">{totalTrips - totalCompleted}</span>
            <span className="text-lg font-mono text-red-500/50 uppercase">Trips Lost</span>
          </div>
          <p className="text-xs text-[#141414]/40 mt-4 leading-relaxed">
            Mainly due to vehicle downtime and unexpected traffic delays in the Eastern region.
          </p>
        </motion.div>
      </div>

      {/* Daily Breakdown Chart */}
      <div className="bg-white border border-[#141414]/10 p-8 rounded-sm">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Daily Trip Execution</h3>
            <p className="text-xs text-[#141414]/40 mt-1 uppercase font-mono tracking-wider">Comparison: Targeted vs. Completed</p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#141414]/10"></div>
              <span>Targeted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#141414]"></div>
              <span>Completed</span>
            </div>
          </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyStats} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#14141460' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#14141460' }} 
              />
              <Tooltip 
                cursor={{ fill: '#f8f8f8' }}
                contentStyle={{ 
                  borderRadius: '0px', 
                  border: '1px solid #14141410', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="trips" fill="#14141410" radius={[2, 2, 0, 0]} barSize={40} />
              <Bar dataKey="completedTrips" fill="#141414" radius={[2, 2, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Driver Performance Table */}
      <div className="bg-white border border-[#141414]/10 rounded-sm overflow-hidden">
        <div className="p-6 border-b border-[#141414]/10 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Driver Performance Log</h3>
            <p className="text-[10px] font-mono text-[#141414]/40 uppercase tracking-widest mt-1">Individual success metrics per shift</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#141414]/2 font-mono text-[10px] uppercase tracking-widest text-[#141414]/40">
                <th className="px-6 py-4 font-medium">Driver</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium text-center">Trips (Assigned/Done)</th>
                <th className="px-6 py-4 font-medium text-center">Efficiency</th>
                <th className="px-6 py-4 font-medium text-center">Delay</th>
                <th className="px-6 py-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141414]/5">
              {driverPerformance.map((item, idx) => (
                <tr key={`${item.driverId}-${idx}`} className="hover:bg-[#141414]/2 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold">{item.driverName}</p>
                    <p className="text-[10px] font-mono text-[#141414]/40">ID: {item.driverId}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-[#141414]/60">{item.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-sm font-bold">{item.tripsCompleted} / {item.tripsAssigned}</span>
                      <div className="w-20 h-1 bg-[#141414]/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.tripsCompleted === item.tripsAssigned ? 'bg-green-500' : 'bg-red-500'}`}
                          style={{ width: `${(item.tripsCompleted / item.tripsAssigned) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-mono text-sm font-bold">{item.efficiencyScore}%</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-xs font-bold ${item.delayMinutes > 0 ? 'text-red-500' : 'text-[#141414]/40'}`}>
                      {item.delayMinutes > 0 ? `+${item.delayMinutes}m` : 'On Time'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {item.tripsCompleted === item.tripsAssigned ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-50 text-green-700 rounded-sm text-[10px] font-bold uppercase tracking-wider">
                        <CheckCircle2 size={10} /> Fully Success
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-red-50 text-red-700 rounded-sm text-[10px] font-bold uppercase tracking-wider">
                        <AlertCircle size={10} /> Incomplete
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
