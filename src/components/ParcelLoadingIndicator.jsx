import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

const ParcelLoadingIndicator = ({ 
  map, 
  parcel, 
  isVisible, 
  message = "Loading parcel data...",
  showBlur = true 
}) => {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!map || !parcel || !isVisible) {
      // Clean up any existing overlay
      if (overlayRef.current) {
        map.removeLayer(overlayRef.current);
        overlayRef.current = null;
      }
      return;
    }

    // Calculate parcel center from coordinates
    const coordinates = parcel.geometry?.coordinates?.[0];
    if (!coordinates || coordinates.length === 0) {
      console.warn('Parcel has no valid coordinates for loading indicator');
      return;
    }

    // Convert coordinates to LatLng bounds and find center
    const latLngs = coordinates.map(coord => [coord[1], coord[0]]);
    const bounds = L.latLngBounds(latLngs);
    const center = bounds.getCenter();

    // Create the loading indicator HTML
    const loadingHTML = `
      <div class="parcel-loading-content">
        <div class="parcel-loading-spinner">
          <div class="spinner-ring"></div>
        </div>
        <div class="parcel-loading-text">${message}</div>
      </div>
    `;

    // Create Leaflet DivIcon
    const loadingIcon = L.divIcon({
      html: loadingHTML,
      className: 'parcel-loading-marker',
      iconSize: [120, 80],
      iconAnchor: [60, 40]
    });

    // Add marker to map
    const marker = L.marker(center, { 
      icon: loadingIcon,
      interactive: false // Make it non-interactive
    }).addTo(map);
    
    overlayRef.current = marker;

    console.log(`📍 Loading indicator positioned at:`, center, `for parcel ${parcel.object_id}`);

    // Cleanup function
    return () => {
      if (overlayRef.current) {
        map.removeLayer(overlayRef.current);
        overlayRef.current = null;
      }
    };
  }, [map, parcel, isVisible, message, showBlur]);

  // This component doesn't render anything directly since we're using Leaflet's native overlay system
  return null;
};

export default ParcelLoadingIndicator;