import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import '../style/HighPerformanceMap.css';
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
const MIN_ZOOM_FOR_PARCELS = 15; // Only load parcels at high zoom levels
const MAX_PARCELS_PER_REQUEST = 1000;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Performance monitoring
const PerformanceMonitor = {
  startTime: null,
  
  start(operation) {
    this.startTime = performance.now();
    console.log(`🚀 Starting ${operation}...`);
  },
  
  end(operation, count = null) {
    const duration = performance.now() - this.startTime;
    const countText = count ? ` (${count} items)` : '';
    console.log(`✅ ${operation} completed in ${duration.toFixed(2)}ms${countText}`);
    return duration;
  }
};

// Advanced caching system
class MapCache {
  constructor() {
    this.cache = new Map();
    this.timestamps = new Map();
  }
  
  set(key, data, ttl = CACHE_DURATION) {
    this.cache.set(key, data);
    this.timestamps.set(key, Date.now() + ttl);
    
    // Clean expired entries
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

const mapCache = new MapCache();

// Debounce hook for performance
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
};

// Loading indicator component
const LoadingIndicator = ({ isLoading, progress, message }) => {
  if (!isLoading) return null;
  
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <div className="loading-text">{message || 'Loading map data...'}</div>
        {progress !== undefined && (
          <div className="loading-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="progress-text">{Math.round(progress)}%</div>
          </div>
        )}
      </div>
    </div>
  );
};

// High-performance parcel layer using Canvas
class CanvasParcelLayer {
  constructor(map) {
    this.map = map;
    this.canvas = null;
    this.ctx = null;
    this.parcels = [];
    this.selectedParcelId = null;
    this.hoveredParcelId = null;
    
    this.initCanvas();
    this.bindEvents();
  }
  
  initCanvas() {
    // Create canvas overlay
    this.canvas = L.DomUtil.create('canvas', 'parcel-canvas');
    this.ctx = this.canvas.getContext('2d');
    
    // Add canvas to map
    const mapContainer = this.map.getContainer();
    mapContainer.appendChild(this.canvas);
    
    // Style canvas
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '200';
    
    this.updateCanvasSize();
  }
  
  updateCanvasSize() {
    const size = this.map.getSize();
    this.canvas.width = size.x;
    this.canvas.height = size.y;
    this.canvas.style.width = size.x + 'px';
    this.canvas.style.height = size.y + 'px';
  }
  
  bindEvents() {
    this.map.on('viewreset', () => this.redraw());
    this.map.on('zoom', () => this.redraw());
    this.map.on('move', () => this.redraw());
    this.map.on('resize', () => {
      this.updateCanvasSize();
      this.redraw();
    });
  }
  
  setParcels(parcels) {
    this.parcels = parcels;
    this.redraw();
  }
  
  setSelectedParcel(parcelId) {
    this.selectedParcelId = parcelId;
    this.redraw();
  }
  
  setHoveredParcel(parcelId) {
    this.hoveredParcelId = parcelId;
    this.redraw();
  }
  
  redraw() {
    if (!this.ctx || !this.parcels.length) return;
    
    PerformanceMonitor.start('Canvas redraw');
    
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Get map bounds for culling
    const bounds = this.map.getBounds();
    
    // Draw parcels
    this.parcels.forEach(parcel => {
      if (!parcel.geometry || !parcel.geometry.coordinates) return;
      
      // Simple bounds check for culling
      if (parcel.latitude < bounds.getSouth() || parcel.latitude > bounds.getNorth() ||
          parcel.longitude < bounds.getWest() || parcel.longitude > bounds.getEast()) {
        return;
      }
      
      this.drawParcel(parcel);
    });
    
    PerformanceMonitor.end('Canvas redraw', this.parcels.length);
  }
  
  drawParcel(parcel) {
    try {
      const geometry = parcel.geometry;
      if (geometry.type !== 'Polygon' && geometry.type !== 'MultiPolygon') return;
      
      const coordinates = geometry.type === 'Polygon' 
        ? [geometry.coordinates] 
        : geometry.coordinates;
      
      // Set style based on state
      const isSelected = parcel.object_id === this.selectedParcelId;
      const isHovered = parcel.object_id === this.hoveredParcelId;
      
      if (isSelected) {
        this.ctx.strokeStyle = '#ff7800';
        this.ctx.fillStyle = 'rgba(255, 120, 0, 0.3)';
        this.ctx.lineWidth = 3;
      } else if (isHovered) {
        this.ctx.strokeStyle = '#666';
        this.ctx.fillStyle = 'rgba(102, 102, 102, 0.3)';
        this.ctx.lineWidth = 2;
      } else {
        this.ctx.strokeStyle = '#3388ff';
        this.ctx.fillStyle = 'rgba(51, 136, 255, 0.1)';
        this.ctx.lineWidth = 1;
      }
      
      // Draw each polygon
      coordinates.forEach(rings => {
        if (!rings || !rings[0]) return;
        
        const exteriorRing = rings[0];
        
        this.ctx.beginPath();
        
        exteriorRing.forEach((coord, index) => {
          const point = this.map.latLngToContainerPoint([coord[1], coord[0]]);
          
          if (index === 0) {
            this.ctx.moveTo(point.x, point.y);
          } else {
            this.ctx.lineTo(point.x, point.y);
          }
        });
        
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
      });
      
    } catch (error) {
      console.warn('Error drawing parcel:', error);
    }
  }
  
  destroy() {
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}

// Map bounds tracker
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

// Main high-performance map component
const HighPerformanceMap = ({ 
  selectedParcelId, 
  onParcelSelect,
  showLoadingDetails = true,
  enableClustering = true,
  maxParcels = MAX_PARCELS_PER_REQUEST
}) => {
  // State management
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState(null);
  const [mapBounds, setMapBounds] = useState(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [dataSource, setDataSource] = useState('none');
  const [stats, setStats] = useState({ loaded: 0, cached: 0, errors: 0 });
  
  // Refs
  const mapRef = useRef(null);
  const canvasLayerRef = useRef(null);
  const abortControllerRef = useRef(null);
  
  // Debounced bounds for performance
  const debouncedBounds = useDebounce(mapBounds, 300);
  
  // API client with timeout and cancellation
  const apiClient = useMemo(() => {
    const client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    // Response interceptor for error handling
    client.interceptors.response.use(
      response => response,
      error => {
        if (axios.isCancel(error)) {
          console.log('Request cancelled');
          return Promise.reject(new Error('Request cancelled'));
        }
        
        if (error.code === 'ECONNABORTED') {
          return Promise.reject(new Error('Request timeout - server may be slow'));
        }
        
        if (error.response?.status >= 500) {
          return Promise.reject(new Error('Server error - please try again'));
        }
        
        return Promise.reject(error);
      }
    );
    
    return client;
  }, []);
  
  // Generate cache key for bounds
  const getBoundsKey = useCallback((bounds, zoom) => {
    if (!bounds) return null;
    
    // Round coordinates to reduce cache fragmentation
    const precision = zoom > 17 ? 4 : 3;
    const roundedBounds = {
      north: Number(bounds.north.toFixed(precision)),
      south: Number(bounds.south.toFixed(precision)),
      east: Number(bounds.east.toFixed(precision)),
      west: Number(bounds.west.toFixed(precision))
    };
    
    return `parcels_${roundedBounds.west}_${roundedBounds.south}_${roundedBounds.east}_${roundedBounds.north}_${zoom}`;
  }, []);
  
  // Load parcels with spatial filtering and caching
  const loadParcels = useCallback(async (bounds, currentZoom, forceRefresh = false) => {
    // Don't load parcels at low zoom levels
    if (currentZoom < MIN_ZOOM_FOR_PARCELS) {
      setParcels([]);
      setDataSource('zoom-limited');
      return;
    }
    
    if (!bounds) return;
    
    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    abortControllerRef.current = new AbortController();
    
    const cacheKey = getBoundsKey(bounds, currentZoom);
    
    // Check cache first
    if (!forceRefresh && cacheKey) {
      const cachedData = mapCache.get(cacheKey);
      if (cachedData) {
        console.log('📦 Using cached data for bounds:', cacheKey);
        setParcels(cachedData);
        setDataSource('cache');
        setStats(prev => ({ ...prev, cached: prev.cached + 1 }));
        return;
      }
    }
    
    try {
      setLoading(true);
      setLoadingProgress(0);
      setLoadingMessage('Fetching parcel data...');
      setError(null);
      
      PerformanceMonitor.start('API request');
      
      // Construct API URL with bbox
      const bbox = `${bounds.west},${bounds.south},${bounds.east},${bounds.north}`;
      const url = `/parcels/within_bbox/?bbox=${bbox}&limit=${maxParcels}`;
      
      console.log('🌐 Loading parcels from API:', url);
      
      const response = await apiClient.get(url, {
        signal: abortControllerRef.current.signal,
        onDownloadProgress: (progressEvent) => {
          if (progressEvent.lengthComputable) {
            const progress = (progressEvent.loaded / progressEvent.total) * 50; // 50% for download
            setLoadingProgress(progress);
          }
        }
      });
      
      PerformanceMonitor.end('API request');
      
      setLoadingMessage('Processing parcel data...');
      setLoadingProgress(50);
      
      // Process data
      PerformanceMonitor.start('Data processing');
      
      const data = Array.isArray(response.data) ? response.data : response.data.results || [];
      
      // Filter out parcels without geometry and validate
      const validParcels = data.filter(parcel => {
        if (!parcel.geometry) return false;
        if (!parcel.latitude || !parcel.longitude) return false;
        return true;
      });
      
      PerformanceMonitor.end('Data processing', validParcels.length);
      
      // Update state
      setParcels(validParcels);
      setDataSource('api');
      setLoadingProgress(100);
      
      // Cache the result
      if (cacheKey) {
        mapCache.set(cacheKey, validParcels);
      }
      
      setStats(prev => ({ 
        ...prev, 
        loaded: prev.loaded + validParcels.length 
      }));
      
      console.log(`✅ Loaded ${validParcels.length} parcels from API`);
      
    } catch (err) {
      if (err.message === 'Request cancelled') {
        return; // Don't show error for cancelled requests
      }
      
      console.error('❌ Error loading parcels:', err);
      setError(err.message);
      setDataSource('error');
      setStats(prev => ({ ...prev, errors: prev.errors + 1 }));
      
      // Try fallback to static data
      await loadStaticFallback();
      
    } finally {
      setLoading(false);
      setLoadingProgress(0);
      setLoadingMessage('');
    }
  }, [apiClient, getBoundsKey, maxParcels]);
  
  // Fallback to static GeoJSON
  const loadStaticFallback = useCallback(async () => {
    try {
      setLoadingMessage('Loading fallback data...');
      console.log('📁 Attempting to load static GeoJSON fallback');
      
      const response = await fetch('/boj_21kh_FeaturesToJSON.geojson');
      if (!response.ok) {
        throw new Error(`Failed to load static file: ${response.status}`);
      }
      
      const geojsonData = await response.json();
      
      if (!geojsonData.features) {
        throw new Error('Invalid GeoJSON structure');
      }
      
      // Convert GeoJSON features to parcel format
      const staticParcels = geojsonData.features
        .map((feature, index) => ({
          id: feature.properties.OBJECTID || index,
          object_id: feature.properties.OBJECTID || index,
          geometry: feature.geometry,
          area: feature.properties.Shape_Area,
          floor_count: feature.properties.tdad_tbqe,
          perimeter: feature.properties.Shape_Length,
          latitude: null, // Will be calculated
          longitude: null, // Will be calculated
          landuse_type_name: 'Unknown'
        }))
        .filter(parcel => parcel.geometry)
        .slice(0, maxParcels); // Limit for performance
      
      // Calculate centroids for static data
      staticParcels.forEach(parcel => {
        try {
          const coords = parcel.geometry.coordinates[0];
          if (coords && coords.length > 0) {
            const avgLon = coords.reduce((sum, coord) => sum + coord[0], 0) / coords.length;
            const avgLat = coords.reduce((sum, coord) => sum + coord[1], 0) / coords.length;
            parcel.longitude = avgLon;
            parcel.latitude = avgLat;
          }
        } catch (e) {
          console.warn('Error calculating centroid for static parcel:', e);
        }
      });
      
      setParcels(staticParcels);
      setDataSource('static');
      
      console.log(`📁 Loaded ${staticParcels.length} parcels from static file`);
      
    } catch (err) {
      console.error('❌ Error loading static fallback:', err);
      setError('Failed to load map data from all sources');
    }
  }, [maxParcels]);
  
  // Handle bounds change
  const handleBoundsChange = useCallback((bounds) => {
    setMapBounds(bounds);
  }, []);
  
  // Handle zoom change
  const handleZoomChange = useCallback((newZoom) => {
    setZoom(newZoom);
  }, []);
  
  // Load parcels when bounds or zoom change
  useEffect(() => {
    if (debouncedBounds && zoom >= MIN_ZOOM_FOR_PARCELS) {
      loadParcels(debouncedBounds, zoom);
    } else if (zoom < MIN_ZOOM_FOR_PARCELS) {
      setParcels([]);
      setDataSource('zoom-limited');
    }
  }, [debouncedBounds, zoom, loadParcels]);
  
  // Initialize canvas layer when map is ready
  const handleMapReady = useCallback((map) => {
    mapRef.current = map;
    
    // Initialize canvas layer
    if (canvasLayerRef.current) {
      canvasLayerRef.current.destroy();
    }
    
    canvasLayerRef.current = new CanvasParcelLayer(map);
    
    console.log('🗺️ Map initialized with canvas layer');
  }, []);
  
  // Update canvas layer when parcels change
  useEffect(() => {
    if (canvasLayerRef.current && parcels.length > 0) {
      canvasLayerRef.current.setParcels(parcels);
    }
  }, [parcels]);
  
  // Update selected parcel in canvas
  useEffect(() => {
    if (canvasLayerRef.current) {
      canvasLayerRef.current.setSelectedParcel(selectedParcelId);
    }
  }, [selectedParcelId]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (canvasLayerRef.current) {
        canvasLayerRef.current.destroy();
      }
    };
  }, []);
  
  // Status indicator component
  const StatusIndicator = () => (
    <div className="map-status-bar">
      <div className="status-left">
        <div className={`status-indicator ${dataSource}`}>
          <i className={`ri-${
            dataSource === 'api' ? 'cloud' : 
            dataSource === 'cache' ? 'database' :
            dataSource === 'static' ? 'folder' :
            dataSource === 'zoom-limited' ? 'zoom-out' :
            'error-warning'
          }-line`}></i>
          <span>
            {dataSource === 'api' && `${parcels.length} parcels from server`}
            {dataSource === 'cache' && `${parcels.length} parcels from cache`}
            {dataSource === 'static' && `${parcels.length} parcels from local file`}
            {dataSource === 'zoom-limited' && 'Zoom in to see parcels'}
            {dataSource === 'error' && 'Failed to load data'}
            {dataSource === 'none' && 'Ready'}
          </span>
        </div>
      </div>
      
      <div className="status-right">
        <div className="performance-stats">
          <span>Zoom: {zoom}</span>
          <span>Loaded: {stats.loaded}</span>
          <span>Cached: {stats.cached}</span>
          {stats.errors > 0 && <span className="error">Errors: {stats.errors}</span>}
        </div>
      </div>
    </div>
  );
  
  return (
    <div className="high-performance-map">
      <LoadingIndicator 
        isLoading={loading} 
        progress={loadingProgress}
        message={loadingMessage}
      />
      
      <StatusIndicator />
      
      {error && (
        <div className="error-banner">
          <i className="ri-error-warning-line"></i>
          <span>{error}</span>
          <button onClick={() => loadParcels(mapBounds, zoom, true)}>
            <i className="ri-refresh-line"></i> Retry
          </button>
        </div>
      )}
      
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
        className="performance-map-container"
        whenCreated={handleMapReady}
        preferCanvas={true}
        zoomControl={false}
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
      </MapContainer>
      
      {showLoadingDetails && (
        <div className="debug-panel">
          <h4>Performance Debug</h4>
          <div className="debug-stats">
            <div>Cache Size: {mapCache.getStats().size}</div>
            <div>Data Source: {dataSource}</div>
            <div>Parcels Rendered: {parcels.length}</div>
            <div>Current Zoom: {zoom}</div>
            <div>Min Zoom for Parcels: {MIN_ZOOM_FOR_PARCELS}</div>
          </div>
          
          <div className="debug-actions">
            <button onClick={() => mapCache.clear()}>
              <i className="ri-delete-bin-line"></i> Clear Cache
            </button>
            <button onClick={() => loadParcels(mapBounds, zoom, true)}>
              <i className="ri-refresh-line"></i> Force Refresh
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HighPerformanceMap;