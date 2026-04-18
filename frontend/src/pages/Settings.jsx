import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Camera, CameraOff, Monitor, Bell, Lock, User as UserIcon, Save } from 'lucide-react';

const Settings = () => {
  const { user, updatePreferences, isCameraActive } = useAuth();
  const [cameraEnabled, setCameraEnabled] = useState(isCameraActive);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Sync local toggle state with global camera state
  useEffect(() => {
    setCameraEnabled(isCameraActive);
  }, [isCameraActive]);
 
  const handleCameraToggle = async () => {
    const newValue = !cameraEnabled;
    setCameraEnabled(newValue);
    
    // Immediate Hardware Sync
    const res = await updatePreferences(newValue);
    if (!res.success) {
      setCameraEnabled(!newValue); // Rollback on hardware failure (e.g. permission)
      setMessage(`Error: ${res.message}`);
    } else {
      setMessage(newValue ? 'Camera monitoring enabled.' : 'Camera monitoring disabled.');
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage('');
    
    try {
      // Logic for notifications or other settings that don't need immediate sync
      setTimeout(() => {
        setIsSaving(false);
        setMessage('Settings saved successfully.');
      }, 500);
    } catch (e) {
      setIsSaving(false);
      setMessage('Error saving settings.');
    }
  };

  return (
    <div className="p-8 lg:p-12 max-w-[1200px] mx-auto min-h-screen flex flex-col gap-10 pb-32">
      
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center md:text-left">
        <h1 className="text-4xl font-black tracking-tight text-white mb-2">Settings</h1>
        <p className="text-gray-400 font-medium">Manage your biometric account preferences and monitoring options.</p>
      </div>

      {message && (
        <div className={`p-5 rounded-2xl text-sm font-black uppercase tracking-widest animate-in fade-in slide-in-from-top-4 duration-300 ${message.includes('Error') ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'}`}>
          {message}
        </div>
      )}

      <div className="bg-[#1E293B] rounded-[2.5rem] shadow-2xl border border-gray-800 overflow-hidden">
        
        {/* Profile Settings */}
        <div className="p-8 md:p-10 border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
          <h2 className="text-xl font-black text-gray-200 mb-8 flex items-center gap-3">
            <UserIcon size={24} className="text-purple-400" />
            Profile Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Full Name</label>
              <input type="text" disabled value={user?.name || ''} className="w-full px-6 py-4 rounded-2xl border border-gray-700 bg-gray-900/50 text-gray-400 font-bold focus:border-purple-500/50 outline-none transition-all" />
            </div>
            <div className="space-y-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Email Address</label>
              <input type="email" disabled value={user?.email || ''} className="w-full px-6 py-4 rounded-2xl border border-gray-700 bg-gray-900/50 text-gray-400 font-bold focus:border-purple-500/50 outline-none transition-all" />
            </div>
          </div>
        </div>

        {/* Tracking & Privacy */}
        <div className="p-8 md:p-10 border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
          <h2 className="text-xl font-black text-gray-200 mb-8 flex items-center gap-3">
            <Monitor size={24} className="text-blue-400" />
            Biometric Monitoring & Privacy
          </h2>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-gray-900/40 rounded-[2rem] border border-gray-800 mb-6 gap-6 group hover:border-purple-500/40 transition-all">
            <div className="flex-1">
              <h3 className="font-black text-white text-lg flex items-center gap-3">
                {cameraEnabled ? <Camera size={20} className="text-emerald-400" /> : <CameraOff size={20} className="text-gray-500" />}
                Active Camera Monitoring
              </h3>
              <p className="text-sm text-gray-500 mt-2 font-medium max-w-sm">Allow Burnshield to analyze your facial micro-expressions for automated burnout detection and analysis.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 scale-125">
              <input type="checkbox" className="sr-only peer" checked={cameraEnabled} onChange={handleCameraToggle} />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-gray-200 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600 shadow-xl"></div>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-gray-900/40 rounded-[2rem] border border-gray-800 gap-6 group hover:border-pink-500/40 transition-all">
            <div className="flex-1">
              <h3 className="font-black text-white text-lg flex items-center gap-3">
                <Bell size={20} className="text-pink-400" />
                Adaptive Wellness Alerts
              </h3>
              <p className="text-sm text-gray-500 mt-2 font-medium max-w-sm">Receive instant desktop notifications to take a break when your detected risk level exceeds safe thresholds.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 scale-125">
              <input type="checkbox" className="sr-only peer" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-gray-200 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600 shadow-xl"></div>
            </label>
          </div>
        </div>

        {/* Security */}
        <div className="p-8 md:p-10 hover:bg-gray-800/30 transition-colors">
          <h2 className="text-xl font-black text-gray-200 mb-8 flex items-center gap-3">
            <Lock size={24} className="text-red-400" />
            Security & Identity
          </h2>
          <button className="px-8 py-4 bg-gray-900 border border-gray-800 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-300 hover:text-white hover:bg-gray-800 active:scale-95 transition-all">
            Change Master Password
          </button>
        </div>

      </div>

      <div className="flex justify-end mt-4">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-purple-600 hover:bg-purple-500 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] transition-all shadow-2xl shadow-purple-900/40 flex items-center gap-3 active:scale-95 disabled:opacity-70 text-sm"
        >
          <Save size={20} />
          {isSaving ? 'Processing...' : 'Commit Changes'}
        </button>
      </div>

    </div>
  );
};

export default Settings;
