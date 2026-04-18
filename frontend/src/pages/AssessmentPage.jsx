import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, ChevronRight, Activity, ShieldCheck, AlertCircle, Heart } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const questions = [
  "I feel emotionally drained from my work.",
  "I feel used up at the end of the workday.",
  "I feel fatigued when I get up in the morning.",
  "Working all day is really a strain for me.",
  "I feel burned out from my work.",
  "I feel frustrated by my job.",
  "I feel I'm working too hard on my job.",
  "I feel like I'm at the end of my rope.",
  "I have become more callous toward people.",
  "I worry that this job is hardening me emotionally."
];

const AssessmentPage = () => {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (qIndex, value) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = value;
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    // Max score is 10 questions * 4 = 40.
    let total = 0;
    answers.forEach((ans) => {
      if (ans !== null) total += ans;
    });
    return Math.round((total / 40) * 100);
  };

  const handleSubmit = async () => {
    if (answers.includes(null)) {
      toast.error("Please answer all questions before submitting.");
      return;
    }
    
    setIsSubmitting(true);
    const score = calculateScore();
    try {
      await api.post('/metrics/track', {
        assessmentScore: score,
        typingSpeed: 0,
        screenUsageTime: 0,
      });
      toast.success("Assessment submitted successfully!");
      setResult(score);
    } catch (error) {
      console.error("Error submitting assessment", error);
      toast.error("Failed to submit assessment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRiskLevel = (score) => {
    if (score > 70) return { label: 'CRITICAL', color: 'text-red-500', bg: 'bg-red-500/10', desc: 'Severe burnout risk detected. Immediate rest is vital.' };
    if (score > 40) return { label: 'MODERATE', color: 'text-yellow-500', bg: 'bg-yellow-500/10', desc: 'Early signs of exhaustion. Consider taking some time off.' };
    return { label: 'LOW', color: 'text-emerald-500', bg: 'bg-emerald-500/10', desc: 'Healthy focus levels. Continue maintaining your work-life balance.' };
  };

  if (result !== null) {
    const risk = getRiskLevel(result);
    return (
      <div className="min-h-full flex items-center justify-center p-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="bg-[#1E293B] border border-gray-800 rounded-[3rem] p-12 max-w-xl w-full text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className={`w-24 h-24 ${risk.bg} ${risk.color} rounded-full flex items-center justify-center mx-auto mb-8 border border-current opacity-80 shadow-2xl`}>
             <ShieldCheck size={48} />
          </div>

          <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">Diagnostic Results</h2>
          <div className={`text-5xl font-black mb-6 ${risk.color}`}>{result}%</div>
          
          <div className={`px-6 py-4 rounded-2xl ${risk.bg} border border-current/20 inline-flex flex-col mb-10`}>
             <span className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-60 ${risk.color}`}>Calculated Risk</span>
             <span className={`text-2xl font-black ${risk.color}`}>{risk.label}</span>
          </div>

          <p className="text-gray-400 mb-12 leading-relaxed text-lg">{risk.desc}</p>

          <div className="flex flex-col gap-4">
             <button 
               onClick={() => navigate('/dashboard')}
               className="w-full py-5 bg-white text-gray-900 font-black rounded-3xl transition-all hover:bg-gray-200 uppercase tracking-widest text-sm active:scale-95"
             >
               Return to Dashboard
             </button>
             <button 
               onClick={() => navigate('/preventive-path')}
               className="w-full py-5 bg-purple-600/10 border border-purple-500/30 text-purple-400 font-black rounded-3xl transition-all hover:bg-purple-600/20 uppercase tracking-widest text-sm active:scale-95"
             >
               Take Preventive Action
             </button>
          </div>
        </div>
      </div>
    );
  }

  const isFormValid = !answers.includes(null);

  return (
    <div className="p-8 max-w-[1200px] mx-auto min-h-full flex flex-col gap-10 pb-20 justify-center">
      
      <div className="flex flex-col items-center text-center gap-6 mb-4">
        <div className="w-20 h-20 bg-purple-500/20 text-purple-400 rounded-3xl flex items-center justify-center border border-purple-500/30 shadow-xl">
          <ShieldCheck size={40} />
        </div>
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">Subjective Diagnostic</h1>
          <p className="text-gray-400 text-lg font-medium leading-relaxed">
            Clinical burnout assessment based on the Maslach Burnout Inventory. 
            This is a private, manual survey to help you understand your emotional state.
          </p>
        </div>
      </div>

      <div className="flex justify-center">
        {!showManual ? (
          <div className="bg-[#1E293B] border border-gray-800 rounded-[2.5rem] p-12 max-w-lg w-full flex flex-col items-center justify-center text-center group transition-all hover:bg-gray-800/40 shadow-2xl">
             <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-2xl flex items-center justify-center mb-8 border border-purple-500/20 shadow-lg">
                <ClipboardList size={32} />
             </div>
             <h3 className="text-2xl font-black text-white mb-4">Start Assessment</h3>
             <p className="text-gray-400 mb-10 text-sm leading-relaxed">The following 10 questions will evaluate your emotional exhaustion and occupational stress levels.</p>
             <button 
               onClick={() => setShowManual(true)}
               className="w-full py-5 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-3xl transition-all shadow-xl shadow-purple-500/20 flex items-center justify-center gap-3 uppercase tracking-widest text-sm active:scale-95"
             >
               Activate Questionnaire
             </button>
          </div>
        ) : (
          <div className="bg-[#1E293B] border border-gray-800 rounded-[2.5rem] p-8 md:p-12 w-full max-w-3xl flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-12">
               <div className="flex items-center gap-4 text-purple-400">
                 <Heart size={24} />
                 <h3 className="text-2xl font-black text-white">Manual Survey</h3>
               </div>
               <span className="text-[10px] font-black text-gray-500 border border-gray-800 px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">Scale: 0 - 4</span>
            </div>

            <div className="space-y-12 flex-1 overflow-y-auto pr-4 max-h-[600px] mb-12 custom-scrollbar">
              {questions.map((q, i) => (
                <div key={i} className="group animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                  <h4 className="text-lg font-bold text-gray-200 mb-6 flex gap-4">
                    <span className="text-purple-500 font-black opacity-40">{i+1}.</span> 
                    {q}
                  </h4>
                  <div className="grid grid-cols-5 gap-3">
                     {['Never', 'Rarely', 'Some', 'Often', 'Always'].map((label, val) => (
                       <button
                         key={val}
                         onClick={() => handleSelect(i, val)}
                         className={`flex flex-col items-center justify-center gap-2 py-4 rounded-2xl transition-all ${
                           answers[i] === val 
                             ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/30 border-purple-500' 
                             : 'bg-gray-900/40 text-gray-500 hover:text-gray-300 border border-gray-800 hover:border-gray-700'
                         } border-2 active:scale-90`}
                       >
                         <span className="text-xs font-black uppercase tracking-tighter">{label}</span>
                         <span className="text-lg font-black">{val}</span>
                       </button>
                     ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-800 mt-auto flex flex-col md:flex-row items-center justify-between gap-6">
               <p className="text-xs text-gray-500 font-medium italic">All answers are used locally to calculate your risk score.</p>
               <button
                 onClick={handleSubmit}
                 disabled={isSubmitting}
                 className={`w-full md:w-auto py-5 px-12 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black rounded-3xl transition-all shadow-xl shadow-purple-500/20 flex items-center justify-center gap-3 uppercase tracking-widest active:scale-95 ${!isFormValid ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
               >
                 {isSubmitting ? <span className="animate-pulse">Processing...</span> : <>Submit Results <ChevronRight size={20}/></>}
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssessmentPage;


