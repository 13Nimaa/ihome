import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import axios from 'axios';

/**
 * Optimized Geometry Data Loader for React Map Applications
 * 
 * This component implements best practices for loading and managing geometry data:
 * 1. API-first approach with intelligent fallbacks
 * 2. Spatial indexing and viewport-based loading
 * 3. Progressive loading with chunking
 * 4. Caching and performance optimization
 * 5. Error handling and retry mechanisms
 */

// Configuration constants
const CONFIG = {
  API_BASE_URL: process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api',
  CHUNK_SIZE: 500, // Features per chunk
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000, // 1 second
  VIEWPORT_BUFFER: 0.1, // 10% buffer around viewport
  MIN_ZOOM_FOR_LOADING: 14, // Don't load data at low zoom levels
  MAX_FEATURES_PER_REQUEST: 2000,
};

// Cache implementation
class GeometryCache {
  constructor() {
    this.cache = new Map();
    this.timestamps = new Map();
  }

  set(key, data, ttl = CONFIG.CACHE_DURATION) {
    this.cache.set(key, data);
    this.timestamps.set(key, Date.now() + ttl);
    this.cleanup();
  }

  get(key) {
    if (!this.cache.has(key)) return null;
    
    const expiry = this.timestamps.get(key);
    if (Date.now() > expiry) {
      this.cache.delete(key);
      this.timestamps.delete(key);
      return null;
    }
    
    return this.cache.get(key);
  }

  cleanup() {
    const now = Date.now();
    for (const [key, expiry] of this.timestamps.entries()) {
      if (now > expiry) {
        this.cache.delete(key);
        this.timestamps.delete(key);
      }
    }
  }

  clear() {
    this.cache.clear();
    this.timestamps.clear();
  }

  getStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}

// Global cache instance
const geometryCache = new GeometryCache();

// Data source detector
class DataSourceDetector {
  static async detectBestSource() {
    const sources = [
      {
        type: 'api',
        url: `${CONFIG.API_BASE_URL}/parcels/?limit=1`,
        priority: 1
      },
      {
        type: 'static',
        url: '/boj_21kh_FeaturesToJSON.geojson',
        priority: 2
      }
    ];

    for (const source of sources) {
      try {
        const response = await fetch(source.url, { 
          method: 'HEAD',
          timeout: 5000 
        });
        if (response.ok) {
          return source;
        }
      } catch (error) {
        console.warn(`Data source ${source.type} unavailable:`, error);
      }
    }

    return { type: 'none', priority: 999 };
  }
}

// Spatial utilities
class SpatialUtils {
  static createBboxKey(bounds, zoom) {
    const precision = zoom > 17 ? 4 : 3;
    return [
      bounds.north.toFixed(precision),
      bounds.south.toFixed(precision),
      bounds.east.toFixed(precision),
      bounds.west.toFixed(precision),
      zoom
    ].join('_');
  }

  static expandBounds(bounds, buffer = CONFIG.VIEWPORT_BUFFER) {
    const latBuffer = (bounds.north - bounds.south) * buffer;
    const lngBuffer = (bounds.east - bounds.west) * buffer;
    
    return {
      north: bounds.north + latBuffer,
      south: bounds.south - latBuffer,
      east: bounds.east + lngBuffer,
      west: bounds.west - lngBuffer
    };
  }

  static boundsToString(bounds) {
    return `${bounds.west},${bounds.south},${bounds.east},${bounds.north}`;
  }

  static isValidGeometry(geometry) {
    if (!geometry || typeof geometry !== 'object') return false;
    if (!geometry.type || !geometry.coordinates) return false;
    
    const validTypes = ['Point', 'LineString', 'Polygon', 'MultiPoint', 'MultiLineString', 'MultiPolygon'];
    return validTypes.includes(geometry.type);
  }
}

// API client with retry logic
class GeometryAPIClient {
  constructor() {
    this.client = axios.create({
      baseURL: CONFIG.API_BASE_URL,
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      response => response,
      error => {
        if (axios.isCancel(error)) {
          return Promise.reject(new Error('Request cancelled'));
        }
        
        if (error.code === 'ECONNABORTED') {
          return Promise.reject(new Error('Request timeout'));
        }
        
        return Promise.reject(error);
      }
    );
  }

  async loadParcelsInBounds(bounds, zoom, options = {}) {
    const {
      maxFeatures = CONFIG.MAX_FEATURES_PER_REQUEST,
      retries = CONFIG.MAX_RETRIES,
      signal
    } = options;

    // Check cache first
    const cacheKey = `parcels_${SpatialUtils.createBboxKey(bounds, zoom)}`;
    const cached = geometryCache.get(cacheKey);
    if (cached) {
      console.log('📦 Using cached parcel data');
      return { data: cached, source: 'cache' };
    }

    // Expand bounds slightly for better UX
    const expandedBounds = SpatialUtils.expandBounds(bounds);
    const bbox = SpatialUtils.boundsToString(expandedBounds);

    let lastError;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        console.log(`🌐 Loading parcels from API (attempt ${attempt + 1})`);
        
        const response = await this.client.get('/parcels/within_bbox/', {
          params: {
            bbox,
            limit: maxFeatures,
            format: 'json'
          },
          signal
        });

        const parcels = Array.isArray(response.data) ? response.data : response.data.results || [];
        
        // Validate and filter parcels
        const validParcels = parcels.filter(parcel => {
          if (!parcel.geometry) return false;
          if (!SpatialUtils.isValidGeometry(parcel.geometry)) return false;
          return true;
        });

        // Cache the result
        geometryCache.set(cacheKey, validParcels);

        console.log(`✅ Loaded ${validParcels.length} valid parcels from API`);
        return { data: validParcels, source: 'api' };

      } catch (error) {
        lastError = error;
        console.warn(`❌ API attempt ${attempt + 1} failed:`, error.message);
        
        if (attempt < retries) {
          await new Promise(resolve => setTimeout(resolve, CONFIG.RETRY_DELAY * (attempt + 1)));
        }
      }
    }

    throw lastError;
  }

  async loadAllParcels(options = {}) {
    const { signal } = options;

    try {
      console.log('🌐 Loading all parcels from API');
      
      const response = await this.client.get('/parcels/', {
        params: {
          no_pagination: 'true',
          format: 'json'
        },
        signal
      });

      const parcels = Array.isArray(response.data) ? response.data : response.data.results || [];
      
      // Validate parcels
      const validParcels = parcels.filter(parcel => {
        if (!parcel.geometry) return false;
        if (!SpatialUtils.isValidGeometry(parcel.geometry)) return false;
        return true;
      });

      console.log(`✅ Loaded ${validParcels.length} valid parcels from API`);
      return { data: validParcels, source: 'api' };

    } catch (error) {
      console.error('❌ Failed to load all parcels:', error);
      throw error;
    }
  }
}

// Static file loader
class StaticGeometryLoader {
  static async loadStaticGeoJSON(url = '/boj_21kh_FeaturesToJSON.geojson') {
    const possiblePaths = [
      url,
      '/boj_21kh_FeaturesToJSON.geojson',
      './boj_21kh_FeaturesToJSON.geojson',
      '../style/boj_21kh_FeaturesToJSON.geojson'
    ];

    for (const path of possiblePaths) {
      try {
        console.log(`📁 Attempting to load static GeoJSON from: ${path}`);
        
        const response = await fetch(path);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const geojsonData = await response.json();
        
        if (!geojsonData.features || !Array.isArray(geojsonData.features)) {
          throw new Error('Invalid GeoJSON structure');
        }

        // Convert GeoJSON features to parcel format
        const parcels = geojsonData.features
          .map((feature, index) => ({
            id: feature.properties.OBJECTID || index,
            object_id: feature.properties.OBJECTID || index,
            geometry: feature.geometry,
            area: feature.properties.Shape_Area,
            floor_count: feature.properties.tdad_tbqe,
            perimeter: feature.properties.Shape_Length,
            properties: feature.properties,
            // Calculate centroid for spatial operations
            latitude: null,
            longitude: null
          }))
          .filter(parcel => SpatialUtils.isValidGeometry(parcel.geometry));

        // Calculate centroids
        parcels.forEach(parcel => {
          try {
            const centroid = this.calculateCentroid(parcel.geometry);
            if (centroid) {
              parcel.longitude = centroid[0];
              parcel.latitude = centroid[1];
            }
          } catch (e) {
            console.warn('Failed to calculate centroid:', e);
          }
        });

        console.log(`📁 Loaded ${parcels.length} parcels from static file: ${path}`);
        return { data: parcels, source: 'static' };

      } catch (error) {
        console.warn(`Failed to load from ${path}:`, error.message);
      }
    }

    throw new Error('Failed to load static GeoJSON from all possible paths');
  }

  static calculateCentroid(geometry) {
    if (geometry.type === 'Point') {
      return geometry.coordinates;
    }
    
    if (geometry.type === 'Polygon') {
      const coords = geometry.coordinates[0];
      return this.polygonCentroid(coords);
    }
    
    if (geometry.type === 'MultiPolygon') {
      // Use the largest polygon
      let largestPolygon = null;
      let largestArea = 0;
      
      for (const polygon of geometry.coordinates) {
        const area = this.polygonArea(polygon[0]);
        if (area > largestArea) {
          largestArea = area;
          largestPolygon = polygon[0];
        }
      }
      
      return largestPolygon ? this.polygonCentroid(largestPolygon) : null;
    }
    
    return null;
  }

  static polygonCentroid(coords) {
    if (coords.length < 3) return null;
    
    let x = 0, y = 0;
    for (const coord of coords) {
      x += coord[0];
      y += coord[1];
    }
    
    return [x / coords.length, y / coords.length];
  }

  static polygonArea(coords) {
    if (coords.length < 3) return 0;
    
    let area = 0;
    for (let i = 0; i < coords.length - 1; i++) {
      area += coords[i][0] * coords[i + 1][1] - coords[i + 1][0] * coords[i][1];
    }
    
    return Math.abs(area) / 2;
  }
}

// Main hook for geometry data loading
export const useGeometryLoader = (options = {}) => {
  const {
    autoLoad = true,
    loadingStrategy = 'viewport', // 'viewport' | 'all'
    onDataLoaded,
    onError,
    onProgress
  } = options;

  // State
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dataSource, setDataSource] = useState('none');
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState({ loaded: 0, cached: 0, errors: 0 });

  // Refs
  const apiClient = useRef(new GeometryAPIClient());
  const abortController = useRef(null);

  // Memoized progress handler
  const handleProgress = useCallback((progressValue, message) => {
    setProgress(progressValue);
    onProgress?.(progressValue, message);
  }, [onProgress]);

  // Load data function
  const loadData = useCallback(async (bounds = null, zoom = 16, forceRefresh = false) => {
    // Cancel previous request
    if (abortController.current) {
      abortController.current.abort();
    }
    abortController.current = new AbortController();

    try {
      setLoading(true);
      setError(null);
      handleProgress(10, 'Initializing data load...');

      // Don't load at low zoom levels
      if (zoom < CONFIG.MIN_ZOOM_FOR_LOADING) {
        setData([]);
        setDataSource('zoom-limited');
        setLoading(false);
        return;
      }

      let result;

      if (loadingStrategy === 'viewport' && bounds) {
        // Load data for specific viewport
        handleProgress(30, 'Loading viewport data...');
        
        try {
          result = await apiClient.current.loadParcelsInBounds(
            bounds, 
            zoom, 
            { signal: abortController.current.signal }
          );
        } catch (apiError) {
          console.warn('API failed, trying static fallback:', apiError.message);
          handleProgress(50, 'Loading fallback data...');
          result = await StaticGeometryLoader.loadStaticGeoJSON();
        }
      } else {
        // Load all data
        handleProgress(30, 'Loading all data...');
        
        try {
          result = await apiClient.current.loadAllParcels({
            signal: abortController.current.signal
          });
        } catch (apiError) {
          console.warn('API failed, trying static fallback:', apiError.message);
          handleProgress(50, 'Loading fallback data...');
          result = await StaticGeometryLoader.loadStaticGeoJSON();
        }
      }

      handleProgress(80, 'Processing data...');

      // Process data in chunks for better performance
      const processedData = await processDataInChunks(result.data, (progress) => {
        handleProgress(80 + (progress * 0.15), 'Processing geometry data...');
      });

      setData(processedData);
      setDataSource(result.source);
      setStats(prev => ({ 
        ...prev, 
        loaded: prev.loaded + processedData.length,
        cached: result.source === 'cache' ? prev.cached + 1 : prev.cached
      }));

      handleProgress(100, 'Data loaded successfully');
      onDataLoaded?.(processedData, result.source);

    } catch (err) {
      if (err.message === 'Request cancelled') {
        return; // Don't show error for cancelled requests
      }

      console.error('Failed to load geometry data:', err);
      setError(err.message);
      setStats(prev => ({ ...prev, errors: prev.errors + 1 }));
      onError?.(err);
    } finally {
      setLoading(false);
      setProgress(0);
    }
  }, [loadingStrategy, handleProgress, onDataLoaded, onError]);

  // Process data in chunks to avoid blocking UI
  const processDataInChunks = useCallback(async (rawData, onProgress) => {
    const chunks = [];
    for (let i = 0; i < rawData.length; i += CONFIG.CHUNK_SIZE) {
      chunks.push(rawData.slice(i, i + CONFIG.CHUNK_SIZE));
    }

    const processedData = [];
    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      
      // Process chunk
      const processedChunk = chunk.filter(item => {
        // Additional validation and processing
        return item && item.geometry && SpatialUtils.isValidGeometry(item.geometry);
      });

      processedData.push(...processedChunk);
      
      // Update progress
      const progress = ((i + 1) / chunks.length) * 100;
      onProgress?.(progress);

      // Yield control to prevent blocking
      if (i < chunks.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    }

    return processedData;
  }, []);

  // Auto-load on mount
  useEffect(() => {
    if (autoLoad && loadingStrategy === 'all') {
      loadData();
    }
  }, [autoLoad, loadingStrategy, loadData]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortController.current) {
        abortController.current.abort();
      }
    };
  }, []);

  // Public API
  return {
    data,
    loading,
    error,
    dataSource,
    progress,
    stats,
    loadData,
    clearCache: () => geometryCache.clear(),
    getCacheStats: () => geometryCache.getStats()
  };
};

// Component for testing the geometry loader
export const GeometryLoaderDemo = () => {
  const {
    data,
    loading,
    error,
    dataSource,
    progress,
    stats,
    loadData,
    clearCache,
    getCacheStats
  } = useGeometryLoader({
    autoLoad: true,
    loadingStrategy: 'all',
    onDataLoaded: (data, source) => {
      console.log(`✅ Data loaded from ${source}:`, data.length, 'features');
    },
    onError: (error) => {
      console.error('❌ Loading error:', error);
    },
    onProgress: (progress, message) => {
      console.log(`📊 Progress: ${progress}% - ${message}`);
    }
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Geometry Data Loader Demo</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => loadData()} disabled={loading}>
          {loading ? 'Loading...' : 'Reload Data'}
        </button>
        <button onClick={clearCache} style={{ marginLeft: '10px' }}>
          Clear Cache
        </button>
      </div>

      {loading && (
        <div style={{ marginBottom: '20px' }}>
          <div>Loading: {progress.toFixed(1)}%</div>
          <div style={{ 
            width: '100%', 
            height: '10px', 
            backgroundColor: '#f0f0f0',
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: '#4CAF50',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      )}

      {error && (
        <div style={{ color: 'red', marginBottom: '20px' }}>
          Error: {error}
        </div>
      )}

      <div style={{ marginBottom: '20px' }}>
        <h3>Status</h3>
        <p>Data Source: <strong>{dataSource}</strong></p>
        <p>Features Loaded: <strong>{data.length}</strong></p>
        <p>Cache Stats: <strong>{JSON.stringify(getCacheStats())}</strong></p>
        <p>Performance Stats: <strong>{JSON.stringify(stats)}</strong></p>
      </div>

      {data.length > 0 && (
        <div>
          <h3>Sample Data</h3>
          <pre style={{ 
            backgroundColor: '#f5f5f5', 
            padding: '10px', 
            borderRadius: '5px',
            fontSize: '12px',
            overflow: 'auto',
            maxHeight: '300px'
          }}>
            {JSON.stringify(data.slice(0, 3), null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default useGeometryLoader;