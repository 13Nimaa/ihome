import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { MapContainer, TileLayer, GeoJSON, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import haversine from 'haversine-distance';
import '../style/OtherData.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DISTANCES = [50, 100, 200];

const SimpleMap = ({ parcelData }) => {
  const { id } = useParams();
  const [feature, setFeature] = useState(null);
  const [activityTypes, setActivityTypes] = useState([]);
  const [nuisanceParcels, setNuisanceParcels] = useState([]);
  const [selectedRadius, setSelectedRadius] = useState(50);
  const mapRef = useRef();
  const selectedLayerRef = useRef(null);
  const nuisancesLayerRef = useRef(null);
  const circleRef = useRef(null);

  const toGeoJSONFeature = (data) => {
    if (!data) return null;
    if (data.type === 'Feature' && data.geometry && data.properties) return data;

    const geometry = data.geometry || (data.latitude && data.longitude
      ? { type: 'Point', coordinates: [data.longitude, data.latitude] }
      : null);
    if (!geometry) return null;
    return {
      type: 'Feature',
      geometry,
      properties: data.properties || {
        landuse_name: data.landuse_name || 'نامشخص',
        activity_id: data.activity_id,
        object_id: data.object_id || data.OBJECTID || data.id,
        noe_lu: data.noe_lu
      }
    };
  };

  const getFeatureCoords = (feature) => {
    if (!feature) return null;
    const geojson = toGeoJSONFeature(feature);
    if (!geojson?.geometry) return null;
    const geom = geojson.geometry;
    if (geom.type === 'Point') return { lat: geom.coordinates[1], lng: geom.coordinates[0] };
    if (geom.type === 'Polygon') {
      const coords = geom.coordinates[0];
      const lats = coords.map(c => c[1]);
      const lngs = coords.map(c => c[0]);
      return { lat: lats.reduce((a, b) => a + b, 0) / lats.length, lng: lngs.reduce((a, b) => a + b, 0) / lngs.length };
    }
    return null;
  };

  const nuisanceStyle = { fillColor: '#ff0000', color: '#ff0000', weight: 1, fillOpacity: 0.5 };
  const circleStyle = { color: '#00bfff', fillColor: '#00bfff', fillOpacity: 0.09, weight: 1 };

  useEffect(() => {
    if (parcelData) setFeature(toGeoJSONFeature(parcelData));
    else {
      fetch(`https://hominex-backend.ir/api/parcels/${parseInt(id)}/`)
        .then(res => res.ok ? res.json() : Promise.reject(`Error: ${res.status}`))
        .then(data => setFeature(toGeoJSONFeature(data)))
        .catch(console.error);
    }
  }, [id, parcelData]);

  useEffect(() => {
    fetch('https://hominex-backend.ir/api/activity-types/')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setActivityTypes(data);
        else if (Array.isArray(data.results)) setActivityTypes(data.results);
        else if (Array.isArray(data.data)) setActivityTypes(data.data);
        else setActivityTypes([]);
      })
      .catch(console.error);
  }, []);

  const getActivityLabels = (activityIdRaw) => {
    if (!activityIdRaw) return ['نامشخص'];
    return String(activityIdRaw).split('_').map(id => activityTypes.find(a => String(a.activity_id) === id)?.label || id);
  };

  useEffect(() => {
    const fetchNuisanceParcels = async () => {
      const coords = getFeatureCoords(feature);
      if (!coords) return;
      try {
        const url = `https://hominex-backend.ir/api/parcels/?near=${coords.lng},${coords.lat},0.15&noe_lu=2,3&no_pagination=true`;
        const res = await fetch(url);
        const data = await res.json();
        const results = data.results || data;
        const currId = feature?.properties?.object_id || feature?.properties?.OBJECTID || feature?.properties?.id;

        const nuisances = results
          .filter(p => ['1', '2', '3', 1, 2, 3].includes(p.noe_lu ?? p.properties?.noe_lu) && p.object_id !== currId)
          .map(p => {
            const geojson = toGeoJSONFeature(p);
            const pCoords = getFeatureCoords(geojson);
            if (!pCoords) return null;
            const dist = haversine(coords, pCoords);
            const activity = getActivityLabels(p.activity_id || p.properties?.activity_id);
            return { ...geojson, dist, activityLabels: activity };
          })
          .filter(Boolean);

        setNuisanceParcels(nuisances);
      } catch (e) {
        setNuisanceParcels([]);
      }
    };
    if (feature && activityTypes.length > 0) fetchNuisanceParcels();
  }, [feature, activityTypes]);

  useEffect(() => {
    if (!mapRef.current || !feature) return;
    const map = mapRef.current;
    const coords = getFeatureCoords(feature);
    if (!coords) return;

    if (circleRef.current) circleRef.current.setRadius(selectedRadius);

    if (nuisancesLayerRef.current) map.removeLayer(nuisancesLayerRef.current);
    const filteredNuisances = nuisanceParcels.filter(p => p.dist <= selectedRadius);
    nuisancesLayerRef.current = L.geoJSON(filteredNuisances, {
      style: getParcelStyle,
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <b>${feature.properties.landuse_name || 'نامشخص'}</b><br/>
          فعالیت: ${feature.activityLabels.join('، ')}<br/>
          فاصله: ${Math.round(feature.dist)} متر
        `);
      }
    }).addTo(map);

    const metersPerDegree = 111139;
    const radiusInDegrees = selectedRadius / metersPerDegree;
    const bounds = L.latLngBounds(
      [coords.lat - radiusInDegrees, coords.lng - radiusInDegrees],
      [coords.lat + radiusInDegrees, coords.lng + radiusInDegrees]
    );
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [selectedRadius, nuisanceParcels, feature]);

  if (!feature || !getFeatureCoords(feature)) return null;
  const coords = getFeatureCoords(feature);

  const getParcelStyle = (parcel) => {
    const lu = parcel.noe_lu ?? parcel.properties?.noe_lu;
    switch (lu) {
      case 1: return { fillColor: '#81ff78', color: '#81ff78', weight: 1, fillOpacity: 0.5 }; // آبی برای lu=1
      case 2: return { fillColor: '#ff0000', color: '#ff0000', weight: 1, fillOpacity: 0.5 }; // قرمز برای lu=2
      case 3: return { fillColor: '#ffa500', color: '#ffa500', weight: 1, fillOpacity: 0.5 }; // نارنجی برای lu=3
      default: return { fillColor: '#dfe8e8', color: '#dfe8e8', weight: 1, fillOpacity: 0.5 };
    }
  };

  const selectedStyle = {
    fillColor: '#81ff78',
    color: '#dfe8e8',       // رنگ مرز
    weight: 2,              // ضخامت مرز
    fillOpacity: 0,         // داخل کاملاً شفاف
    dashArray: '5,5'        // خط‌چین
  };
  



  return (
    <div className="OtherData center_center">
      <div className="title">
        <h2>کاربری های نزدیک</h2>
      </div>
      <p>شما با انتخاب متراژ اندازه اطراف در قسمت تب های زیر میتوانید به صورت دقیق قطعات اطراف را مشاهده کنید و همچنین با کلیک بروی قطعات می توانید اطلاعاتی در باره آن قطعه کسب کنید.
        {/* <br />
        <span className='green'>زنگ سبز نشانه مفید بودن</span><br />
        <span className='oreng'>رنگ نارنجی نشانه ایجاد کمی مزاحمت</span><br />
        <span className='red'>رنگ قرمز نشانه مزاحمت کامل</span> */}
      </p>

      <div className="radius-tabs" style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', gap: '10px' }}>
        {DISTANCES.map(d => (
          <button
            key={d}
            className={`radius-tab ${selectedRadius === d ? 'active' : ''}`}
            onClick={() => setSelectedRadius(d)}
          >
            {d} متری
          </button>
        ))}
      </div>


      <MapContainer center={[coords.lat, coords.lng]} zoom={15} className='othermap' ref={mapRef}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> contributors'
        />
        <GeoJSON data={feature} style={selectedStyle} ref={selectedLayerRef} />
        {coords && <Circle center={[coords.lat, coords.lng]} radius={selectedRadius} ref={circleRef} pathOptions={circleStyle} />}
      </MapContainer>
    </div>
  );
};

export default SimpleMap;
