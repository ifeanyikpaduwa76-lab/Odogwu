import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DailyMetric } from '../types';

interface PerformanceChartProps {
  data: DailyMetric[];
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <div className="bg-white border border-[#141414]/10 p-6" id="performance-chart">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-xs font-serif italic uppercase tracking-widest text-[#141414]/60">Fleet Distance Trends</h3>
          <p className="text-2xl font-mono tracking-tighter text-[#141414]">Total 102,400 KM</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#141414]"></span>
            <span className="text-[10px] font-sans font-semibold uppercase text-[#141414]/40">Last 7 Days</span>
          </div>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDistance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#141414" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#141414" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#14141410" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#14141440', fontFamily: 'monospace' }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#14141440', fontFamily: 'monospace' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#141414', 
                border: 'none', 
                borderRadius: '0', 
                color: '#fff',
                fontFamily: 'monospace',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#fff' }}
              cursor={{ stroke: '#14141420', strokeWidth: 1 }}
            />
            <Area 
              type="monotone" 
              dataKey="distance" 
              stroke="#141414" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorDistance)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
