import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Hook to manage map loading state and progress
 */
export const useMapLoading = (options = {}) => {
  const {
    autoStart = true,
    simulateProgress = true,
    progressSteps = [
      { progress: 10, message: 'در حال راه اندازی نقشه', delay: 300 },
      { progress: 25, message: "بارگذاری لایه‌های پایه...", delay: 500 },
      { progress: 45, message: "دریافت اطلاعات ...", delay: 800 },
      { progress: 65, message: "Processing geometries...", delay: 600 },
      { progress: 80, message: "Optimizing display...", delay: 400 },
      { progress: 95, message: "Finalizing...", delay: 300 },
      { progress: 100, message: "آماده!", delay: 1500 }
    ]
  } = options;

  const [isLoading, setIsLoading] = useState(autoStart);
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState("Loading...");
  const [loadingPhase, setLoadingPhase] = useState("initializing");
  
  const progressTimeoutRef = useRef(null);
  const startTimeRef = useRef(null);
  const currentStepRef = useRef(0);

  // Start loading process
  const startLoading = useCallback((customMessage = "Loading map data...") => {
    setIsLoading(true);
    setProgress(0);
    setCurrentMessage(customMessage);
    setLoadingPhase("initializing");
    startTimeRef.current = Date.now();
    currentStepRef.current = 0;
  }, []);

  // Complete loading process
  const completeLoading = useCallback(() => {
    setProgress(100);
    setCurrentMessage("Ready!");
    setLoadingPhase("complete");
    
    // Small delay before hiding
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  // Update progress manually
  const updateProgress = useCallback((newProgress, message = null) => {
    setProgress(Math.min(Math.max(newProgress, 0), 100));
    if (message) {
      setCurrentMessage(message);
    }
    
    // Update phase based on progress
    if (newProgress < 25) setLoadingPhase("initializing");
    else if (newProgress < 50) setLoadingPhase("loading");
    else if (newProgress < 75) setLoadingPhase("processing");
    else if (newProgress < 100) setLoadingPhase("finalizing");
    else setLoadingPhase("complete");
  }, []);

  // Simulate automatic progress
  const simulateAutoProgress = useCallback(() => {
    if (!simulateProgress || currentStepRef.current >= progressSteps.length) {
      return;
    }

    const step = progressSteps[currentStepRef.current];
    
    progressTimeoutRef.current = setTimeout(() => {
      updateProgress(step.progress, step.message);
      currentStepRef.current++;
      
      if (currentStepRef.current < progressSteps.length) {
        simulateAutoProgress();
      } else {
        // Auto-complete after all steps
        setTimeout(completeLoading, 500);
      }
    }, step.delay);
  }, [simulateProgress, progressSteps, updateProgress, completeLoading]);

  // Start auto-progress when loading begins
  useEffect(() => {
    if (isLoading && simulateProgress && currentStepRef.current === 0) {
      simulateAutoProgress();
    }
    
    return () => {
      if (progressTimeoutRef.current) {
        clearTimeout(progressTimeoutRef.current);
      }
    };
  }, [isLoading, simulateProgress, simulateAutoProgress]);

  // Add specific loading steps for different operations
  const addLoadingStep = useCallback((stepProgress, message, estimatedDuration = 500) => {
    return new Promise((resolve) => {
      updateProgress(stepProgress, message);
      setTimeout(resolve, estimatedDuration);
    });
  }, [updateProgress]);

  // Batch loading operations
  const runLoadingSequence = useCallback(async (steps) => {
    setIsLoading(true);
    setProgress(0);
    
    for (const step of steps) {
      await addLoadingStep(step.progress, step.message, step.duration);
    }
    
    completeLoading();
  }, [addLoadingStep, completeLoading]);

  // Get loading statistics
  const getLoadingStats = useCallback(() => {
    const elapsedTime = startTimeRef.current ? Date.now() - startTimeRef.current : 0;
    const estimatedTotal = progressSteps.reduce((sum, step) => sum + step.delay, 0);
    const remainingTime = Math.max(0, estimatedTotal - elapsedTime);
    
    return {
      elapsedTime,
      estimatedTotal,
      remainingTime,
      currentStep: currentStepRef.current,
      totalSteps: progressSteps.length,
      phase: loadingPhase
    };
  }, [progressSteps, loadingPhase]);

  // Reset loading state
  const resetLoading = useCallback(() => {
    if (progressTimeoutRef.current) {
      clearTimeout(progressTimeoutRef.current);
    }
    setIsLoading(false);
    setProgress(0);
    setCurrentMessage("Loading...");
    setLoadingPhase("initializing");
    currentStepRef.current = 0;
    startTimeRef.current = null;
  }, []);

  return {
    // State
    isLoading,
    progress,
    currentMessage,
    loadingPhase,
    
    // Actions
    startLoading,
    completeLoading,
    updateProgress,
    addLoadingStep,
    runLoadingSequence,
    resetLoading,
    
    // Utils
    getLoadingStats
  };
};