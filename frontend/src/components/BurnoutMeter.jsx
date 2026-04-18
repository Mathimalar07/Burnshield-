import React, { memo } from 'react';

const BurnoutMeter = ({ score }) => {
  // Score is 0 to 100
  const maxDash = 251.32;
  const fillLevel = (score / 100) * maxDash;
  const dashOffset = maxDash - fillLevel;

  let colorClass = "text-emerald-500";
  let label = "LOW";
  if (score >= 70) {
    colorClass = "text-red-500";
    label = "HIGH";
  } else if (score >= 40) {
    colorClass = "text-yellow-400";
    label = "MEDIUM";
  }

  return (
    <div className="relative flex flex-col items-center justify-center -mt-4">
      <svg className="w-64 h-40" viewBox="0 0 200 120">
        {/* Background Arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#1E293B"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Colorful Gradient Arc */}
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />   {/* Emerald */}
            <stop offset="50%" stopColor="#FACC15" />  {/* Yellow */}
            <stop offset="100%" stopColor="#EF4444" /> {/* Red */}
          </linearGradient>
        </defs>
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={maxDash}
          strokeDashoffset={dashOffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute top-[65px] flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Burnout Index</span>
        <span className="text-5xl font-black text-white mt-1 leading-tight tracking-tighter">{Math.round(score)}</span>
        <span className={`mt-3 text-[11px] font-black px-4 py-1.5 rounded-full bg-opacity-10 uppercase tracking-[0.15em] border ${colorClass.replace('text-', 'bg-')} ${colorClass} ${colorClass.replace('text-', 'border-')}/30`}>
          {label}
        </span>
      </div>
    </div>
  );
};

export default memo(BurnoutMeter);
