import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import api from '../services/api';
import * as faceapi from 'face-api.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const [globalEmotion, setGlobalEmotion] = useState('analyzing...');
  const [globalFatigue, setGlobalFatigue] = useState(0);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  
  const detectionIntervalRef = useRef(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        setUser(JSON.parse(userInfo));
      } catch (e) {
        localStorage.removeItem('userInfo');
      }
    }
    setLoading(false);
  }, []);

  // Global Camera Logic
  const startGlobalCamera = async () => {
    if (cameraStream) return; // Already running

    try {
      setCameraError(null);
      const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';
      
      if (!modelsLoaded) {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
        ]);
        setModelsLoaded(true);
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720, facingMode: 'user' } 
      });
      
      setCameraStream(stream);
      setIsCameraActive(true);
      
      // Start global detection
      startDetection(stream);
      return { success: true };
    } catch (err) {
      console.error("Global Camera Error:", err);
      const msg = (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') 
        ? "Camera access denied. Please enable it in browser settings."
        : "Failed to access camera hardware.";
      setCameraError(msg);
      setIsCameraActive(false);
      return { success: false, message: msg };
    }
  };

  const startDetection = (stream) => {
    if (detectionIntervalRef.current) clearInterval(detectionIntervalRef.current);
    
    const video = document.createElement('video');
    video.srcObject = stream;
    video.play();

    detectionIntervalRef.current = setInterval(async () => {
      // Pause updates if tab is hidden to save resources
      if (document.hidden || !video || video.paused || video.ended) return;
      
      try {
        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks()
          .withFaceExpressions();
          
        if (detections && detections.length > 0) {
          const expressions = detections[0].expressions;
          let maxEmotion = 'neutral';
          let maxVal = 0;
          for (const [emotion, probability] of Object.entries(expressions)) {
            if (probability > maxVal) {
              maxVal = probability;
              maxEmotion = emotion;
            }
          }
          
          let fatigue = 20; 
          if (['sad', 'fear', 'disgusted'].includes(maxEmotion)) fatigue += 50;
          if (maxEmotion === 'angry') fatigue += 40;
          if (maxEmotion === 'happy') fatigue = 5;
          fatigue += Math.floor(Math.random() * 10);
          
          setGlobalEmotion(maxEmotion);
          setGlobalFatigue(Math.min(100, fatigue));
          window.currentFaceEmotion = maxEmotion;
        }
      } catch (e) {
        // Fallback or silent skip for background
      }
    }, 3000);
  };

  const stopGlobalCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }
    setIsCameraActive(false);
  };

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  const logout = () => {
    stopGlobalCamera();
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  const updatePreferences = async (cameraEnabled) => {
    try {
      const isEnabling = cameraEnabled === true;
      const value = isEnabling ? "yes" : "no";
      
      // Hardware Side Effect
      if (isEnabling) {
        const res = await startGlobalCamera();
        if (!res.success) {
           return { success: false, message: res.message };
        }
      } else {
        stopGlobalCamera();
      }

      const { data } = await api.put('/auth/preferences', { cameraEnabled: value });
      const updatedUser = { ...user, cameraEnabled: data.cameraEnabled };
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      return { success: true };
    } catch (error) {
       return { success: false, message: error.response?.data?.message || 'Failed to update preferences' };
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, loading, login, register, logout, updatePreferences, 
      isCameraActive, setIsCameraActive,
      cameraStream, cameraError, globalEmotion, globalFatigue,
      startGlobalCamera, stopGlobalCamera, modelsLoaded
    }}>
      {children}
    </AuthContext.Provider>
  );
};

