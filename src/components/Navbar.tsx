import { NavLink } from 'react-router-dom';
import { Wallet, PieChart, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const navItems = [
    { path: '/', icon: Wallet, label: '记账' },
    { path: '/stats', icon: PieChart, label: '统计' },
    { path: '/categories', icon: Settings, label: '分类' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg z-50">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center gap-1 px-4 py-2 transition-colors',
                  isActive
                    ? 'text-cyan-600'
                    : 'text-slate-500 hover:text-slate-700'
                )
              }
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
