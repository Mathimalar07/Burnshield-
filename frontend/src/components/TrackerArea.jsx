import React, { useEffect, useCallback, memo } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, Activity, Zap } from 'lucide-react';
import api from '../services/api';
import useStore from '../store/useStore';

const TrackerArea = ({ onTrackingUpdate }) => {
  const { user } = useAuth();
  
  // Connect to global state
  const { 
    elapsedTime, 
    totalKeys,
    kpm,
    updateBurnoutMetrics 
  } = useStore();

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs > 0 ? hrs + 'h ' : ''}${mins}m ${secs}s`;
  };

  // Sync metrics with backend (Every 10 seconds for real-time performance)
  const pushMetrics = useCallback(async () => {
    if (elapsedTime > 0) {
      let emotion = 'neutral';
      if (user?.cameraEnabled && window.currentFaceEmotion) {
        emotion = window.currentFaceEmotion;
      }
      
      try {
        const { data } = await api.post('/metrics/track', {
          typingSpeed: kpm, // keystrokes per minute
          screenUsageTime: elapsedTime,
          emotion,
        });
        
        // Update local burnout store with server calculation if provided, 
        // else simulate smooth updates locally based on KPM and emotion
        if (data && data.burnoutScore !== undefined) {
           updateBurnoutMetrics(data.burnoutScore);
        } else {
           // Local Simulation fallback if backend lacks calculation
           const simulatedScore = Math.min(100, (kpm / 10) + (emotion === 'angry' ? 20 : 0));
           updateBurnoutMetrics(simulatedScore);
        }
        
        if (onTrackingUpdate) onTrackingUpdate();
      } catch (e) {
        console.error("Metric sync error:", e);
      }
    }
  }, [elapsedTime, kpm, user, updateBurnoutMetrics, onTrackingUpdate]);

  useEffect(() => {
    const syncInterval = setInterval(pushMetrics, 10000); // 10s sync
    return () => clearInterval(syncInterval);
  }, [pushMetrics]);

  return (
    <div className="bg-[#1E293B] rounded-2xl p-4 sm:p-5 border border-gray-800 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:bg-gray-800/20">
      
      <div className="flex items-center gap-6 text-sm font-semibold flex-wrap justify-center sm:justify-start">
        <div className="flex items-center gap-2 text-gray-300 bg-gray-900/50 py-2 px-4 rounded-xl border border-gray-700/50 shadow-inner">
          <Clock size={16} className="text-emerald-400" />
          <span>Session Active: <span className="text-white ml-1 font-mono tracking-wider">{formatTime(elapsedTime)}</span></span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-300 bg-gray-900/50 py-2 px-4 rounded-xl border border-gray-700/50 shadow-inner">
          <Activity size={16} className="text-blue-400" />
          <span>KPM: <span className="text-white ml-1 font-mono tracking-wider">{kpm}</span></span>
        </div>

        <div className="flex items-center gap-2 text-gray-300 bg-gray-900/50 py-2 px-4 rounded-xl border border-gray-700/50 shadow-inner">
          <Zap size={16} className="text-yellow-400" />
          <span>Total Keys: <span className="text-white ml-1 font-mono">{totalKeys}</span></span>
        </div>

        {user?.cameraEnabled && (
           <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/5 py-2 px-4 rounded-xl border border-emerald-400/20">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
             Camera Tracking
           </div>
        )}
      </div>

      <div className="text-[10px] uppercase text-gray-500 font-black tracking-widest bg-gray-900/30 px-3 py-1.5 rounded-lg border border-gray-800/50">
        Live Syncing Active
      </div>
    </div>
  );
};

export default memo(TrackerArea);
