import React, { useEffect, useRef } from 'react';
import useStore from '../store/useStore';

const GlobalTracker = () => {
  const { initSession, tick, recordKey, updateKPM, setTabVisibility } = useStore();
  const tickIntervalRef = useRef(null);
  const kpmIntervalRef = useRef(null);

  useEffect(() => {
    // 1. Initialize session on mount
    initSession();

    // 2. Setup real-time updates (Timer tick)
    tickIntervalRef.current = setInterval(tick, 1000);

    // 3. Setup KPM decay (sliding window)
    kpmIntervalRef.current = setInterval(updateKPM, 5000); // 5 sec interval for decay

    // 4. Global keydown listener
    const handleKeyDown = (e) => {
      // Ignore keys that are commonly used in shortcuts or non-typing
      if (['Meta', 'Control', 'Shift', 'Alt'].includes(e.key)) return;
      recordKey();
    };
    window.addEventListener('keydown', handleKeyDown);

    // 5. Visibility Change (Tab switches)
    const handleVisibilityChange = () => {
      setTabVisibility(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(tickIntervalRef.current);
      clearInterval(kpmIntervalRef.current);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [initSession, tick, recordKey, updateKPM, setTabVisibility]);

  return null; // This component provides global logic, no UI
};

export default GlobalTracker;
