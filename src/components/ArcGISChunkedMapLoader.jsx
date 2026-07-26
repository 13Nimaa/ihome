import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { loadModules, loadCss } from 'esri-loader';
import axios from 'axios';
import '../style/ChunkedMapLoader.css';

// Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';
const DEFAULT_CENTER = [57.329, 37.4722]; // [longitude, latitude] for ArcGIS
const DEFAULT_ZOOM = 16;
const MIN_ZOOM_FOR_CHUNKS = 15;
const CHUNK_SIZE = 0.005; // Degrees
const MAX_FEATURES_PER_CHUNK = 200;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes
const MAX_CONCURRENT_CHUNKS = 4;
const CLEANUP_DISTANCE = 2;

// Utility functions
const generateChunkId = (bounds) => {
  const precision = 4;
  return `${bounds.xmin.toFixed(precision)}_${bounds.ymin.toFixed(precision)}_${bounds.xmax.toFixed(precision)}_${bounds.ymax.toFixed(precision)}`;
};

const calculateDistance = (point1, point2) => {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

const boundsIntersect = (bounds1, bounds2) => {
  return !(bounds1.xmax < bounds2.xmin || 
           bounds1.xmin > bounds2.xmax || 
           bounds1.ymax < bounds2.ymin || 
           bounds1.ymin > bounds2.ymax);
};

// Enhanced Chunk Manager for ArcGIS
class ArcGISChunkManager {
  constructor() {
    this.chunks = new Map();
    this.loadingChunks = new Set();
    this.loadedChunks = new Set();
    this.cache = new Map();
    this.abortControllers = new Map();
    this.loadingOverlays = new Map();
    this.graphics = new Map(); // Store graphics by chunk ID
  }

  generateChunks(viewExtent, zoom) {
    const chunks = [];
    
    // Calculate chunk size based on zoom level
    const chunkSize = CHUNK_SIZE / Math.pow(2, Math.max(0, zoom - 15));
    
    // Convert Web Mercator to Geographic if needed
    const extent = this.webMercatorToGeographic(viewExtent);
    
    // Expand viewport slightly to preload adjacent chunks
    const buffer = chunkSize * 0.5;
    const expandedExtent = {
      xmin: extent.xmin - buffer,
      xmax: extent.xmax + buffer,
      ymin: extent.ymin - buffer,
      ymax: extent.ymax + buffer
    };

    // Generate grid of chunks
    for (let x = expandedExtent.xmin; x < expandedExtent.xmax; x += chunkSize) {
      for (let y = expandedExtent.ymin; y < expandedExtent.ymax; y += chunkSize) {
        const chunkExtent = {
          xmin: x,
          ymin: y,
          xmax: Math.min(x + chunkSize, expandedExtent.xmax),
          ymax: Math.min(y + chunkSize, expandedExtent.ymax)
        };

        const chunkId = generateChunkId(chunkExtent);
        const center = {
          x: (chunkExtent.xmin + chunkExtent.xmax) / 2,
          y: (chunkExtent.ymin + chunkExtent.ymax) / 2
        };

        // Calculate priority based on distance from viewport center
        const viewportCenter = {
          x: (extent.xmin + extent.xmax) / 2,
          y: (extent.ymin + extent.ymax) / 2
        };
        
        const distance = calculateDistance(center, viewportCenter);
        const isInViewport = boundsIntersect(chunkExtent, extent);
        
        chunks.push({
          id: chunkId,
          extent: chunkExtent,
          center,
          distance,
          priority: isInViewport ? 0 : distance,
          isInViewport
        });
      }
    }

    return chunks.sort((a, b) => a.priority - b.priority);
  }

  webMercatorToGeographic(extent) {
    // Simple conversion - in production, use proper projection libraries
    const EARTH_RADIUS = 6378137;
    const HALF_EARTH_CIRC = Math.PI * EARTH_RADIUS;
    
    return {
      xmin: (extent.xmin / HALF_EARTH_CIRC) * 180,
      xmax: (extent.xmax / HALF_EARTH_CIRC) * 180,
      ymin: (2 * Math.atan(Math.exp(extent.ymin / EARTH_RADIUS)) - Math.PI / 2) * 180 / Math.PI,
      ymax: (2 * Math.atan(Math.exp(extent.ymax / EARTH_RADIUS)) - Math.PI / 2) * 180 / Math.PI
    };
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
      
      // Remove graphics from map
      const graphics = this.graphics.get(chunkId);
      if (graphics) {
        graphics.forEach(graphic => {
          // Graphics will be removed by the component
        });
        this.graphics.delete(chunkId);
      }
    });

    return chunksToRemove.length;
  }

  addGraphics(chunkId, graphics) {
    this.graphics.set(chunkId, graphics);
  }

  getStats() {
    return {
      totalChunks: this.chunks.size,
      loadedChunks: this.loadedChunks.size,
      loadingChunks: this.loadingChunks.size,
      cachedChunks: this.cache.size,
      pendingChunks: this.chunks.size - this.loadedChunks.size - this.loadingChunks.size,
      totalGraphics: Array.from(this.graphics.values()).reduce((sum, graphics) => sum + graphics.length, 0)
    };
  }

  clear() {
    this.abortControllers.forEach(controller => controller.abort());
    this.abortControllers.clear();
    this.chunks.clear();
    this.loadingChunks.clear();
    this.loadedChunks.clear();
    this.loadingOverlays.clear();
    this.graphics.clear();
  }
}

// Progress indicator component
const ArcGISChunkProgressIndicator = ({ stats, loadingChunks, error, dataSource }) => {
  const progress = stats.totalChunks > 0 
    ? Math.round((stats.loadedChunks / stats.totalChunks) * 100) 
    : 0;

  return (
    <div className="chunk-progress-container">
      <div className="progress-header">
        <div className="progress-title">
          <i className="ri-map-2-line"></i>
          <span>Loading Map Chunks (ArcGIS)</span>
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
        <div className="stat-item">
          <i className="ri-shape-line"></i>
          <span>Features: {stats.totalGraphics}</span>
        </div>
      </div>

      <div className="data-source-indicator">
        <i className={`ri-${
          dataSource === 'api' ? 'cloud' :
          dataSource === 'cache' ? 'database-2' :
          dataSource === 'error' ? 'error-warning' :
          'question'
        }-line`}></i>
        <span>
          {dataSource === 'api' && 'Loading from API'}
          {dataSource === 'cache' && 'Using cached data'}
          {dataSource === 'error' && 'Error loading data'}
          {!dataSource && 'Ready'}
        </span>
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

// Main ArcGIS chunked map loader component
const ArcGISChunkedMapLoader = ({ 
  selectedParcelId, 
  onParcelSelect,
  showProgress = true,
  showDebugInfo = false,
  maxConcurrentChunks = MAX_CONCURRENT_CHUNKS,
  basemapType = 'dark-gray-vector'
}) => {
  // State management
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingChunks, setLoadingChunks] = useState(new Set());
  const [dataSource, setDataSource] = useState('');
  const [mapReady, setMapReady] = useState(false);

  // Refs
  const viewRef = useRef(null);
  const parcelsLayerRef = useRef(null);
  const chunkManagerRef = useRef(new ArcGISChunkManager());
  const loadingQueueRef = useRef([]);
  const isLoadingRef = useRef(false);
  const modulesRef = useRef(null);

  // API client
  const apiClient = useMemo(() => {
    return axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' }
    });
  }, []);

  // Create loading overlay for a chunk
  const createChunkLoadingOverlay = useCallback(async (chunk) => {
    if (!modulesRef.current || !viewRef.current) return null;

    const { Graphic } = modulesRef.current;
    
    try {
      const overlay = new Graphic({
        geometry: {
          type: "polygon",
          rings: [[
            [chunk.extent.xmin, chunk.extent.ymin],
            [chunk.extent.xmax, chunk.extent.ymin],
            [chunk.extent.xmax, chunk.extent.ymax],
            [chunk.extent.xmin, chunk.extent.ymax],
            [chunk.extent.xmin, chunk.extent.ymin]
          ]],
          spatialReference: { wkid: 4326 }
        },
        symbol: {
          type: "simple-fill",
          color: [52, 152, 219, 0.2],
          outline: {
            color: [52, 152, 219, 0.8],
            width: 2,
            style: "dash"
          }
        }
      });

      // Add loading spinner in center
      const centerPoint = {
        type: "point",
        longitude: (chunk.extent.xmin + chunk.extent.xmax) / 2,
        latitude: (chunk.extent.ymin + chunk.extent.ymax) / 2,
        spatialReference: { wkid: 4326 }
      };

      const spinnerGraphic = new Graphic({
        geometry: centerPoint,
        symbol: {
          type: "simple-marker",
          color: [52, 152, 219, 0.9],
          size: 20,
          outline: {
            color: [255, 255, 255, 0.8],
            width: 2
          }
        }
      });

      viewRef.current.graphics.addMany([overlay, spinnerGraphic]);
      
      chunkManagerRef.current.loadingOverlays.set(chunk.id, [overlay, spinnerGraphic]);
      
      return [overlay, spinnerGraphic];
    } catch (err) {
      console.warn('Error creating loading overlay:', err);
      return null;
    }
  }, []);

  // Remove loading overlay for a chunk
  const removeChunkLoadingOverlay = useCallback((chunkId) => {
    if (!viewRef.current) return;

    const overlays = chunkManagerRef.current.loadingOverlays.get(chunkId);
    if (overlays) {
      viewRef.current.graphics.removeMany(overlays);
      chunkManagerRef.current.loadingOverlays.delete(chunkId);
    }
  }, []);

  // Load a single chunk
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
      setDataSource('cache');
      
      // Render cached parcels
      await renderParcels(cachedData, chunkId);
      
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
      setDataSource('api');

      // Create loading overlay
      await createChunkLoadingOverlay(chunk);

      // Fetch data from API
      const bbox = `${chunk.extent.xmin},${chunk.extent.ymin},${chunk.extent.xmax},${chunk.extent.ymax}`;
      const response = await apiClient.get(
        `/parcels/within_bbox/?bbox=${bbox}&limit=${MAX_FEATURES_PER_CHUNK}`,
        { signal: abortController.signal }
      );

      const data = Array.isArray(response.data) ? response.data : (response.data.results || []);
      const validParcels = data.filter(parcel => 
        parcel.geometry && parcel.latitude && parcel.longitude
      );

      console.log(`✅ Loaded ${validParcels.length} parcels for chunk ${chunkId}`);

      // Render parcels
      await renderParcels(validParcels, chunkId);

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
      setDataSource('error');
    } finally {
      // Cleanup
      chunkManager.loadingChunks.delete(chunkId);
      chunkManager.abortControllers.delete(chunkId);
      setLoadingChunks(new Set(chunkManager.loadingChunks));
      
      // Remove loading overlay
      removeChunkLoadingOverlay(chunkId);
    }
  }, [apiClient, createChunkLoadingOverlay, removeChunkLoadingOverlay]);

  // Render parcels for a chunk
  const renderParcels = useCallback(async (parcels, chunkId) => {
    if (!modulesRef.current || !parcelsLayerRef.current) return;

    const { Graphic } = modulesRef.current;
    const graphics = [];

    parcels.forEach((parcel, index) => {
      try {
        if (!parcel.geometry && !parcel.geometry_json) return;

        let geometryJson;
        if (parcel.geometry && typeof parcel.geometry === 'object') {
          geometryJson = parcel.geometry;
        } else if (parcel.geometry_json) {
          geometryJson = typeof parcel.geometry_json === 'object' 
            ? parcel.geometry_json 
            : JSON.parse(parcel.geometry_json);
        } else {
          return;
        }

        if (geometryJson.type === 'Polygon' && geometryJson.coordinates) {
          const graphic = new Graphic({
            geometry: {
              type: "polygon",
              rings: geometryJson.coordinates,
              spatialReference: { wkid: 4326 }
            },
            attributes: {
              object_id: parcel.object_id,
              floor_count: parcel.floor_count,
              area: parcel.area,
              perimeter: parcel.perimeter,
              landuse_type_name: parcel.landuse_type_name
            },
            symbol: {
              type: "simple-fill",
              color: selectedParcelId === parcel.object_id 
                ? [255, 120, 0, 0.3] 
                : [51, 136, 255, 0.1],
              outline: {
                color: selectedParcelId === parcel.object_id 
                  ? [255, 120, 0, 0.8] 
                  : [255, 255, 255, 0.4],
                width: selectedParcelId === parcel.object_id ? 3 : 0.5
              }
            }
          });

          graphics.push(graphic);
        }
      } catch (err) {
        console.warn(`Error processing parcel ${index} in chunk ${chunkId}:`, err);
      }
    });

    // Add graphics to layer
    if (graphics.length > 0) {
      parcelsLayerRef.current.addMany(graphics);
      chunkManagerRef.current.addGraphics(chunkId, graphics);
    }

    console.log(`🎨 Rendered ${graphics.length} parcels for chunk ${chunkId}`);
  }, [selectedParcelId]);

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
  const updateChunks = useCallback(async (extent, zoom) => {
    if (!extent || zoom < MIN_ZOOM_FOR_CHUNKS) {
      chunkManagerRef.current.clear();
      if (parcelsLayerRef.current) {
        parcelsLayerRef.current.removeAll();
      }
      setLoadingChunks(new Set());
      return;
    }

    const chunkManager = chunkManagerRef.current;
    
    // Generate new chunks for current viewport
    const newChunks = chunkManager.generateChunks(extent, zoom);
    
    // Clean up distant chunks
    const viewportCenter = {
      x: (extent.xmin + extent.xmax) / 2,
      y: (extent.ymin + extent.ymax) / 2
    };
    
    const cleanedCount = chunkManager.cleanupDistantChunks(viewportCenter);
    if (cleanedCount > 0) {
      console.log(`🧹 Cleaned up ${cleanedCount} distant chunks`);
      // Remove graphics for cleaned chunks
      if (parcelsLayerRef.current) {
        // In a real implementation, you'd track which graphics belong to which chunks
        // and remove only the distant ones
      }
    }

    // Add new chunks to loading queue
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

  // Initialize map
  useEffect(() => {
    const initMap = async () => {
      try {
        setLoading(true);
        console.log("🗺️ Initializing ArcGIS chunked map...");
        
        loadCss();
        const [Map, MapView, GraphicsLayer, Graphic, watchUtils] = await loadModules([
          'esri/Map',
          'esri/views/MapView',
          'esri/layers/GraphicsLayer',
          'esri/Graphic',
          'esri/core/watchUtils'
        ]);

        // Store modules for later use
        modulesRef.current = { Map, MapView, GraphicsLayer, Graphic, watchUtils };

        // Create parcels layer
        const parcelsLayer = new GraphicsLayer({ 
          title: "Parcels",
          listMode: "hide"
        });
        parcelsLayerRef.current = parcelsLayer;

        // Create map
        const map = new Map({
          basemap: basemapType,
          layers: [parcelsLayer]
        });

        // Create view
        const view = new MapView({
          container: "arcgis-map-view",
          map: map,
          center: DEFAULT_CENTER,
          zoom: DEFAULT_ZOOM,
          constraints: { 
            minZoom: MIN_ZOOM_FOR_CHUNKS, 
            maxZoom: 20 
          }
        });

        viewRef.current = view;

        // Wait for view to be ready
        await view.when();
        setMapReady(true);
        setLoading(false);

        console.log("🎯 ArcGIS map view ready, starting chunked loading...");

        // Set up extent change handler
        let extentChangeTimeout;
        watchUtils.watch(view, "extent", (newExtent) => {
          if (extentChangeTimeout) {
            clearTimeout(extentChangeTimeout);
          }
          
          extentChangeTimeout = setTimeout(() => {
            updateChunks(newExtent, view.zoom);
          }, 500);
        });

        // Set up zoom change handler
        watchUtils.watch(view, "zoom", (newZoom) => {
          console.log(`🔍 Zoom changed to ${newZoom}`);
        });

        // Initial load
        updateChunks(view.extent, view.zoom);

      } catch (error) {
        console.error("❌ Error initializing ArcGIS chunked map:", error);
        setLoading(false);
        setError(`Failed to initialize map: ${error.message}`);
      }
    };

    initMap();

    // Cleanup
    return () => {
      chunkManagerRef.current.clear();
      if (viewRef.current) {
        viewRef.current.destroy();
      }
    };
  }, [basemapType, updateChunks]);

  // Get current stats
  const stats = chunkManagerRef.current.getStats();

  return (
    <div className="chunked-map-loader">
      {showProgress && (
        <ArcGISChunkProgressIndicator 
          stats={stats}
          loadingChunks={loadingChunks}
          error={error}
          dataSource={dataSource}
        />
      )}

      <div className="map-container">
        <div id="arcgis-map-view" style={{ width: '100%', height: '100%' }}></div>
        
        {loading && (
          <div className="loading-overlay">
            <div className="loading-content">
              <div className="loading-spinner"></div>
              <p>Initializing ArcGIS Map...</p>
            </div>
          </div>
        )}
      </div>

      {showDebugInfo && mapReady && (
        <div className="debug-panel">
          <h4>ArcGIS Debug Information</h4>
          <div className="debug-stats">
            <div>Total Chunks: {stats.totalChunks}</div>
            <div>Loaded Chunks: {stats.loadedChunks}</div>
            <div>Loading Chunks: {stats.loadingChunks}</div>
            <div>Cached Chunks: {stats.cachedChunks}</div>
            <div>Pending Chunks: {stats.pendingChunks}</div>
            <div>Total Graphics: {stats.totalGraphics}</div>
            <div>Queue Length: {loadingQueueRef.current.length}</div>
            <div>Data Source: {dataSource}</div>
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
              if (parcelsLayerRef.current) {
                parcelsLayerRef.current.removeAll();
              }
              setLoadingChunks(new Set());
              if (viewRef.current) {
                updateChunks(viewRef.current.extent, viewRef.current.zoom);
              }
            }}>
              Force Refresh
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArcGISChunkedMapLoader;