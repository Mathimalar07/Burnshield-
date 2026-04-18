import React, { useEffect, useRef } from 'react';
import { Camera, CameraOff, Eye, Activity, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const WebcamMonitor = () => {
  const { cameraStream, cameraError, globalEmotion, globalFatigue, modelsLoaded } = useAuth();
  const videoRef = useRef(null);

  useEffect(() => {
    if (cameraStream && videoRef.current) {
      videoRef.current.srcObject = cameraStream;
      videoRef.current.play().catch(e => console.error("Video play error:", e));
    }
  }, [cameraStream]);

  return (
    <div className="bg-[#1E293B] rounded-[2.5rem] p-8 border border-gray-800 shadow-2xl flex flex-col items-center h-full relative overflow-hidden group">
      <div className="w-full flex justify-between items-center mb-6 z-10">
        <div className="flex items-center gap-3">
           <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400">
             <Camera size={20} />
           </div>
           <div>
             <h3 className="font-black text-white text-lg">AI Vision Module</h3>
             <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Biometric Monitoring</p>
           </div>
        </div>
        <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl border transition-all ${!!cameraStream ? 'text-purple-400 bg-purple-500/10 border-purple-500/20' : 'text-gray-500 bg-gray-800/50 border-gray-700'}`}>
          <div className={`w-2 h-2 rounded-full ${!!cameraStream ? 'bg-purple-500 animate-pulse' : 'bg-gray-600'}`}></div>
          {!!cameraStream ? 'AI Monitoring Active' : 'System Standby'}
        </div>
      </div>
      
      <div className="w-full relative rounded-3xl overflow-hidden bg-black aspect-video flex items-center justify-center shadow-2xl border border-gray-800 group-hover:border-purple-500/30 transition-colors">
        {!modelsLoaded && !cameraError && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gray-900 gap-4">
            <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
            <p className="text-sm font-black text-purple-300 uppercase tracking-widest">Neural Nets Loading...</p>
          </div>
        )}

        {cameraError ? (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gray-900/90 text-center p-10 gap-4">
            <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-3xl flex items-center justify-center border border-red-500/20">
               <CameraOff size={40} />
            </div>
            <p className="text-gray-300 font-bold max-w-xs leading-relaxed">{cameraError}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-2 text-red-400 text-xs font-black uppercase tracking-widest hover:text-red-300 transition-colors"
            >
              Reset Session
            </button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted
              className="w-full h-full object-cover transform -scale-x-100"
            ></video>
            {/* HUD Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10 p-6 flex flex-col justify-between">
               <div className="flex justify-between items-start opacity-30">
                  <div className="w-10 h-10 border-t-2 border-l-2 border-white rounded-tl-xl"></div>
                  <div className="w-10 h-10 border-t-2 border-r-2 border-white rounded-tr-xl"></div>
               </div>
               {!!cameraStream && (
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-0.5 bg-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.5)] animate-[scan_4s_ease-in-out_infinite]"></div>
                 </div>
               )}
               <div className="flex justify-between items-end opacity-30">
                  <div className="w-10 h-10 border-b-2 border-l-2 border-white rounded-bl-xl"></div>
                  <div className="w-10 h-10 border-b-2 border-r-2 border-white rounded-br-xl"></div>
               </div>
            </div>
          </>
        )}
      </div>

      <div className="w-full mt-6 grid grid-cols-2 gap-4">
        <div className="bg-gray-900/50 p-4 rounded-3xl border border-gray-800 flex flex-col gap-1 shadow-inner">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Neural Emotion</span>
            <Eye size={14} className="text-purple-400" />
          </div>
          <span className="text-2xl font-black text-white capitalize tracking-tight">{globalEmotion}</span>
        </div>
        <div className="bg-gray-900/50 p-4 rounded-3xl border border-gray-800 flex flex-col gap-1 shadow-inner">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Fatigue Index</span>
            <Activity size={14} className="text-pink-400" />
          </div>
          <span className="text-2xl font-black text-white tracking-tight">{globalFatigue}<span className="text-xs text-gray-600 ml-1">%</span></span>
        </div>
      </div>
    </div>
  );
};

export default WebcamMonitor;