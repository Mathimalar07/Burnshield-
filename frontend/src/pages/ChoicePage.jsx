import React from 'react';
import { Camera, CameraOff, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ChoicePage = () => {
  const { updatePreferences } = useAuth();
  const navigate = useNavigate();

  const handleSelection = async (choice) => {
    try {
      await updatePreferences(choice);
      navigate('/dashboard');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-4xl bg-[#1E293B]/60 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="p-10 md:p-20 text-center">
          <div className="flex justify-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-purple-500/20 rotate-3">
              <ShieldCheck size={48} className="text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Setup Your Monitoring</h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-16">
            Burnshield uses AI to detect fatigue. Choose how you want to be monitored today for the most accurate burnout prediction.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button 
              onClick={() => handleSelection(true)}
              className="group flex flex-col items-center p-10 bg-gray-900/50 border-2 border-purple-500/30 hover:border-purple-500 rounded-[2.5rem] transition-all hover:scale-[1.02] shadow-xl hover:shadow-purple-500/10"
            >
              <div className="w-20 h-20 bg-purple-500/10 text-purple-400 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                <Camera size={40} />
              </div>
              <h3 className="text-2xl font-black text-white mb-2">AI Camera Flow</h3>
              <p className="text-gray-500 text-sm">Real-time expression analysis. Most accurate and effortless.</p>
              <div className="mt-8 px-6 py-2 bg-purple-500/10 rounded-full text-purple-400 text-[10px] uppercase font-black tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Select Mode</div>
            </button>

            <button 
              onClick={() => handleSelection(false)}
              className="group flex flex-col items-center p-10 bg-gray-900/50 border-2 border-gray-800 hover:border-gray-600 rounded-[2.5rem] transition-all hover:scale-[1.02] shadow-xl"
            >
              <div className="w-20 h-20 bg-gray-800 text-gray-500 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-gray-700 group-hover:text-gray-200 transition-all duration-500">
                <CameraOff size={40} />
              </div>
              <h3 className="text-2xl font-black text-white mb-2">Assessment Flow</h3>
              <p className="text-gray-500 text-sm">Subjective questionnaire. Better for privacy conscious users.</p>
              <div className="mt-8 px-6 py-2 bg-gray-800 rounded-full text-gray-400 text-[10px] uppercase font-black tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Select Mode</div>
            </button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-3 text-xs font-bold text-gray-500 bg-gray-900/40 py-4 px-8 rounded-full border border-gray-800/50 w-max mx-auto">
             <AlertCircle size={16} className="text-purple-400" />
             Data is processed locally on your device. We never store video feeds.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChoicePage;
