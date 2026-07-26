/**
 * Data Source Detection Utility
 * Detects whether data is coming from local sources (cache, memory, IndexedDB) 
 * or remote sources (API, server) and provides loading time estimates
 */

// Data source types
export const DATA_SOURCE_TYPES = {
  MEMORY: 'memory',
  CACHE: 'cache',
  INDEXED_DB: 'indexeddb',
  LOCAL_STORAGE: 'localStorage',
  SESSION_STORAGE: 'sessionStorage',
  LOCAL_FILE: 'localFile',
  API: 'api',
  REMOTE: 'remote',
  UNKNOWN: 'unknown'
};

// Source speed categories
export const SOURCE_SPEED = {
  INSTANT: 'instant',     // < 50ms
  VERY_FAST: 'very_fast', // 50-200ms
  FAST: 'fast',           // 200-500ms
  MEDIUM: 'medium',       // 500-1000ms
  SLOW: 'slow',           // 1000-3000ms
  VERY_SLOW: 'very_slow'  // > 3000ms
};

// Expected loading times for different sources (in milliseconds)
const SOURCE_TIMING = {
  [DATA_SOURCE_TYPES.MEMORY]: { min: 1, max: 10, category: SOURCE_SPEED.INSTANT },
  [DATA_SOURCE_TYPES.CACHE]: { min: 5, max: 50, category: SOURCE_SPEED.INSTANT },
  [DATA_SOURCE_TYPES.INDEXED_DB]: { min: 20, max: 200, category: SOURCE_SPEED.VERY_FAST },
  [DATA_SOURCE_TYPES.LOCAL_STORAGE]: { min: 10, max: 100, category: SOURCE_SPEED.VERY_FAST },
  [DATA_SOURCE_TYPES.SESSION_STORAGE]: { min: 5, max: 50, category: SOURCE_SPEED.INSTANT },
  [DATA_SOURCE_TYPES.LOCAL_FILE]: { min: 50, max: 300, category: SOURCE_SPEED.FAST },
  [DATA_SOURCE_TYPES.API]: { min: 200, max: 5000, category: SOURCE_SPEED.MEDIUM },
  [DATA_SOURCE_TYPES.REMOTE]: { min: 500, max: 10000, category: SOURCE_SPEED.SLOW }
};

class DataSourceDetector {
  constructor() {
    this.loadingStartTimes = new Map();
    this.sourceHistory = new Map();
    this.performanceMetrics = new Map();
  }

  /**
   * Detect the source type of a data loading operation
   * @param {string} identifier - Unique identifier for the data request
   * @param {Object} options - Detection options
   * @returns {Object} Detection result with source type and metadata
   */
  detectSource(identifier, options = {}) {
    const {
      url = null,
      cacheKey = null,
      dataSize = null,
      requestMethod = 'GET',
      headers = {},
      fromCache = false,
      fromMemory = false,
      fromIndexedDB = false
    } = options;

    // Start timing
    this.loadingStartTimes.set(identifier, performance.now());

    // Explicit source indicators
    if (fromMemory) {
      return this.createDetectionResult(DATA_SOURCE_TYPES.MEMORY, {
        confidence: 1.0,
        estimatedTime: this.getEstimatedTime(DATA_SOURCE_TYPES.MEMORY, dataSize),
        shouldShowLoading: false,
        reason: 'Explicitly marked as memory source'
      });
    }

    if (fromCache) {
      return this.createDetectionResult(DATA_SOURCE_TYPES.CACHE, {
        confidence: 1.0,
        estimatedTime: this.getEstimatedTime(DATA_SOURCE_TYPES.CACHE, dataSize),
        shouldShowLoading: false,
        reason: 'Explicitly marked as cache source'
      });
    }

    if (fromIndexedDB) {
      return this.createDetectionResult(DATA_SOURCE_TYPES.INDEXED_DB, {
        confidence: 1.0,
        estimatedTime: this.getEstimatedTime(DATA_SOURCE_TYPES.INDEXED_DB, dataSize),
        shouldShowLoading: this.getEstimatedTime(DATA_SOURCE_TYPES.INDEXED_DB, dataSize) > 200,
        reason: 'Explicitly marked as IndexedDB source'
      });
    }

    // URL-based detection
    if (url) {
      const urlAnalysis = this.analyzeUrl(url);
      if (urlAnalysis.isLocal) {
        return this.createDetectionResult(urlAnalysis.sourceType, {
          confidence: 0.9,
          estimatedTime: this.getEstimatedTime(urlAnalysis.sourceType, dataSize),
          shouldShowLoading: urlAnalysis.sourceType === DATA_SOURCE_TYPES.LOCAL_FILE,
          reason: `URL indicates local source: ${url}`
        });
      }
    }

    // Cache key analysis
    if (cacheKey) {
      const cacheAnalysis = this.analyzeCacheKey(cacheKey);
      if (cacheAnalysis.isLikelyLocal) {
        return this.createDetectionResult(cacheAnalysis.sourceType, {
          confidence: 0.8,
          estimatedTime: this.getEstimatedTime(cacheAnalysis.sourceType, dataSize),
          shouldShowLoading: false,
          reason: `Cache key suggests local storage: ${cacheKey}`
        });
      }
    }

    // Historical performance analysis
    const historicalData = this.getHistoricalPerformance(identifier);
    if (historicalData) {
      const predictedSource = this.predictSourceFromHistory(historicalData);
      return this.createDetectionResult(predictedSource.sourceType, {
        confidence: predictedSource.confidence,
        estimatedTime: predictedSource.estimatedTime,
        shouldShowLoading: predictedSource.estimatedTime > 300,
        reason: `Based on historical performance: avg ${predictedSource.avgTime}ms`
      });
    }

    // Default to API/remote if we have a URL
    if (url) {
      return this.createDetectionResult(DATA_SOURCE_TYPES.API, {
        confidence: 0.7,
        estimatedTime: this.getEstimatedTime(DATA_SOURCE_TYPES.API, dataSize),
        shouldShowLoading: true,
        reason: 'URL provided, assuming API call'
      });
    }

    // Unknown source
    return this.createDetectionResult(DATA_SOURCE_TYPES.UNKNOWN, {
      confidence: 0.5,
      estimatedTime: 1000,
      shouldShowLoading: true,
      reason: 'Unable to determine source type'
    });
  }

  /**
   * Record the completion of a data loading operation
   * @param {string} identifier - Unique identifier for the data request
   * @param {Object} result - Loading result
   */
  recordCompletion(identifier, result = {}) {
    const startTime = this.loadingStartTimes.get(identifier);
    if (!startTime) return;

    const actualTime = performance.now() - startTime;
    const { success = true, dataSize = null, actualSource = null } = result;

    // Store performance metrics
    const metrics = {
      actualTime,
      success,
      dataSize,
      actualSource,
      timestamp: Date.now()
    };

    if (!this.performanceMetrics.has(identifier)) {
      this.performanceMetrics.set(identifier, []);
    }
    
    const history = this.performanceMetrics.get(identifier);
    history.push(metrics);
    
    // Keep only last 10 records per identifier
    if (history.length > 10) {
      history.shift();
    }

    // Clean up
    this.loadingStartTimes.delete(identifier);

    return metrics;
  }

  /**
   * Analyze URL to determine if it's local or remote
   * @param {string} url - URL to analyze
   * @returns {Object} Analysis result
   */
  analyzeUrl(url) {
    const urlLower = url.toLowerCase();
    
    // Local file protocols
    if (urlLower.startsWith('file://') || urlLower.startsWith('blob:')) {
      return {
        isLocal: true,
        sourceType: DATA_SOURCE_TYPES.LOCAL_FILE
      };
    }

    // Data URLs
    if (urlLower.startsWith('data:')) {
      return {
        isLocal: true,
        sourceType: DATA_SOURCE_TYPES.MEMORY
      };
    }

    // Local storage APIs
    if (urlLower.includes('localstorage') || urlLower.includes('sessionstorage')) {
      return {
        isLocal: true,
        sourceType: urlLower.includes('session') ? 
          DATA_SOURCE_TYPES.SESSION_STORAGE : 
          DATA_SOURCE_TYPES.LOCAL_STORAGE
      };
    }

    // IndexedDB APIs
    if (urlLower.includes('indexeddb') || urlLower.includes('idb')) {
      return {
        isLocal: true,
        sourceType: DATA_SOURCE_TYPES.INDEXED_DB
      };
    }

    // Cache APIs
    if (urlLower.includes('cache') || urlLower.includes('/cached/')) {
      return {
        isLocal: true,
        sourceType: DATA_SOURCE_TYPES.CACHE
      };
    }

    // Local development servers
    if (urlLower.includes('localhost') || 
        urlLower.includes('127.0.0.1') || 
        urlLower.includes('0.0.0.0')) {
      return {
        isLocal: false, // Still network call, but fast
        sourceType: DATA_SOURCE_TYPES.API
      };
    }

    return {
      isLocal: false,
      sourceType: DATA_SOURCE_TYPES.REMOTE
    };
  }

  /**
   * Analyze cache key to determine storage type
   * @param {string} cacheKey - Cache key to analyze
   * @returns {Object} Analysis result
   */
  analyzeCacheKey(cacheKey) {
    const keyLower = cacheKey.toLowerCase();
    
    if (keyLower.includes('memory') || keyLower.includes('ram')) {
      return {
        isLikelyLocal: true,
        sourceType: DATA_SOURCE_TYPES.MEMORY
      };
    }

    if (keyLower.includes('indexeddb') || keyLower.includes('idb')) {
      return {
        isLikelyLocal: true,
        sourceType: DATA_SOURCE_TYPES.INDEXED_DB
      };
    }

    if (keyLower.includes('localstorage') || keyLower.includes('ls')) {
      return {
        isLikelyLocal: true,
        sourceType: DATA_SOURCE_TYPES.LOCAL_STORAGE
      };
    }

    if (keyLower.includes('sessionstorage') || keyLower.includes('ss')) {
      return {
        isLikelyLocal: true,
        sourceType: DATA_SOURCE_TYPES.SESSION_STORAGE
      };
    }

    return {
      isLikelyLocal: true,
      sourceType: DATA_SOURCE_TYPES.CACHE
    };
  }

  /**
   * Get historical performance data for an identifier
   * @param {string} identifier - Data identifier
   * @returns {Array} Historical metrics
   */
  getHistoricalPerformance(identifier) {
    return this.performanceMetrics.get(identifier) || null;
  }

  /**
   * Predict source type based on historical performance
   * @param {Array} history - Historical performance data
   * @returns {Object} Prediction result
   */
  predictSourceFromHistory(history) {
    if (!history || history.length === 0) {
      return {
        sourceType: DATA_SOURCE_TYPES.UNKNOWN,
        confidence: 0.5,
        estimatedTime: 1000,
        avgTime: 0
      };
    }

    const avgTime = history.reduce((sum, record) => sum + record.actualTime, 0) / history.length;
    const successRate = history.filter(record => record.success).length / history.length;
    
    // Determine source type based on average time
    let sourceType = DATA_SOURCE_TYPES.UNKNOWN;
    let confidence = 0.5;

    if (avgTime < 50) {
      sourceType = DATA_SOURCE_TYPES.MEMORY;
      confidence = 0.9;
    } else if (avgTime < 200) {
      sourceType = DATA_SOURCE_TYPES.CACHE;
      confidence = 0.8;
    } else if (avgTime < 500) {
      sourceType = DATA_SOURCE_TYPES.INDEXED_DB;
      confidence = 0.7;
    } else if (avgTime < 1000) {
      sourceType = DATA_SOURCE_TYPES.API;
      confidence = 0.7;
    } else {
      sourceType = DATA_SOURCE_TYPES.REMOTE;
      confidence = 0.8;
    }

    // Adjust confidence based on success rate
    confidence *= successRate;

    return {
      sourceType,
      confidence,
      estimatedTime: Math.round(avgTime),
      avgTime: Math.round(avgTime)
    };
  }

  /**
   * Get estimated loading time for a source type
   * @param {string} sourceType - Source type
   * @param {number} dataSize - Data size in bytes (optional)
   * @returns {number} Estimated time in milliseconds
   */
  getEstimatedTime(sourceType, dataSize = null) {
    const timing = SOURCE_TIMING[sourceType];
    if (!timing) return 1000;

    let baseTime = (timing.min + timing.max) / 2;

    // Adjust for data size if provided
    if (dataSize) {
      const sizeFactor = Math.log10(Math.max(dataSize / 1024, 1)); // KB-based scaling
      baseTime *= (1 + sizeFactor * 0.1);
    }

    return Math.round(baseTime);
  }

  /**
   * Create a standardized detection result
   * @param {string} sourceType - Detected source type
   * @param {Object} metadata - Additional metadata
   * @returns {Object} Detection result
   */
  createDetectionResult(sourceType, metadata = {}) {
    const timing = SOURCE_TIMING[sourceType];
    
    return {
      sourceType,
      speedCategory: timing?.category || SOURCE_SPEED.MEDIUM,
      isLocal: this.isLocalSource(sourceType),
      isFast: this.isFastSource(sourceType),
      ...metadata
    };
  }

  /**
   * Check if a source type is considered local
   * @param {string} sourceType - Source type to check
   * @returns {boolean} True if local source
   */
  isLocalSource(sourceType) {
    return [
      DATA_SOURCE_TYPES.MEMORY,
      DATA_SOURCE_TYPES.CACHE,
      DATA_SOURCE_TYPES.INDEXED_DB,
      DATA_SOURCE_TYPES.LOCAL_STORAGE,
      DATA_SOURCE_TYPES.SESSION_STORAGE,
      DATA_SOURCE_TYPES.LOCAL_FILE
    ].includes(sourceType);
  }

  /**
   * Check if a source type is considered fast
   * @param {string} sourceType - Source type to check
   * @returns {boolean} True if fast source
   */
  isFastSource(sourceType) {
    const timing = SOURCE_TIMING[sourceType];
    return timing && [
      SOURCE_SPEED.INSTANT,
      SOURCE_SPEED.VERY_FAST,
      SOURCE_SPEED.FAST
    ].includes(timing.category);
  }

  /**
   * Clear all stored metrics and history
   */
  clearHistory() {
    this.loadingStartTimes.clear();
    this.sourceHistory.clear();
    this.performanceMetrics.clear();
  }

  /**
   * Get performance statistics
   * @returns {Object} Performance statistics
   */
  getStats() {
    const totalRequests = Array.from(this.performanceMetrics.values())
      .reduce((sum, history) => sum + history.length, 0);
    
    const allMetrics = Array.from(this.performanceMetrics.values())
      .flat();
    
    const avgTime = allMetrics.length > 0 
      ? allMetrics.reduce((sum, metric) => sum + metric.actualTime, 0) / allMetrics.length
      : 0;
    
    const successRate = allMetrics.length > 0
      ? allMetrics.filter(metric => metric.success).length / allMetrics.length
      : 0;

    return {
      totalRequests,
      avgTime: Math.round(avgTime),
      successRate: Math.round(successRate * 100),
      activeRequests: this.loadingStartTimes.size,
      trackedIdentifiers: this.performanceMetrics.size
    };
  }
}

// Create singleton instance
export const dataSourceDetector = new DataSourceDetector();

// Convenience functions
export const detectDataSource = (identifier, options) => 
  dataSourceDetector.detectSource(identifier, options);

export const recordLoadingCompletion = (identifier, result) => 
  dataSourceDetector.recordCompletion(identifier, result);

export const isLocalDataSource = (sourceType) => 
  dataSourceDetector.isLocalSource(sourceType);

export const isFastDataSource = (sourceType) => 
  dataSourceDetector.isFastSource(sourceType);

export default DataSourceDetector;