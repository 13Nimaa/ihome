import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import '../style/MapWithNearestPoint.css';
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

// Custom hook for API calls with caching
const useApiCache = () => {
  const [cache, setCache] = useState(new Map());
  
  const getCachedData = useCallback((key) => {
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < 300000) { // 5 minutes cache
      return cached.data;
    }
    return null;
  }, [cache]);
  
  const setCachedData = useCallback((key, data) => {
    setCache(prev => new Map(prev).set(key, {
      data,
      timestamp: Date.now()
    }));
  }, []);
  
  return { getCachedData, setCachedData };
};

// Custom hook for debounced API calls
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
};

// Map bounds updater component
const MapBoundsUpdater = ({ onBoundsChange }) => {
  const map = useMap();
  
  useEffect(() => {
    const handleMoveEnd = () => {
      const bounds = map.getBounds();
      const bbox = [
        bounds.getWest(),
        bounds.getSouth(),
        bounds.getEast(),
        bounds.getNorth()
      ];
      onBoundsChange(bbox);
    };
    
    map.on('moveend', handleMoveEnd);
    
    // Initial bounds
    handleMoveEnd();
    
    return () => {
      map.off('moveend', handleMoveEnd);
    };
  }, [map, onBoundsChange]);
  
  return null;
};

// Optimized parcel layer component
const ParcelLayer = ({ parcels, selectedParcelId, onParcelClick }) => {
  const parcelStyle = useCallback((feature) => {
    const isSelected = feature.properties.object_id === selectedParcelId;
    return {
      fillColor: isSelected ? '#ff7800' : '#3388ff',
      weight: isSelected ? 3 : 1,
      opacity: 1,
      color: isSelected ? '#ff7800' : '#3388ff',
      dashArray: isSelected ? '5, 5' : '',
      fillOpacity: isSelected ? 0.7 : 0.2
    };
  }, [selectedParcelId]);
  
  const onEachFeature = useCallback((feature, layer) => {
    layer.on({
      click: () => {
        if (onParcelClick) {
          const id = feature.properties.id || feature.properties.object_id;
          onParcelClick(id);
        }
      },
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 3,
          color: '#666',
          dashArray: '',
          fillOpacity: 0.7
        });
        layer.bringToFront();
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle(parcelStyle(feature));
      }
    });
    
    // Popup content
    const props = feature.properties;
    const popupContent = `
      <div class="parcel-popup">
        <h4>Parcel ${props.id || props.object_id}</h4>
        <p><strong>Area:</strong> ${props.area ? Math.round(props.area).toLocaleString() : 'N/A'} m²</p>
        <p><strong>Floors:</strong> ${props.floor_count || 'N/A'}</p>
        <p><strong>Type:</strong> ${props.landuse_type_name_fa || props.landuse_type_name || 'N/A'}</p>
        ${props.neighborhood ? `<p><strong>Neighborhood:</strong> ${props.neighborhood}</p>` : ''}
        <button onclick=\"window.open('/parcel/${props.id || props.object_id}', '_blank')\">View Details</button>
      </div>
    `;
    layer.bindPopup(popupContent);
  }, [onParcelClick, parcelStyle]);
  
  const geoJsonData = useMemo(() => {
    if (!parcels || parcels.length === 0) return null;
    
    return {
      type: 'FeatureCollection',
      features: parcels.map(parcel => ({
        type: 'Feature',
        geometry: parcel.geometry,
        properties: {
          object_id: parcel.object_id,
          area: parcel.area,
          floor_count: parcel.floor_count,
          landuse_type_name: parcel.landuse_type_name,
          landuse_type_name_fa: parcel.landuse_type_name_fa,
          neighborhood: parcel.neighborhood
        }
      })).filter(feature => feature.geometry)
    };
  }, [parcels]);
  
  if (!geoJsonData) return null;
  
  return (
    <GeoJSON
      key={`parcels-${parcels.length}-${selectedParcelId}`}
      data={geoJsonData}
      style={parcelStyle}
      onEachFeature={onEachFeature}
    />
  );
};

// Facility markers component
const FacilityMarkers = ({ facilities, selectedFacilityType }) => {
  const facilityIcons = useMemo(() => ({
    park: L.divIcon({
      className: 'facility-marker park',
      html: '<i class=\"ri-tree-line\"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    }),
    hospital: L.divIcon({
      className: 'facility-marker hospital',
      html: '<i class=\"ri-hospital-line\"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    }),
    commercial: L.divIcon({
      className: 'facility-marker commercial',
      html: '<i class=\"ri-store-line\"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    }),
    education: L.divIcon({
      className: 'facility-marker education',
      html: '<i class=\"ri-school-line\"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    }),
    religious: L.divIcon({
      className: 'facility-marker religious',
      html: '<i class=\"ri-building-line\"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    })
  }), []);
  
  const filteredFacilities = useMemo(() => {
    if (!selectedFacilityType) return facilities;
    return facilities.filter(f => f.facility_type === selectedFacilityType);
  }, [facilities, selectedFacilityType]);
  
  return (
    <>
      {filteredFacilities.map(facility => (
        <Marker
          key={facility.id}
          position={[facility.latitude, facility.longitude]}
          icon={facilityIcons[facility.facility_type] || facilityIcons.commercial}
        >
          <Popup>
            <div className=\"facility-popup\">
              <h4>{facility.name_fa || facility.name}</h4>
              <p><strong>Type:</strong> {facility.facility_type_display}</p>
              {facility.address && <p><strong>Address:</strong> {facility.address}</p>}
              {facility.phone && <p><strong>Phone:</strong> {facility.phone}</p>}
              {facility.distance && (
                <p><strong>Distance:</strong> {facility.distance < 1000 ? 
                  `${Math.round(facility.distance)}m` : 
                  `${(facility.distance/1000).toFixed(1)}km`}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

// Main optimized map component
const OptimizedMapComponent = ({ 
  selectedParcelId, 
  onParcelSelect,
  showFacilities = true,
  facilityType = null,
  searchQuery = '',
  onMapReady = null
}) => {
  const [parcels, setParcels] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mapBounds, setMapBounds] = useState(null);
  const [dataSource, setDataSource] = useState('api');
  
  const { getCachedData, setCachedData } = useApiCache();
  const debouncedBounds = useDebounce(mapBounds, 500);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  
  // API client with error handling
  const apiClient = useMemo(() => {
    const client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    client.interceptors.response.use(
      response => response,
      error => {
        console.error('API Error:', error);
        if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout - please try again');
        }
        if (error.response?.status === 404) {
          throw new Error('API endpoint not found');
        }
        if (error.response?.status >= 500) {
          throw new Error('Server error - please try again later');
        }
        throw error;
      }
    );
    
    return client;
  }, []);
  
  // Load parcels with bbox filtering
  const loadParcels = useCallback(async (bbox = null) => {
    try {
      setLoading(true);
      setError(null);
      
      // Check cache first
      const cacheKey = bbox ? `parcels_${bbox.join('_')}` : 'parcels_all';
      const cachedData = getCachedData(cacheKey);
      
      if (cachedData) {
        setParcels(cachedData);
        setLoading(false);
        return;
      }
      
      let url = '/parcels/';
      const params = new URLSearchParams();
      
      if (bbox) {
        params.append('bbox', bbox.join(','));
        url += 'within_bbox/';
      }
      
      if (debouncedSearchQuery) {
        params.append('search', debouncedSearchQuery);
      }
      
      // Limit results for performance
      params.append('limit', '2000');
      
      const fullUrl = `${url}?${params.toString()}`;
      console.log('Loading parcels from:', fullUrl);
      
      const response = await apiClient.get(fullUrl);
      const data = Array.isArray(response.data) ? response.data : response.data.results || [];
      
      // Filter out parcels without geometry
      const validParcels = data.filter(parcel => parcel.geometry);
      
      setParcels(validParcels);
      setCachedData(cacheKey, validParcels);
      setDataSource('api');
      
      console.log(`Loaded ${validParcels.length} parcels from API`);
      
    } catch (err) {
      console.error('Error loading parcels:', err);
      setError(err.message);
      setDataSource('error');
      
      // Try to load from static file as fallback
      await loadStaticParcels();
    } finally {
      setLoading(false);
    }
  }, [apiClient, getCachedData, setCachedData, debouncedSearchQuery]);
  
  // Load static parcels as fallback
  const loadStaticParcels = useCallback(async () => {
    try {
      console.log('Loading static parcels as fallback...');
      
      const response = await fetch('/boj_21kh_FeaturesToJSON.geojson');
      if (!response.ok) {
        throw new Error(`Failed to load static file: ${response.status}`);
      }
      
      const geojsonData = await response.json();
      
      if (!geojsonData.features) {
        throw new Error('Invalid GeoJSON structure');
      }
      
      // Convert GeoJSON features to parcel format
      const staticParcels = geojsonData.features.map((feature, index) => ({
        id: feature.properties.OBJECTID || index,
        object_id: feature.properties.OBJECTID || index,
        geometry: feature.geometry,
        area: feature.properties.Shape_Area,
        floor_count: feature.properties.tdad_tbqe,
        perimeter: feature.properties.Shape_Length,
        landuse_type_name: 'Unknown',
        neighborhood: null
      })).filter(parcel => parcel.geometry);
      
      setParcels(staticParcels);
      setDataSource('static');
      
      console.log(`Loaded ${staticParcels.length} parcels from static file`);
      
    } catch (err) {
      console.error('Error loading static parcels:', err);
      setError('Failed to load map data');
    }
  }, []);
  
  // Load facilities
  const loadFacilities = useCallback(async (bbox = null) => {
    if (!showFacilities) return;
    
    try {
      const cacheKey = bbox ? `facilities_${bbox.join('_')}` : 'facilities_all';
      const cachedData = getCachedData(cacheKey);
      
      if (cachedData) {
        setFacilities(cachedData);
        return;
      }
      
      let url = '/facilities/';
      const params = new URLSearchParams();
      
      if (bbox) {
        params.append('bbox', bbox.join(','));
      }
      
      if (facilityType) {
        params.append('facility_type', facilityType);
      }
      
      params.append('limit', '500');
      
      const response = await apiClient.get(`${url}?${params.toString()}`);
      const data = Array.isArray(response.data) ? response.data : response.data.results || [];
      
      setFacilities(data);
      setCachedData(cacheKey, data);
      
      console.log(`Loaded ${data.length} facilities`);
      
    } catch (err) {
      console.error('Error loading facilities:', err);
      // Don't show error for facilities, just continue without them
    }
  }, [apiClient, getCachedData, setCachedData, showFacilities, facilityType]);
  
  // Handle map bounds change
  const handleBoundsChange = useCallback((bbox) => {
    setMapBounds(bbox);
  }, []);
  
  // Handle parcel click
  const handleParcelClick = useCallback((objectId) => {
    if (onParcelSelect) {
      onParcelSelect(objectId);
    }
  }, [onParcelSelect]);
  
  // Load data when bounds change
  useEffect(() => {
    if (debouncedBounds) {
      loadParcels(debouncedBounds);
      loadFacilities(debouncedBounds);
    }
  }, [debouncedBounds, loadParcels, loadFacilities]);
  
  // Initial load
  useEffect(() => {
    loadParcels();
    loadFacilities();
  }, []);
  
  // Search effect
  useEffect(() => {
    if (debouncedSearchQuery) {
      loadParcels(mapBounds);
    }
  }, [debouncedSearchQuery, loadParcels, mapBounds]);
  
  // Notify parent when map is ready
  useEffect(() => {
    if (!loading && onMapReady) {
      onMapReady({
        parcelsCount: parcels.length,
        facilitiesCount: facilities.length,
        dataSource
      });
    }
  }, [loading, parcels.length, facilities.length, dataSource, onMapReady]);
  
  return (
    <div className="optimized-map-container">
      {/* Status indicator */}
      <div className="map-status">
        {loading && (
          <div className="status-item loading">
            <i className="ri-loader-line rotating"></i>
            <span>Loading map data...</span>
          </div>
        )}
        
        {!loading && (
          <div className={`status-item ${dataSource}`}>
            <i className={dataSource === 'api' ? 'ri-cloud-line' : 
                         dataSource === 'static' ? 'ri-folder-line' : 'ri-error-warning-line'}></i>
            <span>
              {dataSource === 'api' && `${parcels.length} parcels from server`}
              {dataSource === 'static' && `${parcels.length} parcels from local file`}
              {dataSource === 'error' && 'Failed to load data'}
            </span>
          </div>
        )}
        
        {error && (
          <div className="status-item error">
            <i className="ri-error-warning-line"></i>
            <span>{error}</span>
          </div>
        )}
      </div>
      
      {/* Map */}
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ height: '500px', width: '100%' }}
        className="optimized-leaflet-map"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={20}
        />
        
        <MapBoundsUpdater onBoundsChange={handleBoundsChange} />
        
        {!loading && parcels.length > 0 && (
          <ParcelLayer
            parcels={parcels}
            selectedParcelId={selectedParcelId}
            onParcelClick={handleParcelClick}
          />
        )}
        
        {!loading && showFacilities && facilities.length > 0 && (
          <FacilityMarkers
            facilities={facilities}
            selectedFacilityType={facilityType}
          />
        )}
      </MapContainer>
      
      {/* Map legend */}
      <div className="map-legend">
        <h4>Legend</h4>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#3388ff' }}></div>
          <span>Parcels</span>
        </div>
        {selectedParcelId && (
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ff7800' }}></div>
            <span>Selected Parcel</span>
          </div>
        )}
        {showFacilities && (
          <div className="legend-item">
            <i className="ri-map-pin-line"></i>
            <span>Facilities</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OptimizedMapComponent;