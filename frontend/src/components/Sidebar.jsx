import React from 'react';
import { Activity, LayoutDashboard, Settings, LogOut, ClipboardList, Sparkles, Camera, CameraOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { user, logout, isCameraActive } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-72 bg-[#0F172A] border-r border-gray-800/60 text-white h-full flex flex-col hidden md:flex relative z-[60]">
      
      <div className="p-8 flex items-center gap-4">
        <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center border border-purple-500/30">
          <Activity className="text-purple-400" size={24} />
        </div>
        <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Burnshield</h1>
      </div>
      
      <div className="px-5 py-0 flex-1 overflow-y-auto">
        <div className="mb-6 px-3 text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em]">Core Overview</div>
        <nav className="space-y-1.5">
          <NavLink to="/dashboard" className={({isActive}) => `group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-purple-500/10 text-white border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.05)]' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent'}`}>
            {({isActive}) => (
              <>
                <LayoutDashboard size={20} className={isActive ? "text-purple-400" : "group-hover:text-purple-400 transition-colors"} />
                <span className="font-bold text-[15px]">Dashboard</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,1)]"></div>}
              </>
            )}
          </NavLink>

          <NavLink to="/assessment" className={({isActive}) => `group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-purple-500/10 text-white border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.05)]' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent'}`}>
            {({isActive}) => (
              <>
                <ClipboardList size={20} className={isActive ? "text-purple-400" : "group-hover:text-purple-400 transition-colors"} />
                <span className="font-bold text-[15px]">Assessment</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,1)]"></div>}
              </>
            )}
          </NavLink>

          <NavLink to="/preventive-path" className={({isActive}) => `group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-purple-500/10 text-white border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.05)]' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent'}`}>
            {({isActive}) => (
              <>
                <Sparkles size={20} className={isActive ? "text-purple-400" : "group-hover:text-purple-400 transition-colors"} />
                <span className="font-bold text-[15px]">Preventive Path</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,1)]"></div>}
              </>
            )}
          </NavLink>

          <NavLink to="/settings" className={({isActive}) => `group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-purple-500/10 text-white border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.05)]' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 border border-transparent'}`}>
             {({isActive}) => (
              <>
                <Settings size={20} className={isActive ? "text-purple-400" : "group-hover:text-purple-400 transition-colors"} />
                <span className="font-bold text-[15px]">Settings</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,1)]"></div>}
              </>
            )}
          </NavLink>
        </nav>

        <div className="mt-8 px-4 py-4 rounded-2xl bg-gray-800/20 border border-gray-800 flex items-center gap-3 group">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isCameraActive ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-gray-800 text-gray-500'}`}>
             {isCameraActive ? <Camera size={16} className="animate-pulse" /> : <CameraOff size={16} />}
          </div>
          <div className="flex-1">
             <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1">AI Monitoring</div>
             <div className={`text-xs font-black uppercase tracking-tight ${isCameraActive ? 'text-emerald-400' : 'text-gray-500'}`}>
                {isCameraActive ? 'Camera Active' : 'Camera Disabled'}
             </div>
          </div>
        </div>
      </div>


      <div className="p-6 mt-auto">
        <div className="bg-gray-800/30 border border-gray-800 rounded-3xl p-5 mb-4 shadow-inner">
          <div className="flex items-center gap-4 mb-4">
             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-black text-xl text-white shadow-lg border border-white/10">
               {user?.name?.[0]?.toUpperCase() || 'U'}
             </div>
             <div className="overflow-hidden">
               <div className="font-bold text-[15px] truncate text-white">{user?.name}</div>
               <div className="text-xs text-gray-500 truncate font-semibold">Free Member</div>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-red-500/10 border border-gray-700 hover:border-red-500/20 text-gray-400 hover:text-red-500 py-3 rounded-2xl transition-all text-xs font-bold uppercase tracking-widest"
          >
            <LogOut size={16} />
            Logout System
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

