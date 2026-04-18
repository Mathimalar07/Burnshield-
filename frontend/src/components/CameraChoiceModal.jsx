import React, { useState } from 'react';
import { Camera, CameraOff, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CameraChoiceModal = ({ onUpdate }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChoice = async (choice) => {
    try {
      setLoading(true);
      await onUpdate(choice);
    } catch (e) {
      console.error("Choice error:", e);
    } finally {
      setLoading(false);
      if (choice) {
        navigate('/dashboard');
      } else {
        navigate('/assessment');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 md:p-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center">
               <Camera size={40} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Enable Camera Monitoring?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto leading-relaxed">
            Burnshield can monitor your facial expressions and eye blinking to provide more accurate burnout predictions. If you opt-out, we'll rely on our assessment forms.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center max-w-full mx-auto">
            <button 
              onClick={() => handleChoice(true)}
              disabled={loading}
              className="flex-1 flex flex-col items-center p-6 border-2 border-purple-500/30 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/20 rounded-2xl transition-all font-semibold text-white"
            >
              <Camera size={32} className="text-purple-400 mb-3" />
              <span>Yes, Enable</span>
              <span className="text-xs font-normal text-gray-400 mt-2">Best for accurate insights</span>
            </button>
            <button 
              onClick={() => handleChoice(false)}
              disabled={loading}
              className="flex-1 flex flex-col items-center p-6 border-2 border-gray-700 hover:border-gray-600 bg-gray-800 hover:bg-gray-700 rounded-2xl transition-all font-semibold text-white"
            >
              <CameraOff size={32} className="text-gray-500 mb-3" />
              <span>No, Thanks</span>
              <span className="text-xs font-normal text-gray-400 mt-2">Go to Assessment</span>
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400 bg-gray-800/50 rounded-lg py-3 px-4 w-max mx-auto border border-gray-700/50">
            <AlertCircle size={14} />
            <span>We respect your privacy. Video data is processed locally.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraChoiceModal;
