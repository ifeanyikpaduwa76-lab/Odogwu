import { 
  LayoutDashboard, 
  Truck, 
  Users, 
  AlertTriangle, 
  Settings, 
  LogOut,
  BarChart3,
  Map
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', id: 'overview' },
    { icon: Truck, label: 'Fleet Management', id: 'fleet' },
    { icon: Map, label: 'Live Map', id: 'map' },
    { icon: Users, label: 'Driver Center', id: 'drivers' },
    { icon: BarChart3, label: 'Performance Report', id: 'performance' },
    { icon: AlertTriangle, label: 'Incidents', id: 'incidents' },
  ];

  return (
    <aside className="w-64 border-r border-[#141414]/10 h-screen flex flex-col bg-white" id="sidebar">
      <div className="p-8 border-b border-[#141414]/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#141414] rounded-sm flex items-center justify-center text-white">
            <Truck size={18} />
          </div>
          <div>
            <h1 className="font-sans font-bold text-lg tracking-tighter leading-none">FLEETPULSE</h1>
            <p className="text-[10px] font-mono text-[#141414]/40 uppercase tracking-widest mt-1">LOGISTICS OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-6 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-all text-sm font-medium ${
              currentView === item.id 
                ? 'bg-[#141414] text-white shadow-lg' 
                : 'text-[#141414]/60 hover:bg-[#141414]/5 hover:text-[#141414]'
            }`}
          >
            <item.icon size={18} strokeWidth={currentView === item.id ? 2.5 : 2} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-[#141414]/10 space-y-4">
        <div className="bg-[#141414]/5 p-4 rounded-sm">
          <p className="text-[10px] font-mono text-[#141414]/40 uppercase mb-2">Current Region</p>
          <p className="text-xs font-semibold">North America - Central</p>
        </div>
        
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#141414]/60 hover:text-[#141414] transition-colors">
          <Settings size={18} />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-all rounded-sm">
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
