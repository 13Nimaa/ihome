import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import MapLoadingOverlay, { EnhancedMapLoadingOverlay, useMapLoading } from './MapLoadingOverlay';
import '../style/EnhancedChunkedMapLoader.css';
import '../style/MapLoadingOverlay.css';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';
const DEFAULT_CENTER = [37.4722, 57.329];
const DEFAULT_ZOOM = 16;
const MIN_ZOOM_FOR_CHUNKS = 15;
const CHUNK_SIZE = 0.005;
const MAX_FEATURES_PER_CHUNK = 200;
const CACHE_DURATION = 15 * 60 * 1000;
const MAX_CONCURRENT_CHUNKS = 6;
const CLEANUP_DISTANCE = 3;
const PRELOAD_BUFFER = 1.5;
const DEBOUNCE_DELAY = 200;

// Enhanced Chunk Manager with loading feedback
class LoadingAwareChunkManager {
  constructor(onLoadingChange) {
    this.chunks = new Map();
    this.loadingChunks = new Set();
    this.loadedChunks = new Set();
    this.cache = new Map();
    this.abortControllers = new Map();
    this.loadingStartTime = new Map();
    this.retryCount = new Map();
    this.maxRetries = 3;
    this.onLoadingChange = onLoadingChange;
  }

  generateChunks(viewportBounds, zoom) {
    const chunks = [];
    const baseChunkSize = CHUNK_SIZE;
    const chunkSize = baseChunkSize / Math.pow(1.5, Math.max(0, zoom - 15));
    const buffer = chunkSize * PRELOAD_BUFFER;
    
    const expandedBounds = {
      west: viewportBounds.west - buffer,
      east: viewportBounds.east + buffer,
      south: viewportBounds.south - buffer,
      north: viewportBounds.north + buffer
    };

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
        
        let priority = distance;
        if (isInViewport) priority = 0;
        
        chunks.push({
          id: chunkId,
          bounds: chunkBounds,
          center,
          distance,
          priority,
          isInViewport,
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
    this.notifyLoadingChange();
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
    
    this.notifyLoadingChange();
  }

  notifyLoadingChange() {
    if (this.onLoadingChange) {
      this.onLoadingChange({
        isLoading: this.loadingChunks.size > 0,
        loadingCount: this.loadingChunks.size,
        totalChunks: this.chunks.size,
        loadedChunks: this.loadedChunks.size
      });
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
    this.loadingStartTime.clear();
    this.retryCount.clear();
    this.notifyLoadingChange();
  }
}

// Map bounds tracker
const MapBoundsTracker = ({ onBoundsChange, onZoomChange }) => {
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

// Main component with loading overlay
const MapWithLoadingOverlay = ({ 
  selectedParcelId, 
  onParcelSelect,
  language = 'en', // 'en' or 'fa'
  showEnhancedOverlay = true,
  preventInteractionWhileLoading = false,
  customLoadingMessages = {},
  maxConcurrentChunks = MAX_CONCURRENT_CHUNKS
}) => {
  // State management
  const [mapBounds, setMapBounds] = useState(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [error, setError] = useState(null);
  const [parcels, setParcels] = useState(new Map());
  const [isMapInitializing, setIsMapInitializing] = useState(true);
  
  // Loading state management
  const {
    isLoading,
    loadingMessage,
    progress,
    currentStep,
    startLoading,
    updateProgress,
    nextStep,
    stopLoading,
    setLoadingMessage
  } = useMapLoading(false);

  // Refs
  const mapRef = useRef(null);
  const chunkManagerRef = useRef(null);
  const loadingQueueRef = useRef([]);
  const isLoadingRef = useRef(false);

  // Loading messages in both languages
  const loadingMessages = {
   
    fa: {
      initializing: "راه‌اندازی نقشه...",
      loadingTiles: "بارگذاری تایل‌های نقشه...",
      fetchingData: "دریافت اطلاعات قطعات...",
      processingData: "پردازش هندسه...",
      renderingFeatures: "رندر کردن عناصر...",
      loadingChunks: "در حال بارگذاری لطفاً صبر کنید…",
      ...customLoadingMessages.fa
    }
  };

  // Initialize chunk manager with loading callback
  useEffect(() => {
    const handleLoadingChange = ({ isLoading: chunkLoading, loadingCount, totalChunks, loadedChunks }) => {
      if (chunkLoading && !isLoading) {
        startLoading(loadingMessages[language].loadingChunks);
      } else if (!chunkLoading && isLoading) {
        stopLoading();
      }
      
      // Update progress if we have total chunks
      if (totalChunks > 0) {
        const progressPercent = Math.round((loadedChunks / totalChunks) * 100);
        updateProgress(progressPercent);
      }
    };

    chunkManagerRef.current = new LoadingAwareChunkManager(handleLoadingChange);
    
    return () => {
      if (chunkManagerRef.current) {
        chunkManagerRef.current.clear();
      }
    };
  }, [language, isLoading, startLoading, stopLoading, updateProgress, loadingMessages]);

  // API client
  const apiClient = useMemo(() => {
    const client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' }
    });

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

  // Enhanced chunk loading with progress feedback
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
    const abortController = new AbortController();
    chunkManager.abortControllers.set(chunkId, abortController);

    try {
      console.log(`🔄 Loading chunk ${chunkId}...`);

      const bbox = `${chunk.bounds.west},${chunk.bounds.south},${chunk.bounds.east},${chunk.bounds.north}`;
      const response = await apiClient.get(
        `/parcels/within_bbox/?bbox=${bbox}&limit=${MAX_FEATURES_PER_CHUNK}`,
        { signal: abortController.signal }
      );

      const data = Array.isArray(response.data) ? response.data : (response.data.results || []);
      const validParcels = data.filter(parcel => 
        parcel.geometry && parcel.latitude && parcel.longitude
      );

      console.log(`✅ Loaded ${validParcels.length} parcels for chunk ${chunkId}`);

      // Add parcels with batch update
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
    }
  }, [apiClient]);

  // Process loading queue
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
      
      if (loadingQueueRef.current.length > 0) {
        setTimeout(processLoadingQueue, 100);
      }
    }
  }, [loadChunk, maxConcurrentChunks]);

  // Update chunks
  const updateChunks = useCallback(async (bounds, currentZoom) => {
    if (!bounds || currentZoom < MIN_ZOOM_FOR_CHUNKS) {
      chunkManagerRef.current.clear();
      setParcels(new Map());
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

  // Handle bounds and zoom changes
  const handleBoundsChange = useCallback((bounds) => {
    setMapBounds(bounds);
  }, []);

  const handleZoomChange = useCallback((newZoom) => {
    setZoom(newZoom);
  }, []);

  // Update chunks when bounds or zoom change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (mapBounds) {
        updateChunks(mapBounds, zoom);
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timeoutId);
  }, [mapBounds, zoom, updateChunks]);

  // Handle map initialization
  const handleMapReady = useCallback((map) => {
    mapRef.current = map;
    
    // Simulate initialization steps
    setLoadingMessage(loadingMessages[language].initializing);
    
    setTimeout(() => {
      nextStep(loadingMessages[language].loadingTiles);
      setTimeout(() => {
        setIsMapInitializing(false);
        console.log('🗺️ Map with loading overlay initialized');
      }, 500);
    }, 1000);
  }, [language, loadingMessages, nextStep, setLoadingMessage]);

  // Loading steps for enhanced overlay
  const loadingSteps = [
    loadingMessages[language].initializing,
    loadingMessages[language].loadingTiles,
    loadingMessages[language].fetchingData,
    loadingMessages[language].processingData,
    loadingMessages[language].renderingFeatures
  ];

  return (
    <div className="map-with-loading-overlay" style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Loading Overlay */}
      {showEnhancedOverlay ? (
        <EnhancedMapLoadingOverlay
          isLoading={isMapInitializing || isLoading}
          message={loadingMessage}
          language={language}
          progress={progress}
          showProgress={true}
          showSpinner={true}
          preventInteraction={preventInteractionWhileLoading}
          fadeAnimation={true}
          loadingSteps={loadingSteps}
          currentStep={currentStep}
        />
      ) : (
        <MapLoadingOverlay
          isLoading={isMapInitializing || isLoading}
          message={loadingMessage || loadingMessages[language].loadingChunks}
          language={language}
          showSpinner={true}
          preventInteraction={preventInteractionWhileLoading}
          fadeAnimation={true}
        />
      )}

      {/* Map Container */}
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
        className="map-with-overlay"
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

        <MapBoundsTracker 
          onBoundsChange={handleBoundsChange}
          onZoomChange={handleZoomChange}
        />

        {/* Render parcels */}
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

      {/* Error Display */}
      {error && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          right: '20px',
          background: 'rgba(231, 76, 60, 0.9)',
          color: 'white',
          padding: '12px 16px',
          borderRadius: '8px',
          zIndex: 10000,
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>⚠️</span>
          <span>{error}</span>
          <button 
            onClick={() => setError(null)}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              marginLeft: 'auto',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default MapWithLoadingOverlay;