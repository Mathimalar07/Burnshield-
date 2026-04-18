import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // --- SESSION STATE ---
      sessionStartTime: null,
      elapsedTime: 0, // in seconds
      
      // --- TYPING / ANALYTICS STATE ---
      totalKeys: 0,
      keyTimestamps: [],
      kpm: 0,
      
      // --- UI / APP STATE ---
      isTabVisible: true,
      burnoutMetrics: {
        score: 0,
        risk: 'Stable',
        stress: 0,
        focus: 100,
        recovery: 100,
      },

      // --- ACTIONS ---
      initSession: () => {
        const { sessionStartTime } = get();
        if (!sessionStartTime) {
          set({ sessionStartTime: Date.now(), elapsedTime: 0 });
        } else {
          // Calculate initial elapsed if we already had a start time
          const elapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
          set({ elapsedTime: Math.max(0, elapsed) });
        }
      },

      tick: () => {
        const { sessionStartTime, isTabVisible } = get();
        if (!sessionStartTime || !isTabVisible) return;
        
        const currentElapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
        set({ elapsedTime: currentElapsed });
      },

      recordKey: () => {
        const now = Date.now();
        const { keyTimestamps, totalKeys } = get();
        
        // Add new timestamp and prune old ones (> 60s)
        const updatedTimestamps = [...keyTimestamps, now].filter(t => now - t < 60000);
        
        set({
          totalKeys: totalKeys + 1,
          keyTimestamps: updatedTimestamps,
          kpm: updatedTimestamps.length,
        });
      },

      updateKPM: () => {
        const now = Date.now();
        const { keyTimestamps } = get();
        const updatedTimestamps = keyTimestamps.filter(t => now - t < 60000);
        set({
          keyTimestamps: updatedTimestamps,
          kpm: updatedTimestamps.length,
        });
      },

      setTabVisibility: (visible) => {
        set({ isTabVisible: visible });
      },

      updateBurnoutMetrics: (newScore) => {
        const score = Math.round(newScore);
        const risk = score > 70 ? 'Critical' : score > 40 ? 'Moderate' : 'Stable';
        
        // Calculated mock metrics for visual consistency
        const stress = score > 50 ? Math.min(score + 15, 95) : Math.max(score - 10, 10);
        const focus = score > 50 ? Math.max(100 - score, 15) : 100 - (score / 2);
        const recovery = score > 50 ? Math.max(90 - score, 20) : 100 - (score / 3);

        set({
          burnoutMetrics: {
            score,
            risk,
            stress,
            focus,
            recovery,
          }
        });
      },

      resetSession: () => {
        set({
          sessionStartTime: Date.now(),
          elapsedTime: 0,
          totalKeys: 0,
          keyTimestamps: [],
          kpm: 0,
        });
      }
    }),
    {
      name: 'burnshield-storage',
      partialize: (state) => ({ 
        sessionStartTime: state.sessionStartTime,
        totalKeys: state.totalKeys,
      }),
    }
  )
);

export default useStore;
