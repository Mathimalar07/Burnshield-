import React from 'react';
import BurnoutPrevention from '../components/BurnoutPrevention';

const PreventivePathPage = () => {
  return (
    <div className="p-8 max-w-[1600px] mx-auto min-h-full flex flex-col gap-8 pb-20">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black tracking-tight text-white">Preventive Path</h1>
        <p className="text-gray-400 font-medium font-inter">Actionable strategies and mindfulness to guard your mental health.</p>
      </div>

      <div className="w-full">
        <BurnoutPrevention />
      </div>
      
      {/* Additional tips or sections could go here to make it a full page */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {[
          { title: "Deep Work Blocks", desc: "Schedule 90-minute focused sessions with 15-minute breaks.", icon: "🎯" },
          { title: "Digital Detox", desc: "Turn off non-essential notifications during high-focus hours.", icon: "📱" },
          { title: "Physical Movement", desc: "A 5-minute walk can reset your cortisol levels significantly.", icon: "🚶" }
        ].map((item, i) => (
          <div key={i} className="bg-[#1E293B] border border-gray-800 p-6 rounded-3xl hover:bg-gray-800/40 transition-all">
            <div className="text-3xl mb-4">{item.icon}</div>
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreventivePathPage;
