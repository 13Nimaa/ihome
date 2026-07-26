import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import '../style/ChunkedMapLoader.css';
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
const CHUNK_SIZE = 0.005; // Degrees (approximately 500m at this latitude)
const MAX_FEATURES_PER_CHUNK = 200;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes
const MAX_CONCURRENT_CHUNKS = 4;
const CLEANUP_DISTANCE = 2; // Chunks beyond this distance from viewport will be cleaned up

// Utility functions
const generateChunkId = (bounds) => {
  const precision = 4;
  return `${bounds.west.toFixed(precision)}_${bounds.south.toFixed(precision)}_${bounds.east.toFixed(precision)}_${bounds.north.toFixed(precision)}`;
};

const calculateDistance = (point1, point2) => {
  const dx = point1.lng - point2.lng;
  const dy = point1.lat - point2.lat;
  return Math.sqrt(dx * dx + dy * dy);
};

const boundsIntersect = (bounds1, bounds2) => {
  return !(bounds1.east < bounds2.west || 
           bounds1.west > bounds2.east || 
           bounds1.north < bounds2.south || 
           bounds1.south > bounds2.north);
};

// Chunk management system
class ChunkManager {
  constructor() {
    this.chunks = new Map(); // chunkId -> chunk data
    this.loadingChunks = new Set();
    this.loadedChunks = new Set();
    this.cache = new Map(); // chunkId -> cached data with timestamp
    this.abortControllers = new Map(); // chunkId -> AbortController
    this.loadingOverlays = new Map(); // chunkId -> loading overlay
  }

  generateChunks(viewportBounds, zoom) {
    const chunks = [];
    
    // Calculate chunk size based on zoom level
    const chunkSize = CHUNK_SIZE / Math.pow(2, Math.max(0, zoom - 15));
    
    // Expand viewport slightly to preload adjacent chunks
    const buffer = chunkSize * 0.5;
    const expandedBounds = {
      west: viewportBounds.west - buffer,
      east: viewportBounds.east + buffer,
      south: viewportBounds.south - buffer,
      north: viewportBounds.north + buffer
    };

    // Generate grid of chunks
    for (let lng = expandedBounds.west; lng < expandedBounds.east; lng += chunkSize) {
      for (let lat = expandedBounds.south; lat < expandedBounds.north; lat += chunkSize) {
        const chunkBounds = {
          west: lng,
          south: lat,
          east: Math.min(lng + chunkSize, expandedBounds.east),
          north: Math.min(lat + chunkSize, expandedBounds.north)
        };

        const chunkId = generateChunkId(chunkBounds);
        const center = {
          lng: (chunkBounds.west + chunkBounds.east) / 2,
          lat: (chunkBounds.south + chunkBounds.north) / 2
        };

        // Calculate priority based on distance from viewport center
        const viewportCenter = {
          lng: (viewportBounds.west + viewportBounds.east) / 2,
          lat: (viewportBounds.south + viewportBounds.north) / 2
        };
        
        const distance = calculateDistance(center, viewportCenter);
        const isInViewport = boundsIntersect(chunkBounds, viewportBounds);
        
        chunks.push({
          id: chunkId,
          bounds: chunkBounds,
          center,
          distance,
          priority: isInViewport ? 0 : distance, // Viewport chunks get highest priority
          isInViewport
        });
      }
    }

    // Sort by priority (lower number = higher priority)
    return chunks.sort((a, b) => a.priority - b.priority);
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
      this.cache.delete(chunkId); // Remove expired cache
    }
    return null;
  }

  setCachedChunk(chunkId, data) {
    this.cache.set(chunkId, {
      data,
      timestamp: Date.now()
    });
  }

  abortChunkLoading(chunkId) {
    const controller = this.abortControllers.get(chunkId);
    if (controller) {
      controller.abort();
      this.abortControllers.delete(chunkId);
    }
    this.loadingChunks.delete(chunkId);
  }

  cleanupDistantChunks(viewportCenter, maxDistance = CLEANUP_DISTANCE) {
    const chunksToRemove = [];
    
    for (const [chunkId, chunk] of this.chunks.entries()) {
      const distance = calculateDistance(chunk.center, viewportCenter);
      if (distance > maxDistance) {
        chunksToRemove.push(chunkId);
      }
    }

    chunksToRemove.forEach(chunkId => {
      this.abortChunkLoading(chunkId);
      this.chunks.delete(chunkId);
      this.loadedChunks.delete(chunkId);
      // Keep cache for potential reuse
    });

    return chunksToRemove.length;
  }

  getStats() {
    return {
      totalChunks: this.chunks.size,
      loadedChunks: this.loadedChunks.size,
      loadingChunks: this.loadingChunks.size,
      cachedChunks: this.cache.size,
      pendingChunks: this.chunks.size - this.loadedChunks.size - this.loadingChunks.size
    };
  }

  clear() {
    // Abort all loading operations
    this.abortControllers.forEach(controller => controller.abort());
    this.abortControllers.clear();
    
    // Clear all data
    this.chunks.clear();
    this.loadingChunks.clear();
    this.loadedChunks.clear();
    this.loadingOverlays.clear();
    // Keep cache for potential reuse
  }
}

// Loading overlay component for individual chunks
const ChunkLoadingOverlay = ({ bounds, map, onRemove }) => {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!map || !bounds) return;

    // Create loading overlay rectangle
    const overlay = L.rectangle(
      [[bounds.south, bounds.west], [bounds.north, bounds.east]],
      {
        color: '#3498db',
        weight: 2,
        opacity: 0.8,
        fillColor: '#3498db',
        fillOpacity: 0.1,
        dashArray: '5, 5',
        className: 'chunk-loading-overlay'
      }
    );

    // Add loading indicator in the center
    const center = [(bounds.south + bounds.north) / 2, (bounds.west + bounds.east) / 2];
    const loadingIcon = L.divIcon({
      className: 'chunk-loading-icon',
      html: '<div class="loading-spinner"></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    const loadingMarker = L.marker(center, { icon: loadingIcon });

    // Add to map
    overlay.addTo(map);
    loadingMarker.addTo(map);

    overlayRef.current = { overlay, marker: loadingMarker };

    // Cleanup function
    return () => {
      if (overlayRef.current) {
        map.removeLayer(overlayRef.current.overlay);
        map.removeLayer(overlayRef.current.marker);
        if (onRemove) onRemove();
      }
    };
  }, [map, bounds, onRemove]);

  return null;
};

// Progress indicator component
const ChunkProgressIndicator = ({ stats, loadingChunks, error }) => {
  const progress = stats.totalChunks > 0 
    ? Math.round((stats.loadedChunks / stats.totalChunks) * 100) 
    : 0;

  return (
    <div className="chunk-progress-container">
      <div className="progress-header">
        <div className="progress-title">
          <i className="ri-map-2-line"></i>
          <span>Loading Map Chunks</span>
        </div>
        <div className="progress-percentage">{progress}%</div>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <div className="progress-stats">
        <div className="stat-item loaded">
          <i className="ri-check-line"></i>
          <span>Loaded: {stats.loadedChunks}</span>
        </div>
        <div className="stat-item loading">
          <i className="ri-loader-4-line rotating"></i>
          <span>Loading: {stats.loadingChunks}</span>
        </div>
        <div className="stat-item pending">
          <i className="ri-time-line"></i>
          <span>Pending: {stats.pendingChunks}</span>
        </div>
        <div className="stat-item cached">
          <i className="ri-database-2-line"></i>
          <span>Cached: {stats.cachedChunks}</span>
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
          <span className="active-chunks-title">Active Chunks:</span>
          <div className="chunk-list">
            {Array.from(loadingChunks).slice(0, 3).map(chunkId => (
              <span key={chunkId} className="chunk-id">{chunkId.substring(0, 8)}...</span>
            ))}
            {loadingChunks.size > 3 && (
              <span className="chunk-more">+{loadingChunks.size - 3} more</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Map bounds tracker component
const MapBoundsTracker = ({ onBoundsChange, onZoomChange }) => {
  const map = useMap();

  useMapEvents({
    moveend: () => {
      const bounds = map.getBounds();
      const zoom = map.getZoom();
      
      onBoundsChange({
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest()
      });
      
      onZoomChange(zoom);
    },
    
    zoomend: () => {
      const zoom = map.getZoom();
      onZoomChange(zoom);
    }
  });

  return null;
};

// Main chunked map loader component
const ChunkedMapLoader = ({ 
  selectedParcelId, 
  onParcelSelect,
  showProgress = true,
  showDebugInfo = false,
  maxConcurrentChunks = MAX_CONCURRENT_CHUNKS
}) => {
  // State management
  const [mapBounds, setMapBounds] = useState(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [error, setError] = useState(null);
  const [parcels, setParcels] = useState(new Map()); // parcelId -> parcel data
  const [loadingChunks, setLoadingChunks] = useState(new Set());
  const [chunkOverlays, setChunkOverlays] = useState(new Map());

  // Refs
  const mapRef = useRef(null);
  const chunkManagerRef = useRef(new ChunkManager());
  const loadingQueueRef = useRef([]);
  const isLoadingRef = useRef(false);

  // API client
  const apiClient = useMemo(() => {
    return axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' }
    });
  }, []);

  // Load a single chunk
  const loadChunk = useCallback(async (chunk) => {
    const chunkManager = chunkManagerRef.current;
    const chunkId = chunk.id;

    // Check if already loaded or loading
    if (chunkManager.isChunkLoaded(chunkId) || chunkManager.isChunkLoading(chunkId)) {
      return;
    }

    // Check cache first
    const cachedData = chunkManager.getCachedChunk(chunkId);
    if (cachedData) {
      console.log(`📦 Using cached data for chunk ${chunkId}`);
      
      // Add cached parcels to map
      cachedData.forEach(parcel => {
        setParcels(prev => new Map(prev.set(parcel.object_id, parcel)));
      });
      
      chunkManager.loadedChunks.add(chunkId);
      chunkManager.chunks.set(chunkId, chunk);
      return;
    }

    // Mark as loading
    chunkManager.loadingChunks.add(chunkId);
    setLoadingChunks(new Set(chunkManager.loadingChunks));

    // Create abort controller
    const abortController = new AbortController();
    chunkManager.abortControllers.set(chunkId, abortController);

    try {
      console.log(`🔄 Loading chunk ${chunkId}...`);

      // Create loading overlay
      if (mapRef.current) {
        setChunkOverlays(prev => new Map(prev.set(chunkId, chunk.bounds)));
      }

      // Fetch data from API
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

      // Add parcels to state
      validParcels.forEach(parcel => {
        setParcels(prev => new Map(prev.set(parcel.object_id, parcel)));
      });

      // Cache the data
      chunkManager.setCachedChunk(chunkId, validParcels);
      
      // Mark as loaded
      chunkManager.loadedChunks.add(chunkId);
      chunkManager.chunks.set(chunkId, chunk);

    } catch (err) {
      if (err.name === 'AbortError') {
        console.log(`⏹️ Chunk ${chunkId} loading aborted`);
        return;
      }
      
      console.error(`❌ Error loading chunk ${chunkId}:`, err);
      setError(`Failed to load chunk: ${err.message}`);
    } finally {
      // Cleanup
      chunkManager.loadingChunks.delete(chunkId);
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

  // Process loading queue with concurrency control
  const processLoadingQueue = useCallback(async () => {
    if (isLoadingRef.current) return;
    
    isLoadingRef.current = true;
    const chunkManager = chunkManagerRef.current;

    try {
      while (loadingQueueRef.current.length > 0 && 
             chunkManager.loadingChunks.size < maxConcurrentChunks) {
        
        const chunk = loadingQueueRef.current.shift();
        if (!chunkManager.isChunkLoaded(chunk.id) && 
            !chunkManager.isChunkLoading(chunk.id)) {
          
          // Start loading chunk (don't await - allow concurrent loading)
          loadChunk(chunk).catch(err => {
            console.error('Error in chunk loading:', err);
          });
        }
      }
    } finally {
      isLoadingRef.current = false;
    }
  }, [loadChunk, maxConcurrentChunks]);

  // Update chunks when viewport changes
  const updateChunks = useCallback(async (bounds, currentZoom) => {
    if (!bounds || currentZoom < MIN_ZOOM_FOR_CHUNKS) {
      // Clear chunks at low zoom levels
      chunkManagerRef.current.clear();
      setParcels(new Map());
      setLoadingChunks(new Set());
      setChunkOverlays(new Map());
      return;
    }

    const chunkManager = chunkManagerRef.current;
    
    // Generate new chunks for current viewport
    const newChunks = chunkManager.generateChunks(bounds, currentZoom);
    
    // Clean up distant chunks
    const viewportCenter = {
      lng: (bounds.west + bounds.east) / 2,
      lat: (bounds.south + bounds.north) / 2
    };
    
    const cleanedCount = chunkManager.cleanupDistantChunks(viewportCenter);
    if (cleanedCount > 0) {
      console.log(`🧹 Cleaned up ${cleanedCount} distant chunks`);
    }

    // Add new chunks to loading queue
    const chunksToLoad = newChunks.filter(chunk => 
      !chunkManager.isChunkLoaded(chunk.id) && 
      !chunkManager.isChunkLoading(chunk.id)
    );

    if (chunksToLoad.length > 0) {
      console.log(`📋 Adding ${chunksToLoad.length} chunks to loading queue`);
      loadingQueueRef.current = [...loadingQueueRef.current, ...chunksToLoad]
        .sort((a, b) => a.priority - b.priority); // Maintain priority order
      
      // Start processing queue
      processLoadingQueue();
    }
  }, [processLoadingQueue]);

  // Handle bounds change with debouncing
  const handleBoundsChange = useCallback((bounds) => {
    setMapBounds(bounds);
  }, []);

  // Handle zoom change
  const handleZoomChange = useCallback((newZoom) => {
    setZoom(newZoom);
  }, []);

  // Update chunks when bounds or zoom change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (mapBounds) {
        updateChunks(mapBounds, zoom);
      }
    }, 300); // Debounce viewport changes

    return () => clearTimeout(timeoutId);
  }, [mapBounds, zoom, updateChunks]);

  // Handle map ready
  const handleMapReady = useCallback((map) => {
    mapRef.current = map;
    console.log('🗺️ Chunked map initialized');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      chunkManagerRef.current.clear();
    };
  }, []);

  // Get current stats
  const stats = chunkManagerRef.current.getStats();

  return (
    <div className="chunked-map-loader">
      {showProgress && (
        <ChunkProgressIndicator 
          stats={stats}
          loadingChunks={loadingChunks}
          error={error}
        />
      )}

      <div className="map-container">
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={DEFAULT_ZOOM}
          style={{ height: '100%', width: '100%' }}
          className="chunked-map"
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

          {/* Render loading overlays for chunks */}
          {Array.from(chunkOverlays.entries()).map(([chunkId, bounds]) => (
            <ChunkLoadingOverlay
              key={chunkId}
              bounds={bounds}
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
      </div>

      {showDebugInfo && (
        <div className="debug-panel">
          <h4>Debug Information</h4>
          <div className="debug-stats">
            <div>Total Chunks: {stats.totalChunks}</div>
            <div>Loaded Chunks: {stats.loadedChunks}</div>
            <div>Loading Chunks: {stats.loadingChunks}</div>
            <div>Cached Chunks: {stats.cachedChunks}</div>
            <div>Pending Chunks: {stats.pendingChunks}</div>
            <div>Total Parcels: {parcels.size}</div>
            <div>Current Zoom: {zoom}</div>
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
          </div>
        </div>
      )}
    </div>
  );
};

export default ChunkedMapLoader;