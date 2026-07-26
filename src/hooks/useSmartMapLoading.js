import { useState, useCallback, useRef, useEffect } from 'react';
import { dataSourceDetector, DATA_SOURCE_TYPES } from '../utils/DataSourceDetector';

/**
 * Enhanced hook for smart map loading with data source detection
 */
export const useSmartMapLoading = (options = {}) => {
  const {
    enableSourceDetection = true,
    cacheEnabled = true,
    memoryEnabled = true,
    indexedDBEnabled = true,
    defaultTimeout = 30000,
    retryAttempts = 3,
    retryDelay = 1000
  } = options;

  // State management
  const [loadingOperations, setLoadingOperations] = useState(new Map());
  const [globalLoadingState, setGlobalLoadingState] = useState(false);
  const [cacheStats, setCacheStats] = useState({
    hits: 0,
    misses: 0,
    size: 0
  });

  // Refs for caching and cleanup
  const memoryCache = useRef(new Map());
  const abortControllers = useRef(new Map());
  const retryCounters = useRef(new Map());

  // Check if any operations are loading
  useEffect(() => {
    const hasLoading = Array.from(loadingOperations.values())
      .some(op => op.isLoading);
    setGlobalLoadingState(hasLoading);
  }, [loadingOperations]);

  /**
   * Start a loading operation with smart source detection
   */
  const startLoading = useCallback(async (identifier, loadingConfig = {}) => {
    const {
      url = null,
      cacheKey = null,
      dataSize = null,
      requestMethod = 'GET',
      headers = {},
      timeout = defaultTimeout,
      onProgress = null,
      customMessage = null,
      forceRefresh = false
    } = loadingConfig;

    // Check memory cache first (if enabled and not forcing refresh)
    if (memoryEnabled && !forceRefresh && memoryCache.current.has(identifier)) {
      const cachedData = memoryCache.current.get(identifier);
      const isExpired = Date.now() - cachedData.timestamp > (cachedData.ttl || 300000); // 5 min default TTL
      
      if (!isExpired) {
        console.log(`⚡ Memory cache hit for ${identifier}`);
        setCacheStats(prev => ({ ...prev, hits: prev.hits + 1 }));
        
        // Simulate very fast loading for cached data
        const detection = dataSourceDetector.detectSource(identifier, {
          fromMemory: true,
          dataSize: JSON.stringify(cachedData.data).length
        });

        setLoadingOperations(prev => new Map(prev.set(identifier, {
          isLoading: true,
          startTime: performance.now(),
          detection,
          message: customMessage || 'Loading from memory...'
        })));

        // Simulate brief loading for UX consistency
        setTimeout(() => {
          setLoadingOperations(prev => {
            const newMap = new Map(prev);
            newMap.delete(identifier);
            return newMap;
          });
          
          dataSourceDetector.recordCompletion(identifier, {
            success: true,
            actualTime: performance.now() - performance.now(),
            actualSource: DATA_SOURCE_TYPES.MEMORY
          });
        }, 50);

        return cachedData.data;
      } else {
        // Remove expired cache entry
        memoryCache.current.delete(identifier);
      }
    }

    // Detect data source
    const detection = enableSourceDetection 
      ? dataSourceDetector.detectSource(identifier, {
          url,
          cacheKey,
          dataSize,
          requestMethod,
          headers,
          fromCache: cacheEnabled && !forceRefresh,
          fromMemory: false,
          fromIndexedDB: indexedDBEnabled && !forceRefresh
        })
      : {
          sourceType: DATA_SOURCE_TYPES.API,
          isLocal: false,
          isFast: false,
          estimatedTime: 2000,
          shouldShowLoading: true
        };

    // Update loading state
    setLoadingOperations(prev => new Map(prev.set(identifier, {
      isLoading: true,
      startTime: performance.now(),
      detection,
      message: customMessage || getDefaultMessage(detection.sourceType),
      progress: 0,
      onProgress
    })));

    // Create abort controller
    const abortController = new AbortController();
    abortControllers.current.set(identifier, abortController);

    try {
      // Simulate progress for longer operations
      let progressInterval = null;
      if (detection.estimatedTime > 1000 && onProgress) {
        let currentProgress = 0;
        progressInterval = setInterval(() => {
          currentProgress = Math.min(currentProgress + Math.random() * 10, 90);
          onProgress(currentProgress);
          
          setLoadingOperations(prev => {
            const newMap = new Map(prev);
            const existing = newMap.get(identifier);
            if (existing) {
              newMap.set(identifier, { ...existing, progress: currentProgress });
            }
            return newMap;
          });
        }, 200);
      }

      // Perform the actual loading operation
      const result = await performLoadingOperation(identifier, loadingConfig, abortController.signal);

      // Clear progress interval
      if (progressInterval) {
        clearInterval(progressInterval);
      }

      // Cache the result if successful
      if (memoryEnabled && result) {
        memoryCache.current.set(identifier, {
          data: result,
          timestamp: Date.now(),
          ttl: 300000 // 5 minutes
        });
        setCacheStats(prev => ({ 
          ...prev, 
          size: memoryCache.current.size,
          misses: prev.misses + 1 
        }));
      }

      // Record completion
      const actualTime = performance.now() - (loadingOperations.get(identifier)?.startTime || 0);
      dataSourceDetector.recordCompletion(identifier, {
        success: true,
        actualTime,
        actualSource: detection.sourceType,
        dataSize: result ? JSON.stringify(result).length : 0
      });

      // Update final progress
      if (onProgress) {
        onProgress(100);
      }

      return result;

    } catch (error) {
      console.error(`❌ Loading failed for ${identifier}:`, error);
      
      // Handle retries
      const retryCount = retryCounters.current.get(identifier) || 0;
      if (retryCount < retryAttempts && error.name !== 'AbortError') {
        retryCounters.current.set(identifier, retryCount + 1);
        console.log(`🔄 Retrying ${identifier} (attempt ${retryCount + 1}/${retryAttempts})`);
        
        // Exponential backoff
        const delay = retryDelay * Math.pow(2, retryCount);
        await new Promise(resolve => setTimeout(resolve, delay));
        
        return startLoading(identifier, loadingConfig);
      }

      // Record failed completion
      const actualTime = performance.now() - (loadingOperations.get(identifier)?.startTime || 0);
      dataSourceDetector.recordCompletion(identifier, {
        success: false,
        actualTime,
        actualSource: detection.sourceType,
        error: error.message
      });

      throw error;

    } finally {
      // Cleanup
      abortControllers.current.delete(identifier);
      retryCounters.current.delete(identifier);
      
      setLoadingOperations(prev => {
        const newMap = new Map(prev);
        newMap.delete(identifier);
        return newMap;
      });
    }
  }, [enableSourceDetection, cacheEnabled, memoryEnabled, indexedDBEnabled, defaultTimeout, retryAttempts, retryDelay, loadingOperations]);

  /**
   * Cancel a loading operation
   */
  const cancelLoading = useCallback((identifier) => {
    const controller = abortControllers.current.get(identifier);
    if (controller) {
      controller.abort();
      abortControllers.current.delete(identifier);
    }

    setLoadingOperations(prev => {
      const newMap = new Map(prev);
      newMap.delete(identifier);
      return newMap;
    });

    retryCounters.current.delete(identifier);
  }, []);

  /**
   * Cancel all loading operations
   */
  const cancelAllLoading = useCallback(() => {
    abortControllers.current.forEach(controller => controller.abort());
    abortControllers.current.clear();
    retryCounters.current.clear();
    setLoadingOperations(new Map());
  }, []);

  /**
   * Check if a specific operation is loading
   */
  const isLoading = useCallback((identifier) => {
    return loadingOperations.has(identifier);
  }, [loadingOperations]);

  /**
   * Get loading state for a specific operation
   */
  const getLoadingState = useCallback((identifier) => {
    return loadingOperations.get(identifier) || null;
  }, [loadingOperations]);

  /**
   * Clear memory cache
   */
  const clearCache = useCallback((identifier = null) => {
    if (identifier) {
      memoryCache.current.delete(identifier);
    } else {
      memoryCache.current.clear();
    }
    setCacheStats(prev => ({ 
      ...prev, 
      size: memoryCache.current.size 
    }));
  }, []);

  /**
   * Get cache statistics
   */
  const getCacheStats = useCallback(() => {
    return {
      ...cacheStats,
      hitRate: cacheStats.hits + cacheStats.misses > 0 
        ? Math.round((cacheStats.hits / (cacheStats.hits + cacheStats.misses)) * 100)
        : 0
    };
  }, [cacheStats]);

  /**
   * Get performance statistics
   */
  const getPerformanceStats = useCallback(() => {
    return {
      ...dataSourceDetector.getStats(),
      cache: getCacheStats(),
      activeOperations: loadingOperations.size,
      memoryUsage: memoryCache.current.size
    };
  }, [getCacheStats, loadingOperations.size]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelAllLoading();
      memoryCache.current.clear();
    };
  }, [cancelAllLoading]);

  return {
    // State
    isGlobalLoading: globalLoadingState,
    loadingOperations,
    
    // Actions
    startLoading,
    cancelLoading,
    cancelAllLoading,
    
    // Getters
    isLoading,
    getLoadingState,
    
    // Cache management
    clearCache,
    getCacheStats,
    
    // Performance
    getPerformanceStats
  };
};

/**
 * Perform the actual loading operation
 * This is a placeholder that should be replaced with your actual API calls
 */
async function performLoadingOperation(identifier, config, signal) {
  const { url, requestMethod = 'GET', headers = {}, timeout = 30000 } = config;
  
  if (!url) {
    throw new Error('No URL provided for loading operation');
  }

  // Simulate network delay based on URL
  const isLocalhost = url.includes('localhost') || url.includes('127.0.0.1');
  const baseDelay = isLocalhost ? 100 : 500;
  const randomDelay = Math.random() * 1000;
  
  await new Promise(resolve => setTimeout(resolve, baseDelay + randomDelay));
  
  // Check if aborted
  if (signal.aborted) {
    throw new Error('AbortError');
  }
  
  // Simulate API response
  return {
    id: identifier,
    data: `Mock data for ${identifier}`,
    timestamp: Date.now(),
    source: url
  };
}

/**
 * Get default loading message based on source type
 */
function getDefaultMessage(sourceType) {
  const messages = {
    [DATA_SOURCE_TYPES.MEMORY]: 'Loading from memory...',
    [DATA_SOURCE_TYPES.CACHE]: 'Loading from cache...',
    [DATA_SOURCE_TYPES.INDEXED_DB]: 'Loading from database...',
    [DATA_SOURCE_TYPES.LOCAL_STORAGE]: 'Loading from storage...',
    [DATA_SOURCE_TYPES.SESSION_STORAGE]: 'Loading from session...',
    [DATA_SOURCE_TYPES.LOCAL_FILE]: 'Loading file...',
    [DATA_SOURCE_TYPES.API]: 'Loading data...',
    [DATA_SOURCE_TYPES.REMOTE]: 'Fetching from server...'
  };
  
  return messages[sourceType] || 'Loading...';
}

export default useSmartMapLoading;