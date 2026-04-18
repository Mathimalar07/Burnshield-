import React, { memo } from 'react';
import { Monitor, Zap, HeartPulse, Activity } from 'lucide-react';
import BurnoutMeter from './BurnoutMeter';
import useStore from '../store/useStore';

const ProgressBar = memo(({ label, percentage, icon: Icon, color }) => (
  <div className="mb-5 last:mb-0">
    <div className="flex justify-between items-center mb-2.5">
      <div className="flex items-center gap-3 text-gray-400 font-bold text-xs uppercase tracking-widest">
        <Icon size={16} className="text-gray-500" />
        {label}
      </div>
      <span className="text-white font-black text-sm">{Math.round(percentage)}%</span>
    </div>
    <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden p-0.5 border border-gray-800">
      <div className={`h-full ${color} rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(255,255,255,0.1)]`} style={{ width: `${percentage}%` }}></div>
    </div>
  </div>
));

const BurnoutOverview = () => {
  const { burnoutMetrics } = useStore();
  const { score, stress, focus, recovery } = burnoutMetrics;

  return (
    <div className="bg-[#1E293B] rounded-[2.5rem] p-8 sm:p-10 border border-gray-800 shadow-2xl h-full flex flex-col justify-between group transition-all hover:bg-gray-800/40">
      <div className="mb-6">
        <h2 className="text-2xl font-black text-white tracking-tight mb-2 flex items-center gap-3">
          <Activity size={24} className="text-purple-400" />
          Burnout Overview
        </h2>
        <p className="text-gray-400 text-sm font-medium">Real-time physiological indicators</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center mb-10 bg-gray-900/40 rounded-[2rem] p-8 shadow-inner border border-gray-800/50">
        <BurnoutMeter score={score} />
        <p className="text-center text-gray-500 text-sm mt-8 font-semibold max-w-[200px] leading-relaxed">
          {score > 70 ? "Critical stress detected. Immediate recovery required." : 
           score > 40 ? "Stable but showing signs of mental fatigue." :
           "Optimal neurological state detected. Great job!"}
        </p>
      </div>

      <div className="bg-gray-900/40 rounded-[2rem] p-8 shadow-inner border border-gray-800/50 space-y-2">
        <ProgressBar label="Workplace Stress" percentage={stress} icon={Zap} color="bg-red-500" />
        <ProgressBar label="Focus Capacity" percentage={focus} icon={Monitor} color="bg-blue-500" />
        <ProgressBar label="Recovery Level" percentage={recovery} icon={HeartPulse} color="bg-emerald-500" />
      </div>
    </div>
  );
};

export default memo(BurnoutOverview);
