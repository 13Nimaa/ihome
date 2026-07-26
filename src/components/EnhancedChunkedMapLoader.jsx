import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import '../style/EnhancedChunkedMapLoader.css';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Enhanced Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';
const DEFAULT_CENTER = [37.4722, 57.329];
const DEFAULT_ZOOM = 16;
const MIN_ZOOM_FOR_CHUNKS = 15;
const CHUNK_SIZE = 0.005; // Degrees
const MAX_FEATURES_PER_CHUNK = 200;
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes
const MAX_CONCURRENT_CHUNKS = 6; // Increased for better performance
const CLEANUP_DISTANCE = 3; // Increased cleanup distance
const PRELOAD_BUFFER = 1.5; // Preload chunks 1.5x viewport size
const DEBOUNCE_DELAY = 200; // Reduced debounce for more responsive loading

// Enhanced Chunk Manager with better UX
class EnhancedChunkManager {
  constructor() {
    this.chunks = new Map();
    this.loadingChunks = new Set();
    this.loadedChunks = new Set();
    this.cache = new Map();
    this.abortControllers = new Map();
    this.loadingOverlays = new Map();
    this.priorityQueue = [];
    this.loadingStartTime = new Map();
    this.retryCount = new Map();
    this.maxRetries = 3;
  }

  generateChunks(viewportBounds, zoom) {
    const chunks = [];
    
    // Dynamic chunk size based on zoom level for better performance
    const baseChunkSize = CHUNK_SIZE;
    const chunkSize = baseChunkSize / Math.pow(1.5, Math.max(0, zoom - 15));
    
    // Intelligent preloading buffer
    const buffer = chunkSize * PRELOAD_BUFFER;
    const expandedBounds = {
      west: viewportBounds.west - buffer,
      east: viewportBounds.east + buffer,
      south: viewportBounds.south - buffer,
      north: viewportBounds.north + buffer
    };

    // Generate optimized grid
    for (let lng = expandedBounds.west; lng < expandedBounds.east; lng += chunkSize) {
      for (let lat = expandedBounds.south; lat < expandedBounds.north; lat += chunkSize) {
        const chunkBounds = {
          west: lng,
          south: lat,
          east: Math.min(lng + chunkSize, expandedBounds.east),
          north: Math.min(lat + chunkSize, expandedBounds.north)
        };

        const chunkId = this.generateChunkId(chunkBounds);
        const center = {
          lng: (chunkBounds.west + chunkBounds.east) / 2,
          lat: (chunkBounds.south + chunkBounds.north) / 2
        };

        const viewportCenter = {
          lng: (viewportBounds.west + viewportBounds.east) / 2,
          lat: (viewportBounds.south + viewportBounds.north) / 2
        };
        
        const distance = this.calculateDistance(center, viewportCenter);
        const isInViewport = this.boundsIntersect(chunkBounds, viewportBounds);
        const isNearViewport = this.boundsIntersect(chunkBounds, {
          west: viewportBounds.west - chunkSize * 0.5,
          east: viewportBounds.east + chunkSize * 0.5,
          south: viewportBounds.south - chunkSize * 0.5,
          north: viewportBounds.north + chunkSize * 0.5
        });
        
        // Enhanced priority system
        let priority = distance;
        if (isInViewport) priority = 0;
        else if (isNearViewport) priority = distance * 0.5;
        
        chunks.push({
          id: chunkId,
          bounds: chunkBounds,
          center,
          distance,
          priority,
          isInViewport,
          isNearViewport,
          size: chunkSize
        });
      }
    }

    return chunks.sort((a, b) => a.priority - b.priority);
  }

  generateChunkId(bounds) {
    const precision = 4;
    return `${bounds.west.toFixed(precision)}_${bounds.south.toFixed(precision)}_${bounds.east.toFixed(precision)}_${bounds.north.toFixed(precision)}`;
  }

  calculateDistance(point1, point2) {
    const dx = point1.lng - point2.lng;
    const dy = point1.lat - point2.lat;
    return Math.sqrt(dx * dx + dy * dy);
  }

  boundsIntersect(bounds1, bounds2) {
    return !(bounds1.east < bounds2.west || 
             bounds1.west > bounds2.east || 
             bounds1.north < bounds2.south || 
             bounds1.south > bounds2.north);
  }

  isChunkLoaded(chunkId) {
    return this.loadedChunks.has(chunkId);
  }

  isChunkLoading(chunkId) {
    return this.loadingChunks.has(chunkId);
  }

  getCachedChunk(chunkId) {
    const cached = this.cache.get(chunkId);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
    if (cached) {
      this.cache.delete(chunkId);
    }
    return null;
  }

  setCachedChunk(chunkId, data) {
    this.cache.set(chunkId, {
      data,
      timestamp: Date.now()
    });
  }

  startChunkLoading(chunkId) {
    this.loadingChunks.add(chunkId);
    this.loadingStartTime.set(chunkId, Date.now());
  }

  finishChunkLoading(chunkId, success = true) {
    this.loadingChunks.delete(chunkId);
    this.loadingStartTime.delete(chunkId);
    
    if (success) {
      this.loadedChunks.add(chunkId);
      this.retryCount.delete(chunkId);
    } else {
      const retries = (this.retryCount.get(chunkId) || 0) + 1;
      this.retryCount.set(chunkId, retries);
    }
  }

  shouldRetryChunk(chunkId) {
    return (this.retryCount.get(chunkId) || 0) < this.maxRetries;
  }

  abortChunkLoading(chunkId) {
    const controller = this.abortControllers.get(chunkId);
    if (controller) {
      controller.abort();
      this.abortControllers.delete(chunkId);
    }
    this.finishChunkLoading(chunkId, false);
  }

  cleanupDistantChunks(viewportCenter, maxDistance = CLEANUP_DISTANCE) {
    const chunksToRemove = [];
    
    for (const [chunkId, chunk] of this.chunks.entries()) {
      const distance = this.calculateDistance(chunk.center, viewportCenter);
      if (distance > maxDistance) {
        chunksToRemove.push(chunkId);
      }
    }

    chunksToRemove.forEach(chunkId => {
      this.abortChunkLoading(chunkId);
      this.chunks.delete(chunkId);
      this.loadedChunks.delete(chunkId);
    });

    return chunksToRemove.length;
  }

  getLoadingDuration(chunkId) {
    const startTime = this.loadingStartTime.get(chunkId);
    return startTime ? Date.now() - startTime : 0;
  }

  getStats() {
    const avgLoadingTime = Array.from(this.loadingStartTime.values()).length > 0
      ? Array.from(this.loadingStartTime.values())
          .reduce((sum, time) => sum + (Date.now() - time), 0) / this.loadingStartTime.size
      : 0;

    return {
      totalChunks: this.chunks.size,
      loadedChunks: this.loadedChunks.size,
      loadingChunks: this.loadingChunks.size,
      cachedChunks: this.cache.size,
      pendingChunks: this.chunks.size - this.loadedChunks.size - this.loadingChunks.size,
      avgLoadingTime: Math.round(avgLoadingTime),
      retryingChunks: this.retryCount.size
    };
  }

  clear() {
    this.abortControllers.forEach(controller => controller.abort());
    this.abortControllers.clear();
    this.chunks.clear();
    this.loadingChunks.clear();
    this.loadedChunks.clear();
    this.loadingOverlays.clear();
    this.loadingStartTime.clear();
    this.retryCount.clear();
  }
}

// Enhanced Loading Overlay with better visual feedback
const EnhancedChunkLoadingOverlay = ({ bounds, map, chunkId, loadingDuration, onRemove }) => {
  const overlayRef = useRef(null);
  const [animationPhase, setAnimationPhase] = useState('initial');

  useEffect(() => {
    if (!map || !bounds) return;

    // Create sophisticated loading overlay
    const overlay = L.rectangle(
      [[bounds.south, bounds.west], [bounds.north, bounds.east]],
      {
        color: '#3498db',
        weight: 2,
        opacity: 0.6,
        fillColor: '#3498db',
        fillOpacity: 0.08,
        dashArray: '8, 4',
        className: 'enhanced-chunk-loading-overlay'
      }
    );

    // Create animated loading indicator
    const center = [(bounds.south + bounds.north) / 2, (bounds.west + bounds.east) / 2];
    
    // Determine loading phase based on duration
    let phase = 'initial';
    if (loadingDuration > 2000) phase = 'slow';
    else if (loadingDuration > 5000) phase = 'very-slow';
    
    const loadingIcon = L.divIcon({
      className: `enhanced-chunk-loading-icon ${phase}`,
      html: `
        <div class="loading-container">
          <div class="loading-spinner ${phase}"></div>
          <div class="loading-pulse"></div>
          <div class="loading-text">${loadingDuration > 3000 ? 'Loading...' : ''}</div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });

    const loadingMarker = L.marker(center, { icon: loadingIcon });

    // Add subtle grid pattern for better visual feedback
    const gridOverlay = L.rectangle(
      [[bounds.south, bounds.west], [bounds.north, bounds.east]],
      {
        color: '#3498db',
        weight: 1,
        opacity: 0.3,
        fillColor: 'transparent',
        dashArray: '2, 2',
        className: 'chunk-grid-overlay'
      }
    );

    // Add to map with staggered animation
    setTimeout(() => {
      overlay.addTo(map);
      gridOverlay.addTo(map);
      loadingMarker.addTo(map);
    }, Math.random() * 200); // Stagger animations

    overlayRef.current = { overlay, marker: loadingMarker, grid: gridOverlay };

    // Update animation phase
    setAnimationPhase(phase);

    return () => {
      if (overlayRef.current) {
        map.removeLayer(overlayRef.current.overlay);
        map.removeLayer(overlayRef.current.marker);
        map.removeLayer(overlayRef.current.grid);
        if (onRemove) onRemove();
      }
    };
  }, [map, bounds, chunkId, loadingDuration, onRemove]);

  return null;
};

// Enhanced Progress Indicator with better UX
const EnhancedProgressIndicator = ({ stats, loadingChunks, error, isGlobalLoading }) => {
  const progress = stats.totalChunks > 0 
    ? Math.round((stats.loadedChunks / stats.totalChunks) * 100) 
    : 0;

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(stats.loadingChunks > 0 || isGlobalLoading);
  }, [stats.loadingChunks, isGlobalLoading]);

  if (!isVisible && !error) return null;

  return (
    <div className={`enhanced-progress-container ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="progress-header">
        <div className="progress-title">
          <i className="ri-map-2-line"></i>
          <span>Loading Map Data</span>
          {stats.avgLoadingTime > 0 && (
            <span className="avg-time">~{Math.round(stats.avgLoadingTime / 1000)}s avg</span>
          )}
        </div>
        <div className="progress-percentage">{progress}%</div>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        >
          <div className="progress-shimmer"></div>
        </div>
      </div>
      
      <div className="progress-stats">
        <div className="stat-group">
          <div className="stat-item loaded">
            <i className="ri-check-line"></i>
            <span>{stats.loadedChunks} loaded</span>
          </div>
          <div className="stat-item loading">
            <i className="ri-loader-4-line rotating"></i>
            <span>{stats.loadingChunks} loading</span>
          </div>
        </div>
        
        <div className="stat-group">
          <div className="stat-item cached">
            <i className="ri-database-2-line"></i>
            <span>{stats.cachedChunks} cached</span>
          </div>
          {stats.retryingChunks > 0 && (
            <div className="stat-item retrying">
              <i className="ri-refresh-line"></i>
              <span>{stats.retryingChunks} retrying</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="error-message">
          <i className="ri-error-warning-line"></i>
          <span>{error}</span>
        </div>
      )}

      {loadingChunks.size > 0 && (
        <div className="active-chunks">
          <div className="chunk-list">
            {Array.from(loadingChunks).slice(0, 2).map(chunkId => (
              <div key={chunkId} className="chunk-item">
                <div className="chunk-id">{chunkId.substring(0, 6)}...</div>
                <div className="chunk-spinner"></div>
              </div>
            ))}
            {loadingChunks.size > 2 && (
              <div className="chunk-more">+{loadingChunks.size - 2} more</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Global Loading Indicator
const GlobalLoadingIndicator = ({ isLoading, message }) => {
  if (!isLoading) return null;

  return (
    <div className="global-loading-indicator">
      <div className="global-loading-content">
        <div className="global-loading-spinner"></div>
        <span>{message || 'در حال راه اندازی نقشه'}</span>
      </div>
    </div>
  );
};

// Enhanced Map Bounds Tracker with better performance
const EnhancedMapBoundsTracker = ({ onBoundsChange, onZoomChange }) => {
  const map = useMap();
  const lastBoundsRef = useRef(null);
  const lastZoomRef = useRef(null);

  useMapEvents({
    moveend: () => {
      const bounds = map.getBounds();
      const zoom = map.getZoom();
      
      const newBounds = {
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest()
      };

      // Only trigger if bounds actually changed significantly
      if (!lastBoundsRef.current || 
          Math.abs(lastBoundsRef.current.north - newBounds.north) > 0.0001 ||
          Math.abs(lastBoundsRef.current.south - newBounds.south) > 0.0001 ||
          Math.abs(lastBoundsRef.current.east - newBounds.east) > 0.0001 ||
          Math.abs(lastBoundsRef.current.west - newBounds.west) > 0.0001) {
        
        lastBoundsRef.current = newBounds;
        onBoundsChange(newBounds);
      }
      
      if (lastZoomRef.current !== zoom) {
        lastZoomRef.current = zoom;
        onZoomChange(zoom);
      }
    },
    
    zoomend: () => {
      const zoom = map.getZoom();
      if (lastZoomRef.current !== zoom) {
        lastZoomRef.current = zoom;
        onZoomChange(zoom);
      }
    }
  });

  return null;
};

// Main Enhanced Chunked Map Loader
const EnhancedChunkedMapLoader = ({ 
  selectedParcelId, 
  onParcelSelect,
  showProgress = true,
  showDebugInfo = false,
  maxConcurrentChunks = MAX_CONCURRENT_CHUNKS,
  onStatsUpdate
}) => {
  // State management
  const [mapBounds, setMapBounds] = useState(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [error, setError] = useState(null);
  const [parcels, setParcels] = useState(new Map());
  const [loadingChunks, setLoadingChunks] = useState(new Set());
  const [chunkOverlays, setChunkOverlays] = useState(new Map());
  const [isGlobalLoading, setIsGlobalLoading] = useState(true);
  const [globalLoadingMessage, setGlobalLoadingMessage] = useState('در حال راه اندازی نقشه');

  // Refs
  const mapRef = useRef(null);
  const chunkManagerRef = useRef(new EnhancedChunkManager());
  const loadingQueueRef = useRef([]);
  const isLoadingRef = useRef(false);
  const workerRef = useRef(null);

  // API client with enhanced error handling
  const apiClient = useMemo(() => {
    const client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' }
    });

    // Enhanced interceptors
    client.interceptors.request.use(config => {
      console.log(`🌐 API Request: ${config.url}`);
      return config;
    });

    client.interceptors.response.use(
      response => {
        console.log(`✅ API Response: ${response.config.url} (${response.data?.length || 'unknown'} items)`);
        return response;
      },
      error => {
        console.error(`❌ API Error: ${error.config?.url}`, error.message);
        return Promise.reject(error);
      }
    );

    return client;
  }, []);

  // Initialize Web Worker for data processing
  useEffect(() => {
    // Create a simple worker for data processing if needed
    const workerCode = `
      self.onmessage = function(e) {
        const { type, data } = e.data;
        
        if (type === 'PROCESS_PARCELS') {
          try {
            const processed = data.filter(parcel => 
              parcel.geometry && parcel.latitude && parcel.longitude
            );
            self.postMessage({ type: 'PARCELS_PROCESSED', data: processed });
          } catch (error) {
            self.postMessage({ type: 'PROCESSING_ERROR', error: error.message });
          }
        }
      };
    `;

    const blob = new Blob([workerCode], { type: 'application/javascript' });
    workerRef.current = new Worker(URL.createObjectURL(blob));

    workerRef.current.onmessage = (e) => {
      const { type, data, error } = e.data;
      
      if (type === 'PARCELS_PROCESSED') {
        // Handle processed parcels
        console.log(`🔧 Worker processed ${data.length} parcels`);
      } else if (type === 'PROCESSING_ERROR') {
        console.error('Worker error:', error);
      }
    };

    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, []);

  // Enhanced chunk loading with better error handling and retry logic
  const loadChunk = useCallback(async (chunk) => {
    const chunkManager = chunkManagerRef.current;
    const chunkId = chunk.id;

    if (chunkManager.isChunkLoaded(chunkId) || chunkManager.isChunkLoading(chunkId)) {
      return;
    }

    // Check cache first
    const cachedData = chunkManager.getCachedChunk(chunkId);
    if (cachedData) {
      console.log(`📦 Using cached data for chunk ${chunkId}`);
      
      cachedData.forEach(parcel => {
        setParcels(prev => new Map(prev.set(parcel.object_id, parcel)));
      });
      
      chunkManager.finishChunkLoading(chunkId, true);
      chunkManager.chunks.set(chunkId, chunk);
      return;
    }

    // Start loading
    chunkManager.startChunkLoading(chunkId);
    setLoadingChunks(new Set(chunkManager.loadingChunks));

    const abortController = new AbortController();
    chunkManager.abortControllers.set(chunkId, abortController);

    try {
      console.log(`🔄 Loading chunk ${chunkId}...`);

      // Add loading overlay with duration tracking
      if (mapRef.current) {
        setChunkOverlays(prev => new Map(prev.set(chunkId, {
          bounds: chunk.bounds,
          startTime: Date.now()
        })));
      }

      const bbox = `${chunk.bounds.west},${chunk.bounds.south},${chunk.bounds.east},${chunk.bounds.north}`;
      const response = await apiClient.get(
        `/parcels/within_bbox/?bbox=${bbox}&limit=${MAX_FEATURES_PER_CHUNK}`,
        { signal: abortController.signal }
      );

      const data = Array.isArray(response.data) ? response.data : (response.data.results || []);
      
      // Use worker for processing if available
      if (workerRef.current && data.length > 50) {
        workerRef.current.postMessage({ type: 'PROCESS_PARCELS', data });
      }

      const validParcels = data.filter(parcel => 
        parcel.geometry && parcel.latitude && parcel.longitude
      );

      console.log(`✅ Loaded ${validParcels.length} parcels for chunk ${chunkId}`);

      // Add parcels with batch update for better performance
      setParcels(prev => {
        const newMap = new Map(prev);
        validParcels.forEach(parcel => {
          newMap.set(parcel.object_id, parcel);
        });
        return newMap;
      });

      chunkManager.setCachedChunk(chunkId, validParcels);
      chunkManager.finishChunkLoading(chunkId, true);
      chunkManager.chunks.set(chunkId, chunk);

    } catch (err) {
      if (err.name === 'AbortError') {
        console.log(`⏹️ Chunk ${chunkId} loading aborted`);
        return;
      }
      
      console.error(`❌ Error loading chunk ${chunkId}:`, err);
      
      // Retry logic
      if (chunkManager.shouldRetryChunk(chunkId)) {
        console.log(`🔄 Retrying chunk ${chunkId}...`);
        setTimeout(() => {
          loadChunk(chunk);
        }, 1000 * (chunkManager.retryCount.get(chunkId) || 1));
      } else {
        setError(`Failed to load chunk after ${chunkManager.maxRetries} attempts: ${err.message}`);
      }
      
      chunkManager.finishChunkLoading(chunkId, false);
    } finally {
      chunkManager.abortControllers.delete(chunkId);
      setLoadingChunks(new Set(chunkManager.loadingChunks));
      
      // Remove loading overlay
      setChunkOverlays(prev => {
        const newMap = new Map(prev);
        newMap.delete(chunkId);
        return newMap;
      });
    }
  }, [apiClient]);

  // Enhanced queue processing with better concurrency control
  const processLoadingQueue = useCallback(async () => {
    if (isLoadingRef.current) return;
    
    isLoadingRef.current = true;
    const chunkManager = chunkManagerRef.current;

    try {
      const availableSlots = maxConcurrentChunks - chunkManager.loadingChunks.size;
      const chunksToProcess = loadingQueueRef.current.splice(0, availableSlots);

      const loadPromises = chunksToProcess
        .filter(chunk => !chunkManager.isChunkLoaded(chunk.id) && !chunkManager.isChunkLoading(chunk.id))
        .map(chunk => loadChunk(chunk).catch(err => console.error('Chunk loading error:', err)));

      if (loadPromises.length > 0) {
        await Promise.allSettled(loadPromises);
      }
    } finally {
      isLoadingRef.current = false;
      
      // Continue processing if there are more chunks
      if (loadingQueueRef.current.length > 0) {
        setTimeout(processLoadingQueue, 100);
      }
    }
  }, [loadChunk, maxConcurrentChunks]);

  // Enhanced chunk updating with better performance
  const updateChunks = useCallback(async (bounds, currentZoom) => {
    if (!bounds || currentZoom < MIN_ZOOM_FOR_CHUNKS) {
      chunkManagerRef.current.clear();
      setParcels(new Map());
      setLoadingChunks(new Set());
      setChunkOverlays(new Map());
      return;
    }

    const chunkManager = chunkManagerRef.current;
    const newChunks = chunkManager.generateChunks(bounds, currentZoom);
    
    const viewportCenter = {
      lng: (bounds.west + bounds.east) / 2,
      lat: (bounds.south + bounds.north) / 2
    };
    
    const cleanedCount = chunkManager.cleanupDistantChunks(viewportCenter);
    if (cleanedCount > 0) {
      console.log(`🧹 Cleaned up ${cleanedCount} distant chunks`);
    }

    const chunksToLoad = newChunks.filter(chunk => 
      !chunkManager.isChunkLoaded(chunk.id) && 
      !chunkManager.isChunkLoading(chunk.id)
    );

    if (chunksToLoad.length > 0) {
      console.log(`📋 Adding ${chunksToLoad.length} chunks to loading queue`);
      loadingQueueRef.current = [...loadingQueueRef.current, ...chunksToLoad]
        .sort((a, b) => a.priority - b.priority);
      
      processLoadingQueue();
    }
  }, [processLoadingQueue]);

  // Handle bounds change with optimized debouncing
  const handleBoundsChange = useCallback((bounds) => {
    setMapBounds(bounds);
  }, []);

  const handleZoomChange = useCallback((newZoom) => {
    setZoom(newZoom);
  }, []);

  // Optimized effect for chunk updates
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (mapBounds) {
        updateChunks(mapBounds, zoom);
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timeoutId);
  }, [mapBounds, zoom, updateChunks]);

  // Handle map ready
  const handleMapReady = useCallback((map) => {
    mapRef.current = map;
    setIsGlobalLoading(false);
    console.log('🗺️ Enhanced chunked map initialized');
  }, []);

  // Update stats for parent component
  useEffect(() => {
    const stats = chunkManagerRef.current.getStats();
    if (onStatsUpdate) {
      onStatsUpdate(stats);
    }
  }, [loadingChunks, onStatsUpdate]);

  // Cleanup
  useEffect(() => {
    return () => {
      chunkManagerRef.current.clear();
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, []);

  const stats = chunkManagerRef.current.getStats();

  return (
    <div className="enhanced-chunked-map-loader">
      <GlobalLoadingIndicator 
        isLoading={isGlobalLoading} 
        message={globalLoadingMessage}
      />

      {showProgress && (
        <EnhancedProgressIndicator 
          stats={stats}
          loadingChunks={loadingChunks}
          error={error}
          isGlobalLoading={isGlobalLoading}
        />
      )}

      <div className="map-container">
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={DEFAULT_ZOOM}
          style={{ height: '100%', width: '100%' }}
          className="enhanced-chunked-map"
          whenCreated={handleMapReady}
          preferCanvas={true}
          zoomControl={true}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            maxZoom={20}
            keepBuffer={4}
            updateWhenIdle={true}
            updateWhenZooming={false}
          />

          <EnhancedMapBoundsTracker 
            onBoundsChange={handleBoundsChange}
            onZoomChange={handleZoomChange}
          />

          {/* Enhanced loading overlays */}
          {Array.from(chunkOverlays.entries()).map(([chunkId, overlayData]) => (
            <EnhancedChunkLoadingOverlay
              key={chunkId}
              chunkId={chunkId}
              bounds={overlayData.bounds}
              loadingDuration={Date.now() - overlayData.startTime}
              map={mapRef.current}
              onRemove={() => {
                setChunkOverlays(prev => {
                  const newMap = new Map(prev);
                  newMap.delete(chunkId);
                  return newMap;
                });
              }}
            />
          ))}

          {/* Render parcels with optimized rendering */}
          {Array.from(parcels.values()).map(parcel => {
            if (!parcel.geometry || !parcel.latitude || !parcel.longitude) return null;
            
            try {
              const coordinates = parcel.geometry.coordinates;
              if (!coordinates || !coordinates[0]) return null;

              const positions = coordinates[0].map(coord => [coord[1], coord[0]]);
              
              return (
                <L.Polygon
                  key={parcel.object_id}
                  positions={positions}
                  pathOptions={{
                    color: selectedParcelId === parcel.object_id ? '#ff7800' : '#3388ff',
                    weight: selectedParcelId === parcel.object_id ? 3 : 1,
                    opacity: 0.8,
                    fillOpacity: selectedParcelId === parcel.object_id ? 0.3 : 0.1
                  }}
                  eventHandlers={{
                    click: () => onParcelSelect && onParcelSelect(parcel)
                  }}
                />
              );
            } catch (err) {
              console.warn('Error rendering parcel:', err);
              return null;
            }
          })}
        </MapContainer>
      </div>

      {showDebugInfo && (
        <div className="enhanced-debug-panel">
          <h4>Enhanced Debug Information</h4>
          <div className="debug-stats">
            <div>Total Chunks: {stats.totalChunks}</div>
            <div>Loaded: {stats.loadedChunks}</div>
            <div>Loading: {stats.loadingChunks}</div>
            <div>Cached: {stats.cachedChunks}</div>
            <div>Pending: {stats.pendingChunks}</div>
            <div>Retrying: {stats.retryingChunks}</div>
            <div>Avg Load Time: {stats.avgLoadingTime}ms</div>
            <div>Total Parcels: {parcels.size}</div>
            <div>Queue Length: {loadingQueueRef.current.length}</div>
          </div>
          
          <div className="debug-actions">
            <button onClick={() => {
              chunkManagerRef.current.cache.clear();
              console.log('Cache cleared');
            }}>
              Clear Cache
            </button>
            <button onClick={() => {
              chunkManagerRef.current.clear();
              setParcels(new Map());
              setLoadingChunks(new Set());
              setChunkOverlays(new Map());
              if (mapBounds) updateChunks(mapBounds, zoom);
            }}>
              Force Refresh
            </button>
            <button onClick={() => setError(null)}>
              Clear Errors
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedChunkedMapLoader;