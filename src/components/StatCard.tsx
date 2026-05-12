import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  trend?: {
    value: number;
    isUp: boolean;
  };
  subtitle?: string;
}

export function StatCard({ title, value, unit, icon, trend, subtitle }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-[#141414]/10 p-6 flex flex-col justify-between hover:border-[#141414]/30 transition-colors"
      id={`stat-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-[11px] font-serif italic text-[#141414]/50 uppercase tracking-wider">
          {title}
        </span>
        <div className="p-2 bg-[#141414]/5 rounded-sm text-[#141414]">
          {icon}
        </div>
      </div>
      
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-mono tracking-tighter text-[#141414]">
          {value}
        </span>
        {unit && (
          <span className="text-sm font-sans font-medium text-[#141414]/40 uppercase">
            {unit}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2">
        {trend && (
          <span className={`text-xs font-mono ${trend.isUp ? 'text-green-600' : 'text-red-600'}`}>
            {trend.isUp ? '↑' : '↓'} {trend.value}%
          </span>
        )}
        {subtitle && (
          <span className="text-[10px] uppercase font-sans text-[#141414]/40 tracking-tight">
            {subtitle}
          </span>
        )}
      </div>
    </motion.div>
  );
}
