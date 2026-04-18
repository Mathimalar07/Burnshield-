import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, Wind, ChevronRight, Activity, Moon, Battery, Coffee, HeartPulse, Timer, Play, RotateCcw } from 'lucide-react';

const BreathingTimer = () => {
  const [seconds, setSeconds] = useState(60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setSeconds(60);
    setIsActive(false);
  };

  return (
    <div className="bg-gray-900/60 rounded-3xl p-6 border border-purple-500/20 shadow-inner flex flex-col items-center gap-4 mt-4 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-800" />
          <circle 
            cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
            strokeDasharray={364.4} 
            strokeDashoffset={364.4 - (364.4 * seconds) / 60} 
            strokeLinecap="round" 
            className="text-purple-500 transition-all duration-1000" 
          />
        </svg>
        <span className="absolute text-3xl font-black text-white">{seconds}s</span>
      </div>
      <div className="flex gap-3">
        <button onClick={toggle} className="bg-purple-600 hover:bg-purple-500 text-white p-3 rounded-full shadow-lg transition-all active:scale-90">
          {isActive ? <Timer size={20} /> : <Play size={20} className="ml-0.5" />}
        </button>
        <button onClick={reset} className="bg-gray-800 hover:bg-gray-700 text-gray-400 p-3 rounded-full transition-all active:scale-90">
          <RotateCcw size={20} />
        </button>
      </div>
      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Inhale ... Exhale ...</p>
    </div>
  );
};

const PreventionStep = ({ number, title, description, isActive, onClick }) => (
  <div 
    onClick={onClick}
    className={`relative flex gap-4 transition-all duration-500 cursor-pointer group ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
  >
    {/* Connecting line */}
    {number < 3 && <div className="absolute left-4 top-8 bottom-[-24px] w-[2px] bg-purple-500/10"></div>}
    
    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0 z-10 transition-all duration-500 ${isActive ? 'bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]' : 'bg-gray-800 text-gray-500 border border-gray-700 group-hover:border-purple-500/40'}`}>
      {number}
    </div>
    
    <div className="pb-8">
      <h3 className={`font-bold transition-colors ${isActive ? 'text-white text-lg' : 'text-gray-400'}`}>{title}</h3>
      {isActive && (
        <p className="text-gray-500 text-xs leading-relaxed mt-1 max-w-[280px] animate-in fade-in duration-700">
          {description}
        </p>
      )}
    </div>
  </div>
);

const BurnoutPrevention = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="bg-[#18181B] rounded-[3rem] p-8 sm:p-12 border border-white/5 shadow-2xl h-full flex flex-col xl:flex-row gap-12 overflow-hidden relative group">
      
      {/* Decorative Blob */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none group-hover:bg-purple-800/30 transition-colors duration-1000"></div>

      <div className="flex-1 relative z-10 flex flex-col justify-between min-h-[400px]">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight mb-3 flex items-center gap-3">
            <Sparkles className="text-purple-500 animate-pulse" size={32} />
            Preventive Path
          </h2>
          <p className="text-gray-400 font-medium max-w-md">Scientifically proven methods to reverse burnout at any stage.</p>
        </div>

        {/* Dynamic Action Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-4">
           {activeStep === 1 && (
             <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-purple-500/10 rounded-[2rem] flex items-center justify-center border border-purple-500/20 mb-4">
                   <Wind className="text-purple-400" size={40} />
                </div>
                <h4 className="text-white font-black text-xl mb-1">Mindfulness Mode</h4>
                <p className="text-gray-500 text-xs uppercase tracking-[0.2em] font-bold mb-6">Regulate your nervous system</p>
                <BreathingTimer />
             </div>
           )}

           {activeStep === 2 && (
             <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500 text-center">
                <div className="w-20 h-20 bg-blue-500/10 rounded-[2rem] flex items-center justify-center border border-blue-500/20 mb-4">
                   <Battery className="text-blue-400" size={40} />
                </div>
                <h4 className="text-white font-black text-xl mb-1">Load Reduction</h4>
                <p className="text-gray-500 text-xs uppercase tracking-[0.2em] font-bold mb-6">Immediate Stress Relief</p>
                <div className="grid grid-cols-1 gap-3 w-full max-w-xs">
                   <div className="bg-gray-900/40 p-4 rounded-2xl border border-gray-800 text-left">
                      <h5 className="text-white font-bold text-sm flex items-center gap-2"><Coffee size={14} className="text-orange-400"/> Digital Detox</h5>
                      <p className="text-gray-500 text-[10px] mt-1 line-height-relaxed">Turn off notifications for 15 mins. Focus on one single task.</p>
                   </div>
                   <div className="bg-gray-900/40 p-4 rounded-2xl border border-gray-800 text-left">
                      <h5 className="text-white font-bold text-sm flex items-center gap-2"><HeartPulse size={14} className="text-red-400"/> Micro-Break</h5>
                      <p className="text-gray-500 text-[10px] mt-1 line-height-relaxed">Stand up and look at something 20 feet away for 20 seconds.</p>
                   </div>
                </div>
             </div>
           )}

           {activeStep === 3 && (
             <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500 text-center text-white">
                <div className="w-64 h-64 bg-emerald-500/5 rounded-full border-2 border-dashed border-emerald-500/20 flex items-center justify-center relative overflow-hidden">
                    <Moon size={80} className="text-emerald-400 animate-bounce transition-all duration-[3000ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/10 to-transparent"></div>
                </div>
                <h4 className="text-white font-black text-xl mt-6 mb-1">Full Recovery</h4>
                <p className="text-gray-500 text-xs uppercase tracking-[0.2em] font-bold">Disconnect & Recharge</p>
                <div className="mt-6 space-y-2">
                   <span className="block px-6 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-black uppercase tracking-widest">Plan 8h Sleep Cycle</span>
                   <span className="block px-6 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-gray-400 text-[10px] font-black uppercase tracking-widest">Hydration: 500ml now</span>
                </div>
             </div>
           )}
        </div>
      </div>

      <div className="w-full xl:w-[480px] bg-gray-900/40 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/5 relative z-10 flex flex-col justify-center gap-2">
        <div className="mb-10">
           <h3 className="text-xs font-black uppercase tracking-[0.3em] text-purple-500 mb-2">Step-by-Step</h3>
           <p className="text-white font-bold text-lg">Click a strategy to explore details.</p>
        </div>
        
        <div className="flex flex-col flex-1 justify-center">
          <PreventionStep 
            number={1} 
            title="Improve Mindfulness" 
            description="Our mind is often out of control because we over-consume. Try taking short breaks to practice deep breathing and refocus on the present."
            isActive={activeStep === 1}
            onClick={() => setActiveStep(1)} 
          />
          <PreventionStep 
            number={2} 
            title="Reduce Stress" 
            description="Identify stressful triggers and establish hard boundaries. Reduce multitasking and implement the 20-20-20 rule."
            isActive={activeStep === 2} 
            onClick={() => setActiveStep(2)}
          />
          <PreventionStep 
            number={3} 
            title="Get Recovery" 
            description="Focus on high-quality sleep and disconnecting entirely. Balance your dopamine levels by engaging in offline hobbies."
            isActive={activeStep === 3} 
            onClick={() => setActiveStep(3)}
          />
        </div>

        <button 
          onClick={() => setActiveStep(1)}
          className="mt-6 w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-4 px-8 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 active:scale-[0.98] group"
        >
          Improve Now
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
};

export default BurnoutPrevention;
