import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Home, Building2, Award, ClipboardCheck, MessageSquare, User, 
  Briefcase, Filter, ShieldAlert, CheckSquare, 
  BarChart3, Users, Settings, History
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const { currentUser } = useContext(AppContext);

  if (!currentUser) return null;

  const role = currentUser.role;

  // Navigation configuration per role
  const menuItems = {
    Student: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'companies', label: 'Companies', icon: Building2 },
      { id: 'skills', label: 'Skills', icon: Award },
      { id: 'tests', label: 'Tests', icon: ClipboardCheck },
      { id: 'chat', label: 'AI Chat', icon: MessageSquare },
      { id: 'profile', label: 'Profile', icon: User }
    ],
    Officer: [
      { id: 'drives', label: 'Drives', icon: Briefcase },
      { id: 'shortlist', label: 'Shortlist', icon: Filter },
      { id: 'tests', label: 'Tests', icon: ClipboardCheck },
      { id: 'verify', label: 'Verify Badges', icon: CheckSquare },
      { id: 'chat', label: 'AI Coach', icon: MessageSquare }
    ],
    Admin: [
      { id: 'overview', label: 'Overview', icon: BarChart3 },
      { id: 'accounts', label: 'Accounts', icon: Users },
      { id: 'drives', label: 'Drives', icon: Briefcase },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'audit', label: 'Audit Log', icon: History }
    ]
  };

  const items = menuItems[role] || [];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-darkBorder bg-darkSurface p-4 h-[calc(100vh-73px)] sticky top-[73px]">
        <div className="space-y-1.5 flex-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                  isActive 
                    ? 'bg-gradient-to-r from-primaryAccent/20 to-secondaryAccent/10 text-secondaryAccent border-l-4 border-secondaryAccent pl-3' 
                    : 'text-textMuted hover:text-textPrimary hover:bg-darkBg border-l-4 border-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-secondaryAccent' : 'text-textMuted group-hover:text-textPrimary'}`} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* System Status info */}
        <div className="border-t border-darkBorder pt-4 mt-auto">
          <div className="bg-darkBg rounded-xl p-3 border border-darkBorder/50">
            <span className="text-[10px] text-textMuted font-bold uppercase tracking-wider block">System Status</span>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-secondaryAccent animate-pulse" />
              <span className="text-xs text-textPrimary font-semibold">Ready for Placement</span>
            </div>
            <span className="text-[10px] text-textMuted mt-1 block">Active Academic Term: 2026</span>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-darkSurface/95 backdrop-blur-md border-t border-darkBorder px-2 py-1 flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-colors ${
                isActive ? 'text-secondaryAccent font-bold' : 'text-textMuted hover:text-textPrimary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
