import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TrackerArea from '../components/TrackerArea';
import WebcamMonitor from '../components/WebcamMonitor';
import BurnoutOverview from '../components/BurnoutOverview';
import api from '../services/api';
import toast from 'react-hot-toast';
import useStore from '../store/useStore';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { ShieldAlert, TrendingDown, Clock, Activity, Zap, ClipboardList } from 'lucide-react';

const Dashboard = () => {
  const { user, isCameraActive, updatePreferences } = useAuth();
  const { updateBurnoutMetrics } = useStore();
  const navigate = useNavigate();
  const [data, setData] = useState({ 
    metrics: [], 
    currentRisk: 'LOW', 
    avgTypingSpeed: 0, 
    avgScreenTime: 0 
  });
  const [loading, setLoading] = useState(true);
  const [cameraDeclined, setCameraDeclined] = useState(false);

  // Safety check for user
  const userName = user?.name || 'User';
  const firstName = userName.split(' ')[0];

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/metrics/dashboard');
      if (res.data) {
        setData(res.data);
        // Sync API data with global store
        if (res.data.currentScore !== undefined) {
          updateBurnoutMetrics(res.data.currentScore);
        }
      }
    } catch (e) {
      console.error("Dashboard fetch error:", e);
      toast.error("Failed to load metrics. Using local data.");
    } finally {
      // Small timeout to ensure no flicker, but always resolve
      setTimeout(() => setLoading(false), 500);
    }
  }, [updateBurnoutMetrics]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const lastAlertedRisk = useRef(null);

  useEffect(() => {
    // Only process alerts if data is fully loaded and we have a valid risk level
    if (loading || !data.currentRisk) return;

    const currentRisk = data.currentRisk.toUpperCase();

    // Reset loop: if risk is no longer HIGH, we allow a future HIGH alert
    if (currentRisk !== 'HIGH') {
      lastAlertedRisk.current = currentRisk;
    }

    // Trigger loop: ONLY if transitioning into HIGH state from a NON-HIGH state
    if (currentRisk === 'HIGH' && lastAlertedRisk.current !== 'HIGH') {
      lastAlertedRisk.current = 'HIGH';
      
      toast(
        (t) => (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <ShieldAlert size={20} className="text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
              <span className="font-black uppercase tracking-tight text-white">Critical Burnout Level Detected</span>
            </div>
            <p className="text-sm opacity-90 leading-relaxed text-white">
              Biometric analysis indicates high levels of emotional and occupational strain. Immediate recovery action is highly recommended.
            </p>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  toast.dismiss(t.id);
                  navigate('/preventive-path');
                }}
                className="bg-white text-gray-900 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-gray-200 active:scale-95 shadow-xl shadow-white/10"
              >
                Go to Preventive Path
              </button>
              <button 
                onClick={() => {
                  toast.dismiss(t.id);
                }}
                className="bg-black/40 hover:bg-black/60 border border-white/20 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all text-white"
              >
                Continue Working
              </button>
            </div>
          </div>
        ),
        {
          id: 'burnout-high-alert-master',
          duration: 30000,
          style: {
            background: '#0F172A',
            color: '#fff',
            borderRadius: '2.5rem',
            padding: '1.5rem',
            boxShadow: '0 25px 50px -12px rgba(239, 68, 68, 0.5)',
            border: '2px solid rgba(239, 68, 68, 0.3)'
          },
        }
      );
    }
  }, [data.currentRisk, loading, navigate]);

  const handleEnableCamera = async () => {
    toast.success("Please allow camera access in your browser browser pop-up.");
    const res = await updatePreferences(true);
    if (!res.success) {
      setCameraDeclined(true);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0F19] transition-all">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-purple-400 font-bold text-xl tracking-tight animate-pulse">Initializing Dashboard...</div>
      </div>
    );
  }

  const formatChartData = (data.metrics || []).map(m => {
    const date = m.createdAt ? new Date(m.createdAt) : new Date();
    const timeStr = isNaN(date.getTime()) ? '--:--' : date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    const typing = Number(m.typingSpeed) || 0;
    const screenSecs = Number(m.screenUsageTime) || 0;

    return {
      time: timeStr,
      typingSpeed: typing,
      screenTime: Math.floor(screenSecs / 60) || 0
    };
  });

  const riskColor = 
    data.currentRisk === 'HIGH' ? 'bg-red-500 text-white' : 
    data.currentRisk === 'MEDIUM' ? 'bg-yellow-400 text-gray-900' : 
    'bg-emerald-500 text-white';

  return (
    <div className="p-8 max-w-[1600px] mx-auto min-h-full flex flex-col gap-8 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2">Welcome back, {firstName}</h1>
          <p className="text-gray-400 font-medium">Monitoring your well-being with precision AI.</p>
        </div>
        <div className={`px-6 py-4 rounded-[2rem] shadow-2xl border border-white/10 font-black flex items-center gap-4 transition-all duration-500 hover:scale-105 ${riskColor}`}>
          <div className="p-2 bg-white/20 rounded-xl shadow-inner">
            <ShieldAlert size={28} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-bold">Health Status</span>
            <span className="text-xl leading-none">{data.currentRisk} RISK</span>
          </div>
        </div>
      </div>

      {/* Stats Quick Banner */}
      <TrackerArea onTrackingUpdate={fetchDashboardData} />

      {/* Top Grid: Gauge + Webcam */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-4 h-full">
          <BurnoutOverview />
        </div>
        <div className="lg:col-span-8">
           {isCameraActive ? (
             <div className="h-full animate-in fade-in zoom-in-95 duration-500">
                <WebcamMonitor />
             </div>
           ) : (
             <div className="bg-[#1E293B] rounded-[2.5rem] p-10 border border-gray-800 shadow-2xl flex flex-col md:flex-row items-center justify-between text-left h-full gap-8 relative overflow-hidden group">
               <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
               <div className="flex-1 z-10">
                 <div className="w-20 h-20 bg-purple-500/20 text-purple-400 rounded-3xl flex items-center justify-center mb-6 border border-purple-500/30">
                   <Clock size={40} />
                 </div>
                 <h3 className="text-3xl font-black text-white mb-4">Enable AI Monitoring</h3>
                 <p className="text-gray-400 text-lg mb-8 max-w-md leading-relaxed">Do you want to enable camera-based burnout detection? This provides real-time fatigue analysis.</p>
                 <div className="flex flex-wrap gap-4">
                   <button 
                     onClick={handleEnableCamera}
                     className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-xl shadow-purple-500/20 flex items-center gap-3 active:scale-95"
                   >
                     <Activity size={20} />
                     Enable Camera
                   </button>
                   <button 
                     onClick={() => setCameraDeclined(true)}
                     className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold py-4 px-8 rounded-2xl transition-all flex items-center gap-3 active:scale-95"
                   >
                     Not Now
                   </button>
                 </div>
                 {cameraDeclined && (
                   <p className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-widest animate-pulse">Monitoring can be enabled later from settings or by refreshing.</p>
                 )}
               </div>
               <div className="hidden lg:block w-64 h-64 bg-gray-800/50 rounded-[3rem] border border-gray-700/50 relative transform rotate-6 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute inset-0 flex items-center justify-center">
                     <Zap size={80} className="text-gray-700 opacity-20" />
                  </div>
               </div>
             </div>
           )}
        </div>
      </div>

      {/* Stats Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#1E293B] rounded-[2.5rem] p-10 border border-gray-800 shadow-2xl flex flex-col group transition-all hover:bg-gray-800/40">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4 text-blue-400">
              <div className="p-4 bg-blue-500/15 rounded-3xl border border-blue-500/20 group-hover:bg-blue-500/25 transition-colors"><Activity size={32} /></div>
              <div>
                <h3 className="text-xl font-black text-white">Typing Velocity</h3>
                <p className="text-xs font-bold text-blue-400/60 uppercase tracking-widest mt-0.5">Performance Metric</p>
              </div>
            </div>
            <div className="text-right">
               <span className="text-6xl font-black text-white tracking-tighter block">{data.avgTypingSpeed}</span>
               <span className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em]">Words Per Minute</span>
            </div>
          </div>
          <div className="mt-auto h-4 w-full bg-gray-900/50 rounded-full overflow-hidden p-1 border border-gray-800">
             <div className="h-full bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{width: `${Math.min(data.avgTypingSpeed, 100)}%`}}></div>
          </div>
        </div>

        <div className="bg-[#1E293B] rounded-[2.5rem] p-10 border border-gray-800 shadow-2xl flex flex-col group transition-all hover:bg-gray-800/40">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4 text-emerald-400">
              <div className="p-4 bg-emerald-500/15 rounded-3xl border border-emerald-500/20 group-hover:bg-emerald-500/25 transition-colors"><Clock size={32} /></div>
              <div>
                <h3 className="text-xl font-black text-white">Session Endurance</h3>
                <p className="text-xs font-bold text-emerald-400/60 uppercase tracking-widest mt-0.5">Usage Analytics</p>
              </div>
            </div>
            <div className="text-right">
               <span className="text-6xl font-black text-white tracking-tighter block">
                 {data.avgScreenTime >= 60 ? Math.floor(data.avgScreenTime / 60) : Math.round(data.avgScreenTime)}
               </span>
               <span className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em]">{data.avgScreenTime >= 60 ? 'Minutes Active' : 'Seconds Active'}</span>
            </div>
          </div>
          <div className="mt-auto h-4 w-full bg-gray-900/50 rounded-full overflow-hidden p-1 border border-gray-800">
             <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{width: `${Math.min((data.avgScreenTime/3600)*100, 100)}%`}}></div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[300px]">
        {/* Typing Speed Chart */}
        <div className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-2xl flex flex-col h-full min-h-[300px]">
          <h3 className="font-bold text-gray-200 mb-6 flex items-center gap-2">
            <TrendingDown size={18} className="text-gray-500"/>
            Typing Speed Trend
          </h3>
          <div className="flex-1 w-full h-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formatChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTyping" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4A90E2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="time" tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #334155', background: '#1E293B', color: '#fff', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }} />
                <Area type="monotone" dataKey="typingSpeed" stroke="#4A90E2" strokeWidth={3} fillOpacity={1} fill="url(#colorTyping)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Screen Time Chart */}
        <div className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-2xl flex flex-col h-full min-h-[300px]">
            <h3 className="font-bold text-gray-200 mb-6 flex items-center gap-2">
              <Clock size={18} className="text-gray-500"/>
              Screen Time Trend (Minutes)
            </h3>
            <div className="flex-1 w-full h-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formatChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                  <XAxis dataKey="time" tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #334155', background: '#1E293B', color: '#fff', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }} />
                  <Line type="monotone" dataKey="screenTime" stroke="#8b5cf6" strokeWidth={3} dot={{ strokeWidth: 2, r: 4, fill: '#1E293B' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
