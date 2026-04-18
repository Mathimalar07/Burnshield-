import React, { useState } from 'react';
import { Camera, CameraOff, AlertCircle } from 'lucide-react';

const CameraOnboarding = ({ onUpdate }) => {
  const [loading, setLoading] = useState(false);

  const handleChoice = async (choice) => {
    setLoading(true);
    await onUpdate(choice);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 md:p-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center">
               <Camera size={40} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Enable Camera Monitoring?</h2>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto leading-relaxed">
            Burnshield can monitor your facial expressions and eye blinking to provide more accurate burnout predictions. If you opt-out, we'll rely on our assessment forms and passive tracking.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center max-w-full mx-auto">
            <button 
              onClick={() => handleChoice(true)}
              disabled={loading}
              className="flex-1 flex flex-col items-center p-6 border-2 border-accent/20 hover:border-accent bg-accent/5 hover:bg-accent/10 rounded-2xl transition-all font-semibold text-gray-800"
            >
              <Camera size={32} className="text-accent mb-3" />
              <span>Yes, Enable</span>
              <span className="text-xs font-normal text-gray-500 mt-2">Best for accurate insights</span>
            </button>
            <button 
              onClick={() => handleChoice(false)}
              disabled={loading}
              className="flex-1 flex flex-col items-center p-6 border-2 border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-all font-semibold text-gray-700"
            >
              <CameraOff size={32} className="text-gray-500 mb-3" />
              <span>No, Thanks</span>
              <span className="text-xs font-normal text-gray-500 mt-2">Assessment-based only</span>
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-secondary/70 bg-secondary/5 rounded-lg py-3 px-4 w-max mx-auto">
            <AlertCircle size={14} />
            <span>We respect your privacy. Video data is processed locally.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraOnboarding;
