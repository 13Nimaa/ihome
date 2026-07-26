import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, Polygon, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import LiveLoadingOverlay, { useLiveLoading, CompactLiveLoadingOverlay } from './LiveLoadingOverlay';
import FeedbackOverlay from './FeedbackOverlay';
import ParcelLoadingIndicator from './ParcelLoadingIndicator';
import MapLoadingScreen from './MapLoadingScreen';
import { useParcelLoading } from '../hooks/useParcelLoading';
import { useMapLoading } from '../hooks/useMapLoading';
import '../style/EnhancedChunkedMapLoader.css';
import '../style/LiveLoadingOverlay.css';
import '../style/ParcelLoadingIndicator.css';
import '../style/MapLoadingScreen.css';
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

// Enhanced Chunk Manager with live loading feedback
class LiveLoadingChunkManager {
  constructor(onLoadingUpdate) {
    this.chunks = new Map();
    this.loadingChunks = new Set();
    this.loadedChunks = new Set();
    this.cache = new Map();
    this.abortControllers = new Map();
    this.loadingStartTime = new Map();
    this.retryCount = new Map();
    this.maxRetries = 3;
    this.onLoadingUpdate = onLoadingUpdate;
    this.totalFeaturesLoaded = 0;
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
    this.notifyLoadingUpdate();
  }

  finishChunkLoading(chunkId, success = true, featuresCount = 0) {
    this.loadingChunks.delete(chunkId);
    this.loadingStartTime.delete(chunkId);
    
    if (success) {
      this.loadedChunks.add(chunkId);
      this.retryCount.delete(chunkId);
      this.totalFeaturesLoaded += featuresCount;
    } else {
      const retries = (this.retryCount.get(chunkId) || 0) + 1;
      this.retryCount.set(chunkId, retries);
    }
    
    this.notifyLoadingUpdate();
  }

  notifyLoadingUpdate() {
    if (this.onLoadingUpdate) {
      this.onLoadingUpdate({
        isLoading: this.loadingChunks.size > 0,
        featuresLoaded: this.totalFeaturesLoaded,
        chunksLoaded: this.loadedChunks.size,
        totalChunks: this.chunks.size,
        loadingChunks: this.loadingChunks.size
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
      retryingChunks: this.retryCount.size,
      totalFeaturesLoaded: this.totalFeaturesLoaded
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
    this.totalFeaturesLoaded = 0;
    this.notifyLoadingUpdate();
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

// Main component with live loading overlay
const MapWithLiveLoading = ({ 
  selectedParcelId, 
  onParcelSelect,
  overlayPosition = "top-right", // "top-right", "top-center", "top-left"
  showProgress = true,
  useCompactOverlay = false,
  autoHideDelay = 2000,
  customLoadingMessage = "Loading data",
  maxConcurrentChunks = MAX_CONCURRENT_CHUNKS,
  showFeedback = true, // New prop to control feedback overlay
  feedbackPosition = "top-left", // Position for feedback overlay
  // New loading screen props
  showLoadingScreen = true,
  loadingTheme = "modern", // "modern", "minimal", "gradient", "particles"
  loadingMessage = "Loading map data...",
  loadingSubMessage = "Please wait while we prepare your experience"
}) => {
  // State management
  const [mapBounds, setMapBounds] = useState(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [error, setError] = useState(null);
  const [parcels, setParcels] = useState(new Map());
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [loadingParcelId, setLoadingParcelId] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  
  // Live loading state
  const {
    isLoading,
    featuresLoaded,
    chunksLoaded,
    totalChunks,
    startLoading,
    updateFeatures,
    updateChunks: updateChunksProgress,
    stopLoading,
    addFeatures
  } = useLiveLoading();
  
  // Map loading screen state
  const {
    isLoading: isMapLoading,
    progress: mapProgress,
    currentMessage: mapLoadingMessage,
    startLoading: startMapLoading,
    completeLoading: completeMapLoading,
    updateProgress: updateMapProgress,
    runLoadingSequence
  } = useMapLoading({ autoStart: showLoadingScreen });

  // Refs
  const mapRef = useRef(null);
  const chunkManagerRef = useRef(null);
  const loadingQueueRef = useRef([]);
  const isLoadingRef = useRef(false);

  // Initialize chunk manager with live loading callback
  useEffect(() => {
    const handleLoadingUpdate = ({ isLoading: chunkLoading, featuresLoaded: features, chunksLoaded: chunks, totalChunks: total }) => {
      if (chunkLoading && !isLoading) {
        startLoading(customLoadingMessage);
      } else if (!chunkLoading && isLoading) {
        stopLoading();
      }
      
      updateFeatures(features);
      updateChunksProgress(chunks, total);
    };

    chunkManagerRef.current = new LiveLoadingChunkManager(handleLoadingUpdate);
    
    return () => {
      if (chunkManagerRef.current) {
        chunkManagerRef.current.clear();
      }
    };
  }, [isLoading, startLoading, stopLoading, updateFeatures, updateChunksProgress, customLoadingMessage]);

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
  
  // Parcel loading hook
  const {
    isParcelLoading,
    getParcelData,
    loadParcelDetails,
    cancelParcelLoading
  } = useParcelLoading(apiClient);

  // Enhanced chunk loading with live progress feedback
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
      
      chunkManager.finishChunkLoading(chunkId, true, cachedData.length);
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

      // Add parcels with batch update and live counter update
      setParcels(prev => {
        const newMap = new Map(prev);
        validParcels.forEach(parcel => {
          newMap.set(parcel.object_id, parcel);
        });
        return newMap;
      });

      // Update live loading counter
      addFeatures(validParcels.length);

      chunkManager.setCachedChunk(chunkId, validParcels);
      chunkManager.finishChunkLoading(chunkId, true, validParcels.length);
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
  }, [apiClient, addFeatures]);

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

  // Handle map ready
  const handleMapReady = useCallback(async (map) => {
    mapRef.current = map;
    console.log('🗺️ Map with live loading initialized');
    
    if (showLoadingScreen) {
      // Run custom loading sequence
      await runLoadingSequence([
        { progress: 20, message: "Map initialized...", duration: 300 },
        { progress: 40, message: "Loading base layers...", duration: 500 },
        { progress: 60, message: "Preparing data layers...", duration: 400 },
        { progress: 80, message: "Optimizing performance...", duration: 300 },
        { progress: 100, message: "Ready!", duration: 200 }
      ]);
    }
    
    setMapReady(true);
  }, [showLoadingScreen, runLoadingSequence]);

  // Handle parcel selection with loading and feedback integration
  const handleParcelSelect = useCallback(async (parcel) => {
    try {
      // Cancel any existing loading
      if (loadingParcelId) {
        cancelParcelLoading(loadingParcelId);
      }
      
      // Set loading state
      setLoadingParcelId(parcel.object_id);
      setSelectedParcel(parcel);
      
      // Load detailed parcel data
      const detailedData = await loadParcelDetails(parcel, {
        timeout: 3000,
        onProgress: (progress) => {
          console.log(`Loading parcel ${parcel.object_id}: ${Math.round(progress * 100)}%`);
        }
      });
      
      // Clear loading state
      setLoadingParcelId(null);
      
      // Call parent callback with detailed data
      if (onParcelSelect) {
        onParcelSelect(detailedData || parcel);
      }
      
      console.log('✅ Parcel data loaded successfully:', detailedData);
      
    } catch (error) {
      console.error('❌ Failed to load parcel data:', error);
      setLoadingParcelId(null);
      
      // Still call parent callback with basic parcel data
      if (onParcelSelect) {
        onParcelSelect(parcel);
      }
      
      // Show error message
      setError(`Failed to load detailed data for parcel ${parcel.object_id}: ${error.message}`);
      
      // Auto-clear error after 5 seconds
      setTimeout(() => setError(null), 5000);
    }
  }, [onParcelSelect, loadingParcelId, cancelParcelLoading, loadParcelDetails]);

  return (
    <div className="map-with-live-loading" style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Beautiful Loading Screen */}
      {showLoadingScreen && (
        <MapLoadingScreen
          isLoading={isMapLoading}
          progress={mapProgress}
          message={mapLoadingMessage || loadingMessage}
          subMessage={loadingSubMessage}
          theme={loadingTheme}
          showProgress={showProgress}
          onComplete={() => {
            console.log('🎉 Map loading completed!');
            setMapReady(true);
          }}
        />
      )}
      {/* Live Loading Overlay */}
      {useCompactOverlay ? (
        <CompactLiveLoadingOverlay
          isLoading={isLoading}
          featuresLoaded={featuresLoaded}
          position={overlayPosition}
        />
      ) : (
        <LiveLoadingOverlay
          isLoading={isLoading}
          featuresLoaded={featuresLoaded}
          totalFeatures={null} // We don't know total features in advance
          chunksLoaded={chunksLoaded}
          totalChunks={totalChunks}
          loadingMessage={customLoadingMessage}
          position={overlayPosition}
          showProgress={showProgress}
          autoHide={true}
          hideDelay={autoHideDelay}
        />
      )}

      {/* Map Container */}
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ 
          height: '100%', 
          width: '100%',
          opacity: (showLoadingScreen && isMapLoading) ? 0 : 1,
          transition: 'opacity 0.5s ease-in-out'
        }}
        className="map-with-live-loading-container"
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
            
            const isSelected = selectedParcelId === parcel.object_id;
            const isLoading = loadingParcelId === parcel.object_id;
            
            return (
              <Polygon
                key={parcel.object_id}
                positions={positions}
                pathOptions={{
                  color: isSelected ? '#ff7800' : '#3388ff',
                  weight: isSelected ? 3 : 1,
                  opacity: isLoading ? 0.5 : 0.8,
                  fillOpacity: isSelected ? 0.3 : (isLoading ? 0.2 : 0.1),
                  className: isLoading ? 'parcel-loading-blur' : ''
                }}
                eventHandlers={{
                  click: () => handleParcelSelect(parcel)
                }}
              />
            );
          } catch (err) {
            console.warn('Error rendering parcel:', err);
            return null;
          }
        })}
      </MapContainer>

      {/* Parcel Loading Indicator */}
      {loadingParcelId && selectedParcel && (
        <ParcelLoadingIndicator
          map={mapRef.current}
          parcel={selectedParcel}
          isVisible={loadingParcelId === selectedParcel.object_id}
          message="Loading parcel data..."
          showBlur={true}
        />
      )}

      {/* Feedback Overlay */}
      {showFeedback && (
        <FeedbackOverlay
          position={feedbackPosition}
          selectedParcel={selectedParcel}
          apiBaseUrl={API_BASE_URL}
        />
      )}

      {/* Error Display */}
      {error && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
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

export default MapWithLiveLoading;