import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import '../style/NearestLocations.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom icons for different facility types
const createCustomIcon = (color, icon) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        color: white;
        font-size: 14px;
      ">
        ${icon}
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
};

const facilityIcons = {
  park: createCustomIcon('#4CAF50', '🌳'),
  hospital: createCustomIcon('#F44336', '🏥'),
  commercial: createCustomIcon('#FF9800', '🏪'),
  education: createCustomIcon('#2196F3', '🎓'),
  religious: createCustomIcon('#9C27B0', '🕌')
};

const propertyIcon = createCustomIcon('#E91E63', '🏠');

const NearestLocations = ({ parcelData }) => {
  const [nearestLocations, setNearestLocations] = useState({});
  const [routes, setRoutes] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [mapCenter, setMapCenter] = useState([37.4722, 57.329]);
  const [mapZoom, setMapZoom] = useState(15);

  // Facility types configuration
  const facilityTypes = {
    park: { name: 'فضای سبز', icon: '🌳', color: '#4CAF50' },
    hospital: { name: 'مراکز درمانی', icon: '🏥', color: '#F44336' },
    commercial: { name: 'مراکز تجاری', icon: '🏪', color: '#FF9800' },
    education: { name: 'مراکز آموزشی', icon: '🎓', color: '#2196F3' },
    religious: { name: 'مساجد', icon: '🕌', color: '#9C27B0' }
  };

  useEffect(() => {
    if (parcelData && parcelData.latitude && parcelData.longitude) {
      setMapCenter([parcelData.latitude, parcelData.longitude]);
      fetchNearestLocations();
    }
  }, [parcelData]);

  const fetchNearestLocations = async () => {
    if (!parcelData || !parcelData.latitude || !parcelData.longitude) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const results = {};
    const routeResults = {};

    try {
      // Fetch nearest locations for each facility type
      for (const [type, config] of Object.entries(facilityTypes)) {
        try {
          const response = await fetch(
            `http://127.0.0.1:8000/api/facilities/closest/?lat=${parcelData.latitude}&lon=${parcelData.longitude}&type=${type}&max_distance=5.0`
          );
          
          if (response.ok) {
            const facilities = await response.json();
            if (facilities.length > 0) {
              const nearest = facilities[0]; // Get the closest one
              results[type] = nearest;
              
              // Calculate route for this facility
              const route = await calculateRoute(
                [parcelData.longitude, parcelData.latitude],
                [nearest.longitude, nearest.latitude]
              );
              
              if (route) {
                routeResults[type] = route;
              }
            }
          }
        } catch (error) {
          // Error fetching facilities - continue silently
        }
      }

      setNearestLocations(results);
      setRoutes(routeResults);
    } catch (error) {
      // Error fetching nearest locations - continue silently
    } finally {
      setLoading(false);
    }
  };

  const calculateRoute = async (start, end) => {
    try {
      // Using OpenRouteService API (free alternative to Google/Mapbox)
      // You can replace this with your preferred routing service
      const response = await fetch(
        `https://api.openrouteservice.org/v2/directions/driving-car?api_key=YOUR_API_KEY&start=${start[0]},${start[1]}&end=${end[0]},${end[1]}`
      );
      
      if (response.ok) {
        const data = await response.json();
        const route = data.features[0];
        
        return {
          coordinates: route.geometry.coordinates.map(coord => [coord[1], coord[0]]), // Flip for Leaflet
          distance: route.properties.segments[0].distance,
          duration: route.properties.segments[0].duration
        };
      } else {
        // Fallback: simple straight line with estimated time
        return calculateStraightLineRoute(start, end);
      }
    } catch (error) {
      // Fallback: simple straight line with estimated time
      return calculateStraightLineRoute(start, end);
    }
  };

  const calculateStraightLineRoute = (start, end) => {
    // Simple straight line fallback
    const startLatLng = [start[1], start[0]];
    const endLatLng = [end[1], end[0]];
    
    // Calculate distance using Haversine formula
    const distance = calculateDistance(start[1], start[0], end[1], end[0]);
    
    // Estimate driving time (assuming average city speed of 30 km/h)
    const duration = (distance / 30) * 3600; // seconds
    
    return {
      coordinates: [startLatLng, endLatLng],
      distance: distance * 1000, // convert to meters
      duration: duration
    };
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const formatDuration = (seconds) => {
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) {
      return `${minutes} دقیقه`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours} ساعت و ${remainingMinutes} دقیقه`;
    }
  };

  const formatDistance = (meters) => {
    if (meters < 1000) {
      return `${Math.round(meters)} متر`;
    } else {
      return `${(meters / 1000).toFixed(1)} کیلومتر`;
    }
  };

  const handleRouteClick = (type) => {
    setSelectedRoute(selectedRoute === type ? null : type);
  };

  if (loading) {
    return (
      <div className="tahlil center_center">
        <h2 className="title">نزدیک‌ترین مکان‌ها</h2>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>در حال محاسبه مسیرها...</p>
        </div>
      </div>
    );
  }

  if (!parcelData || !parcelData.latitude || !parcelData.longitude) {
    return (
      <div className="tahlil center_center">
        <h2 className="title">نزدیک‌ترین مکان‌ها</h2>
        <div className="error-message">
          <p>موقعیت ملک مشخص نیست</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tahlil center_center">
      <h2 className="title">نزدیک‌ترین مکان‌ها</h2>
      
      {/* Results Grid */}
      <div className="nearest-locations-grid">
        {Object.entries(facilityTypes).map(([type, config]) => {
          const location = nearestLocations[type];
          const route = routes[type];
          
          return (
            <div 
              key={type} 
              className={`location-card ${selectedRoute === type ? 'selected' : ''} ${!location ? 'no-data' : ''}`}
              onClick={() => location && handleRouteClick(type)}
            >
              <div className="location-header">
                <span className="location-icon" style={{ color: config.color }}>
                  {config.icon}
                </span>
                <h3>{config.name}</h3>
              </div>
              
              {location ? (
                <div className="location-info">
                  <p className="location-name">{location.name || 'نام مشخص نشده'}</p>
                  {route && (
                    <div className="route-info">
                      <div className="route-stat">
                        <span className="route-icon">📍</span>
                        <span>{formatDistance(route.distance)}</span>
                      </div>
                      <div className="route-stat">
                        <span className="route-icon">⏱️</span>
                        <span>{formatDuration(route.duration)}</span>
                      </div>
                    </div>
                  )}
                  <button className="route-button">
                    {selectedRoute === type ? 'مخفی کردن مسیر' : 'نمایش مسیر'}
                  </button>
                </div>
              ) : (
                <div className="no-location">
                  <p>موردی در نزدیکی یافت نشد</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Map */}
      <div className="map-container">
        <MapContainer 
          center={mapCenter} 
          zoom={mapZoom} 
          style={{ height: '400px', width: '100%' }}
          className="nearest-locations-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Property marker */}
          <Marker 
            position={[parcelData.latitude, parcelData.longitude]} 
            icon={propertyIcon}
          >
            <Popup>
              <div className="popup-content">
                <h4>ملک شما</h4>
                <p>قطعه شماره {parcelData.object_id}</p>
              </div>
            </Popup>
          </Marker>
          
          {/* Facility markers */}
          {Object.entries(nearestLocations).map(([type, location]) => (
            <Marker 
              key={type}
              position={[location.latitude, location.longitude]} 
              icon={facilityIcons[type]}
            >
              <Popup>
                <div className="popup-content">
                  <h4>{facilityTypes[type].name}</h4>
                  <p>{location.name || 'نام مشخص نشده'}</p>
                  {routes[type] && (
                    <div className="popup-route-info">
                      <p>📍 {formatDistance(routes[type].distance)}</p>
                      <p>⏱️ {formatDuration(routes[type].duration)}</p>
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
          
          {/* Selected route */}
          {selectedRoute && routes[selectedRoute] && (
            <Polyline 
              positions={routes[selectedRoute].coordinates}
              color={facilityTypes[selectedRoute].color}
              weight={4}
              opacity={0.8}
            />
          )}
        </MapContainer>
      </div>
      
      {/* Route Instructions */}
      {selectedRoute && routes[selectedRoute] && (
        <div className="route-instructions">
          <h3>
            مسیر به {facilityTypes[selectedRoute].name}
            <span className="route-icon" style={{ color: facilityTypes[selectedRoute].color }}>
              {facilityTypes[selectedRoute].icon}
            </span>
          </h3>
          <div className="route-summary">
            <div className="route-summary-item">
              <span className="summary-label">مسافت:</span>
              <span className="summary-value">{formatDistance(routes[selectedRoute].distance)}</span>
            </div>
            <div className="route-summary-item">
              <span className="summary-label">زمان تقریبی:</span>
              <span className="summary-value">{formatDuration(routes[selectedRoute].duration)}</span>
            </div>
          </div>
          <p className="route-note">
            💡 زمان محاسبه شده بر اساس شرایط عادی ترافیک است و ممکن است متفاوت باشد.
          </p>
        </div>
      )}
    </div>
  );
};

export default NearestLocations;