import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import useGeometryLoader from './OptimizedGeometryLoader';
import '../style/ImprovedMapComponent.css';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Configuration
const MAP_CONFIG = {
  DEFAULT_CENTER: [37.4722, 57.329],
  DEFAULT_ZOOM: 16,
  MIN_ZOOM: 10,
  MAX_ZOOM: 20,
  MIN_ZOOM_FOR_PARCELS: 14,
  TILE_LAYER: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }
};

// High-performance Canvas layer for rendering parcels
class CanvasParcelLayer {
  constructor(map, options = {}) {
    this.map = map;
    this.options = {
      fillColor: '#3388ff',
      fillOpacity: 0.2,
      strokeColor: '#3388ff',
      strokeWidth: 1,
      selectedFillColor: '#ff7800',
      selectedStrokeColor: '#ff7800',
      selectedStrokeWidth: 3,
      hoveredFillColor: '#666',
      hoveredStrokeColor: '#666',
      hoveredStrokeWidth: 2,
      ...options
    };
    
    this.parcels = [];
    this.selectedParcelId = null;
    this.hoveredParcelId = null;
    this.canvas = null;
    this.ctx = null;
    this.spatialIndex = new Map(); // Simple spatial index
    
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
    this.canvas.style.pointerEvents = 'auto'; // Enable mouse events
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
    // Map events
    this.map.on('viewreset', () => this.redraw());
    this.map.on('zoom', () => this.redraw());
    this.map.on('move', () => this.redraw());
    this.map.on('resize', () => {
      this.updateCanvasSize();
      this.redraw();
    });

    // Mouse events on canvas
    this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
    this.canvas.addEventListener('mousemove', (e) => this.handleCanvasMouseMove(e));
    this.canvas.addEventListener('mouseout', () => this.handleCanvasMouseOut());
  }

  handleCanvasClick(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const parcel = this.getParcelAtPoint(x, y);
    if (parcel) {
      this.setSelectedParcel(parcel.object_id);
      this.options.onParcelClick?.(parcel);
    }
  }

  handleCanvasMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const parcel = this.getParcelAtPoint(x, y);
    const newHoveredId = parcel ? parcel.object_id : null;
    
    if (newHoveredId !== this.hoveredParcelId) {
      this.setHoveredParcel(newHoveredId);
      this.canvas.style.cursor = parcel ? 'pointer' : 'default';
      
      if (parcel) {
        this.options.onParcelHover?.(parcel);
      }
    }
  }

  handleCanvasMouseOut() {
    this.setHoveredParcel(null);
    this.canvas.style.cursor = 'default';
  }

  getParcelAtPoint(x, y) {
    // Convert canvas coordinates to map coordinates
    const point = L.point(x, y);
    const latLng = this.map.containerPointToLatLng(point);
    
    // Simple point-in-polygon test for visible parcels
    for (const parcel of this.parcels) {
      if (this.isPointInParcel(latLng, parcel)) {
        return parcel;
      }
    }
    
    return null;
  }

  isPointInParcel(latLng, parcel) {
    if (!parcel.geometry || !parcel.geometry.coordinates) return false;
    
    try {
      const geometry = parcel.geometry;
      
      if (geometry.type === 'Polygon') {
        return this.pointInPolygon(latLng, geometry.coordinates[0]);
      } else if (geometry.type === 'MultiPolygon') {
        for (const polygon of geometry.coordinates) {
          if (this.pointInPolygon(latLng, polygon[0])) {
            return true;
          }
        }
      }
    } catch (error) {
      console.warn('Error in point-in-polygon test:', error);
    }
    
    return false;
  }

  pointInPolygon(point, polygon) {
    const x = point.lng;
    const y = point.lat;
    let inside = false;
    
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i][0];
      const yi = polygon[i][1];
      const xj = polygon[j][0];
      const yj = polygon[j][1];
      
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }
    
    return inside;
  }

  setParcels(parcels) {
    this.parcels = parcels;
    this.buildSpatialIndex();
    this.redraw();
  }

  buildSpatialIndex() {
    // Simple spatial index for performance
    this.spatialIndex.clear();
    
    this.parcels.forEach(parcel => {
      if (parcel.latitude && parcel.longitude) {
        const key = `${Math.floor(parcel.latitude * 100)}_${Math.floor(parcel.longitude * 100)}`;
        if (!this.spatialIndex.has(key)) {
          this.spatialIndex.set(key, []);
        }
        this.spatialIndex.get(key).push(parcel);
      }
    });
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
    
    const startTime = performance.now();
    
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Get map bounds for culling
    const bounds = this.map.getBounds();
    let renderedCount = 0;
    
    // Draw parcels
    this.parcels.forEach(parcel => {
      if (!parcel.geometry || !parcel.geometry.coordinates) return;
      
      // Simple bounds check for culling
      if (parcel.latitude && parcel.longitude) {
        if (parcel.latitude < bounds.getSouth() || parcel.latitude > bounds.getNorth() ||
            parcel.longitude < bounds.getWest() || parcel.longitude > bounds.getEast()) {
          return;
        }
      }
      
      this.drawParcel(parcel);
      renderedCount++;
    });
    
    const duration = performance.now() - startTime;
    console.log(`🎨 Rendered ${renderedCount} parcels in ${duration.toFixed(2)}ms`);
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
        this.ctx.strokeStyle = this.options.selectedStrokeColor;
        this.ctx.fillStyle = this.options.selectedFillColor + Math.floor(this.options.fillOpacity * 255).toString(16).padStart(2, '0');
        this.ctx.lineWidth = this.options.selectedStrokeWidth;
      } else if (isHovered) {
        this.ctx.strokeStyle = this.options.hoveredStrokeColor;
        this.ctx.fillStyle = this.options.hoveredFillColor + Math.floor(this.options.fillOpacity * 255).toString(16).padStart(2, '0');
        this.ctx.lineWidth = this.options.hoveredStrokeWidth;
      } else {
        this.ctx.strokeStyle = this.options.strokeColor;
        this.ctx.fillStyle = this.options.fillColor + Math.floor(this.options.fillOpacity * 255).toString(16).padStart(2, '0');
        this.ctx.lineWidth = this.options.strokeWidth;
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

// Loading overlay component
const LoadingOverlay = ({ isLoading, progress, message }) => {
  if (!isLoading) return null;
  
  return (
    <div className="map-loading-overlay">
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <div className="loading-text">{message || 'Loading map data...'}</div>
        {progress > 0 && (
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

// Status bar component
const StatusBar = ({ dataSource, parcelCount, zoom, stats, onRefresh, onClearCache }) => (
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
          {dataSource === 'api' && `${parcelCount} parcels from server`}
          {dataSource === 'cache' && `${parcelCount} parcels from cache`}
          {dataSource === 'static' && `${parcelCount} parcels from local file`}
          {dataSource === 'zoom-limited' && 'Zoom in to see parcels'}
          {dataSource === 'error' && 'Failed to load data'}
          {dataSource === 'none' && 'Ready'}
        </span>
      </div>
    </div>
    
    <div className="status-center">
      <span>Zoom: {zoom}</span>
      <span>Loaded: {stats.loaded}</span>
      <span>Cached: {stats.cached}</span>
      {stats.errors > 0 && <span className="error">Errors: {stats.errors}</span>}
    </div>
    
    <div className="status-right">
      <button onClick={onRefresh} className="status-button">
        <i className="ri-refresh-line"></i>
      </button>
      <button onClick={onClearCache} className="status-button">
        <i className="ri-delete-bin-line"></i>
      </button>
    </div>
  </div>
);

// Parcel info popup component
const ParcelInfoPopup = ({ parcel, onClose }) => {
  if (!parcel) return null;
  
  return (
    <div className="parcel-info-popup">
      <div className="popup-header">
        <h3>قطعه شماره {parcel.object_id}</h3>
        <button onClick={onClose} className="close-button">
          <i className="ri-close-line"></i>
        </button>
      </div>
      <div className="popup-content">
        <div className="info-row">
          <span className="label">تعداد طبقات:</span>
          <span className="value">{parcel.floor_count || parcel.properties?.tdad_tbqe || 'نامشخص'}</span>
        </div>
        <div className="info-row">
          <span className="label">مساحت:</span>
          <span className="value">
            {parcel.area ? `${Number(parcel.area).toLocaleString('fa-IR')} متر مربع` : 'نامشخص'}
          </span>
        </div>
        
        {parcel.properties && Object.keys(parcel.properties).length > 0 && (
          <div className="properties-section">
            <h4>سایر اطلاعات:</h4>
            <div className="properties-list">
              {Object.entries(parcel.properties).slice(0, 5).map(([key, value]) => (
                <div key={key} className="property-item">
                  <span className="property-key">{key}:</span>
                  <span className="property-value">{String(value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="popup-actions">
          <button 
            onClick={() => window.open(`/parcel/${parcel.id || parcel.object_id}`, '_blank')}
            className="action-button primary"
          >
            <i className="ri-external-link-line"></i>
            مشاهده جزئیات
          </button>
        </div>
      </div>
    </div>
  );
};

// Main improved map component
const ImprovedMapComponent = ({ 
  selectedParcelId, 
  onParcelSelect,
  onMapReady,
  showLoadingDetails = false,
  loadingStrategy = 'viewport' // 'viewport' | 'all'
}) => {
  // State
  const [mapBounds, setMapBounds] = useState(null);
  const [zoom, setZoom] = useState(MAP_CONFIG.DEFAULT_ZOOM);
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [showParcelInfo, setShowParcelInfo] = useState(false);
  
  // Refs
  const mapRef = useRef(null);
  const canvasLayerRef = useRef(null);
  
  // Geometry loader hook
  const {
    data: parcels,
    loading,
    error,
    dataSource,
    progress,
    stats,
    loadData,
    clearCache
  } = useGeometryLoader({
    autoLoad: loadingStrategy === 'all',
    loadingStrategy,
    onDataLoaded: (data, source) => {
      console.log(`✅ Loaded ${data.length} parcels from ${source}`);
      onMapReady?.({ loaded: data.length, source });
    },
    onError: (error) => {
      console.error('❌ Failed to load geometry data:', error);
    }
  });

  // Handle bounds change
  const handleBoundsChange = useCallback((bounds) => {
    setMapBounds(bounds);
  }, []);

  // Handle zoom change
  const handleZoomChange = useCallback((newZoom) => {
    setZoom(newZoom);
  }, []);

  // Load data when bounds change (for viewport strategy)
  useEffect(() => {
    if (loadingStrategy === 'viewport' && mapBounds && zoom >= MAP_CONFIG.MIN_ZOOM_FOR_PARCELS) {
      loadData(mapBounds, zoom);
    }
  }, [mapBounds, zoom, loadingStrategy, loadData]);

  // Handle map ready
  const handleMapReady = useCallback((map) => {
    mapRef.current = map;
    
    // Initialize canvas layer
    if (canvasLayerRef.current) {
      canvasLayerRef.current.destroy();
    }
    
    canvasLayerRef.current = new CanvasParcelLayer(map, {
      onParcelClick: (parcel) => {
        setSelectedParcel(parcel);
        setShowParcelInfo(true);
        onParcelSelect?.(parcel.object_id);
      },
      onParcelHover: (parcel) => {
        // Handle hover if needed
      }
    });
    
    console.log('🗺️ Map initialized with canvas layer');
  }, [onParcelSelect]);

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
      if (canvasLayerRef.current) {
        canvasLayerRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="improved-map-component">
      <LoadingOverlay 
        isLoading={loading} 
        progress={progress}
        message="در حال بارگذاری اطلاعات نقشه..."
      />
      
      <StatusBar 
        dataSource={dataSource}
        parcelCount={parcels.length}
        zoom={zoom}
        stats={stats}
        onRefresh={() => loadData(mapBounds, zoom, true)}
        onClearCache={clearCache}
      />
      
      {error && (
        <div className="error-banner">
          <i className="ri-error-warning-line"></i>
          <span>{error}</span>
          <button onClick={() => loadData(mapBounds, zoom, true)}>
            <i className="ri-refresh-line"></i> تلاش مجدد
          </button>
        </div>
      )}
      
      <MapContainer
        center={MAP_CONFIG.DEFAULT_CENTER}
        zoom={MAP_CONFIG.DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
        className="improved-map-container"
        whenCreated={handleMapReady}
        preferCanvas={true}
        zoomControl={false}
        minZoom={MAP_CONFIG.MIN_ZOOM}
        maxZoom={MAP_CONFIG.MAX_ZOOM}
      >
        <TileLayer
          url={MAP_CONFIG.TILE_LAYER.url}
          attribution={MAP_CONFIG.TILE_LAYER.attribution}
          maxZoom={MAP_CONFIG.MAX_ZOOM}
          keepBuffer={4}
          updateWhenIdle={true}
          updateWhenZooming={false}
        />
        
        <MapBoundsTracker 
          onBoundsChange={handleBoundsChange}
          onZoomChange={handleZoomChange}
        />
      </MapContainer>
      
      {showParcelInfo && selectedParcel && (
        <ParcelInfoPopup 
          parcel={selectedParcel}
          onClose={() => {
            setShowParcelInfo(false);
            setSelectedParcel(null);
          }}
        />
      )}
      
      {showLoadingDetails && (
        <div className="debug-panel">
          <h4>اطلاعات عملکرد</h4>
          <div className="debug-stats">
            <div>منبع داده: {dataSource}</div>
            <div>تعداد قطعات: {parcels.length}</div>
            <div>زوم فعلی: {zoom}</div>
            <div>حداقل زوم برای نمایش: {MAP_CONFIG.MIN_ZOOM_FOR_PARCELS}</div>
            <div>آمار کش: {JSON.stringify(stats)}</div>
          </div>
          
          <div className="debug-actions">
            <button onClick={clearCache}>
              <i className="ri-delete-bin-line"></i> پاک کردن کش
            </button>
            <button onClick={() => loadData(mapBounds, zoom, true)}>
              <i className="ri-refresh-line"></i> بارگذاری مجدد
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImprovedMapComponent;