import React, { useState, useEffect, useMemo, useCallback, memo } from "react";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, Polyline, useMap } from "react-leaflet";
import * as turf from "@turf/turf";
import L from "leaflet";
import { Mosaic, ThreeDot, Riple} from "react-loading-indicators";
import "../style/MapWithNearestPoint.css";
import "leaflet/dist/leaflet.css";

const locationIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [24, 24],
  iconAnchor: [12, 24],
});

const tabConfigs = {
  "فضای سبز": { landuseId: 19, color: "green" },
  "بیمارستان": { activityId: 1706, color: "darkred" },
  "درمانگاه": { activityId: 1702, color: "red" },
  "داروخانه": { activityId: 1571, color: "crimson" },
  "نانوایی": { activityId: 1503, color: "orange" },
  "میوه فروشی": { activityId: 1502, color: "darkorange" },
  "سوپر مارکت": { activityId: 1501, color: "gold" },
  "خدمات محلی": { landuseId: 15, color: "orange" },
  "آموزشی": { landuseId: 13, color: "blue" },
  "مهد کودک": { activityId: 1301, color: "blue" },
  "پیش دبیتانی": { activityId: 1302, color: "blue" },
  "دبستان پسرانه": { activityId: 1303, color: "blue" },
  "دبستان دخترانه": { activityId: 1304, color: "blue" },
  "متوسطه اول پسرانه": { activityId: 1305, color: "blue" },
  "متوسطه اول دخترانه": { activityId: 1306, color: "blue" },
  "متوسطه دوم پسرانه": { activityId: 1307, color: "blue" },
  "متوسطه دوم دخترانه": { activityId: 1308, color: "blue" },
  "هنرستان پسرانه": { activityId: 1309, color: "blue" },
  "هنرستان دخترانه": { activityId: 1310, color: "blue" },
  "": { activityId: 1301, color: "blue" },
  "": { activityId: 1301, color: "blue" },
  "مسجد": { landuseId: 20, color: "purple" },
};

const categories = [
  {
    label: "درمانی",
    children: ["بیمارستان", "درمانگاه", "داروخانه"]
  },
  {
    label: "خدمات محلی",
    children: ["نانوایی", "میوه فروشی", "سوپر مارکت"]
  },
  {
    label: "آموزشی",
    children: [
      "مهد کودک",
      // "پیش دبستانی",
      "دبستان پسرانه",
      "دبستان دخترانه",
      "متوسطه اول پسرانه",
      "متوسطه اول دخترانه",
      "متوسطه دوم پسرانه",
      "متوسطه دوم دخترانه",
      "هنرستان پسرانه",
      "هنرستان دخترانه"
    ]
  },
  { label: "فضای سبز" },
  { label: "مسجد" },
];

const MapFitBounds = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (points && points.length === 2) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, {
        padding: [80, 80],
        animate: true,
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  }, [points, map]);

  return null;
};

const MapWithNearestPoint = ({ parcelData }) => {
  const { id } = useParams();
  const selectedFeatureId = parseInt(id);

  const [selectedTab, setSelectedTab] = useState("فضای سبز");
  const [geojsonData, setGeojsonData] = useState(null);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [nearestFeature, setNearestFeature] = useState(null);
  const [center, setCenter] = useState(null);
  const [selectedCentroidCoords, setSelectedCentroidCoords] = useState(null);
  const [nearestFeatureCentroidCoords, setNearestFeatureCentroidCoords] = useState(null);
  const [streetPathCoords, setStreetPathCoords] = useState(null);
  const [distance, setDistance] = useState(null);
  const [walkingTime, setWalkingTime] = useState(null);
  const [drivingTime, setDrivingTime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState("در حال بارگذاری نقشه...");
  const [routeDetails, setRouteDetails] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activityTypes, setActivityTypes] = useState([]);
  const [searchTrigger, setSearchTrigger] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [walkingDistance, setWalkingDistance] = useState(null)

  const OSRM_BASE_URL = "https://router.project-osrm.org/route/v1";

  const calculateRouteOSRM = useCallback(async (startCoords, endCoords, profile = "driving") => {
    try {
      const url = `${OSRM_BASE_URL}/${profile}/${startCoords[1]},${startCoords[0]};${endCoords[1]},${endCoords[0]}?overview=full&geometries=geojson`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("OSRM route fetch failed");

      const data = await response.json();
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        const coordinates = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);
        return {
          coordinates,
          distance: route.distance,
          duration: route.duration,
          profile
        };
      }
      return null;
    } catch (err) {
      console.error("OSRM error:", err);
      return null;
    }
  }, []);

  const calculateBothRoutes = useCallback(async (startCoords, endCoords) => {
    const results = {
      driving: null,
      walking: null,
      error: null
    };

    try {
      const [drivingOSRM, walkingOSRM] = await Promise.all([
        calculateRouteOSRM(startCoords, endCoords, "driving"),
        calculateRouteOSRM(startCoords, endCoords, "walking")
      ]);

      results.driving = drivingOSRM;
      results.walking = walkingOSRM;

      return results;
    } catch (err) {
      results.error = err.message;
      return results;
    }
  }, [calculateRouteOSRM]);


  function flattenRings(geometry) {
    if (!geometry || !geometry.type || !geometry.coordinates) return geometry;
    if (geometry.type === 'Polygon') {
      if (Array.isArray(geometry.coordinates) && Array.isArray(geometry.coordinates[0]) && typeof geometry.coordinates[0][0] === 'number') {
        return { ...geometry, coordinates: [geometry.coordinates] };
      }
      return geometry;
    }
    if (geometry.type === 'MultiPolygon') {
      if (
        Array.isArray(geometry.coordinates) &&
        Array.isArray(geometry.coordinates[0]) &&
        Array.isArray(geometry.coordinates[0][0]) &&
        typeof geometry.coordinates[0][0][0] === 'number'
      ) {
        return { type: 'Polygon', coordinates: geometry.coordinates };
      }
      return geometry;
    }
    return geometry;
  }

  const mapFeatureProperties = (item) => {
    let geometry = item.geometry;
    if (!geometry && item.geometry_json) {
      try { geometry = JSON.parse(item.geometry_json); } catch { geometry = null; }
    }
    geometry = flattenRings(geometry);
    const props = {
      ...(item.properties || item),
      OBJECTID: (item.properties && (item.properties.OBJECTID ?? item.properties.object_id)) ?? item.object_id ?? item.OBJECTID ?? item.id,
      Landuse_id: (item.properties && (item.properties.Landuse_id ?? item.properties.landuse_id)) ?? item.Landuse_id ?? item.landuse_id,
    };
    return {
      type: "Feature",
      geometry: geometry,
      properties: props,
    };
  };

  const loadParcels = useCallback(async () => {
    setLoading(true);
    setError(null);
    setLoadingProgress(0);
    setLoadingMessage("در حال راه‌اندازی نقشه...");

    try {
      setLoadingProgress(10);
      setLoadingMessage("دریافت قطعات از سرور...");

      let allFeatures = [];
      let page = 1;
      let hasMore = true;
      const pageSize = 5000;

      while (hasMore) {
        const pageUrl = `https://hominex-backend.ir/api/parcels-geojson/?page=${page}&page_size=${pageSize}`;
        setLoadingProgress(10 + (page * 5));
        setLoadingMessage(`دریافت صفحه ${page} از سرور...`);

        const res = await fetch(pageUrl, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          mode: 'cors',
          credentials: 'omit',
        });

        if (!res.ok) throw new Error(`Failed to load parcels from API: ${res.status}`);
        const data = await res.json();

        if (data.features && data.features.length > 0) {
          allFeatures.push(...data.features);

          if (data.pagination && data.pagination.has_next) {
            page++;
          } else {
            hasMore = false;
          }
        } else {
          hasMore = false;
        }
      }

      if (!allFeatures.length) throw new Error("API returned 0 features");

      setLoadingProgress(60);
      setLoadingMessage(`مجموع ${allFeatures.length} قطعه بارگذاری شد`);

      window.__PARCELS_FEATURES__ = allFeatures;
      window.__PARCELS_FEATURE_COLLECTION__ = { type: "FeatureCollection", features: allFeatures };

      setLoadingProgress(80);
      setLoadingMessage("آماده‌سازی داده‌ها برای نمایش...");

      await new Promise(resolve => setTimeout(resolve, 500));

      setLoadingProgress(100);
      setLoadingMessage("نقشه آماده است!");

      setTimeout(() => {
        setGeojsonData({ type: "FeatureCollection", features: allFeatures });
        setLoading(false);
      }, 800);

    } catch (err) {
      setError("خطا در بارگذاری داده‌های قطعات از API: " + err.message);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (window && window.__PARCELS_FEATURES__ && Array.isArray(window.__PARCELS_FEATURES__)) {
      setGeojsonData({ type: "FeatureCollection", features: window.__PARCELS_FEATURES__ });
      setLoading(false);
      return;
    }

    loadParcels();
  }, [loadParcels]);

  useEffect(() => {
    if (!geojsonData || !geojsonData.features || loading) {
      return;
    }
    const features = geojsonData.features;

    const selected = features.find(f => {
      const featureId = Number(f.properties.OBJECTID ?? f.properties.object_id);
      return featureId === Number(selectedFeatureId);
    });

    if (!selected) {
      return;
    }
    setSelectedFeature(selected);

    if (selected) {
      try {
        const selectedCentroid = turf.centroid(selected);
        const [lngSelected, latSelected] = selectedCentroid.geometry.coordinates;
        const selectedCoords = [latSelected, lngSelected];

        setSelectedCentroidCoords(selectedCoords);
        setCenter(selectedCoords);
      } catch (err) {
        return;
      }
    }

    try {
      const currentTabConfig = tabConfigs[selectedTab];
      let candidates;

      if (currentTabConfig.activityId) {
        candidates = features.filter(f => {
          const activityId = f.properties.activity_id;
          if (!activityId) return false;

          const activityIds = String(activityId).split('_').map(id => id.trim());
          const featureId = Number(f.properties.OBJECTID ?? f.properties.object_id);
          const isMatch = activityIds.includes(String(currentTabConfig.activityId)) && featureId !== selectedFeatureId;
          return isMatch;
        });
      } else {
        const { landuseId } = currentTabConfig;

        candidates = features.filter(f => {
          const featureId = Number(f.properties.OBJECTID ?? f.properties.object_id);
          const featureLanduseId = Number(f.properties.Landuse_id ?? f.properties.landuse_id);
          const isMatch = featureLanduseId === landuseId && featureId !== selectedFeatureId;
          return isMatch;
        });
      }

      if (candidates.length > 0) {
        let nearest = null;
        let minDist = Infinity;

        const maxCandidates = 1000;
        const limitedCandidates = candidates.slice(0, maxCandidates);

        limitedCandidates.forEach(c => {
          const centroid = turf.centroid(c);
          const selectedCentroid = turf.centroid(selected);
          const dist = turf.distance(selectedCentroid, centroid, { units: "kilometers" });

          if (dist < minDist) {
            minDist = dist;
            nearest = c;
          }
        });

        if (nearest) {
          setNearestFeature(nearest);

          const centroid = turf.centroid(nearest);
          const [lng, lat] = centroid.geometry.coordinates;
          setNearestFeatureCentroidCoords([lat, lng]);

          const distanceInMeters = minDist * 1000;
          setDistance(distanceInMeters);

          const walkingTimeMinutes = Math.round((minDist / 5) * 60);
          setWalkingTime(walkingTimeMinutes);



          const drivingTimeMinutes = Math.round((minDist / 30) * 60);
          setDrivingTime(drivingTimeMinutes);
        }
      } else {
        setNearestFeature(null);
        setNearestFeatureCentroidCoords(null);
        setDistance(null);
        setWalkingTime(null);
        setDrivingTime(null);
      }
    } catch (err) {
    }
  }, [geojsonData, selectedFeatureId, selectedTab, loading, searchTrigger]);

  useEffect(() => {
    if (selectedTab) {
      setNearestFeature(null);
      setNearestFeatureCentroidCoords(null);
      setDistance(null);
      setWalkingTime(null);
      setDrivingTime(null);
      setStreetPathCoords(null);
      setRouteDetails(null);
      setRouteLoading(false);
      setRouteError(null);

      setSearchTrigger(prev => prev + 1);
    }
  }, [selectedTab]);

  useEffect(() => {
    if (!selectedCentroidCoords || !nearestFeatureCentroidCoords) {
      setStreetPathCoords(null);
      setRouteDetails(null);
      return;
    }

    setStreetPathCoords([selectedCentroidCoords, nearestFeatureCentroidCoords]);

    calculateRoutes();

  }, [selectedCentroidCoords, nearestFeatureCentroidCoords, selectedTab]);

  const calculateRoutes = useCallback(async () => {
    if (!selectedCentroidCoords || !nearestFeatureCentroidCoords) return;

    setRouteLoading(true);
    setRouteError(null);

    try {
      const routes = await calculateBothRoutes(selectedCentroidCoords, nearestFeatureCentroidCoords);

      if (routes.error) {
        setRouteError(routes.error);
        return;
      }

      if (routes.driving) {
        setStreetPathCoords(routes.driving.coordinates);
      } else if (routes.walking) {
        setStreetPathCoords(routes.walking.coordinates);
      }

      setRouteDetails({
        driving: routes.driving
          ? {
            distance: routes.driving.distance,
            duration: Math.round(routes.driving.duration / 60),
            distanceText: routes.driving.distance < 1000
              ? `${Math.round(routes.driving.distance)} متر`
              : `${(routes.driving.distance / 1000).toFixed(1)} کیلومتر`,
            durationText: routes.driving.duration < 3600
              ? `${Math.round(routes.driving.duration / 60)} دقیقه`
              : `${Math.floor(routes.driving.duration / 3600)} ساعت و ${Math.round((routes.driving.duration % 3600) / 60)} دقیقه`,
          }
          : null,
        walking: routes.walking
          ? {
            distance: routes.walking.distance,
            duration: Math.round(routes.walking.duration / 60),
            distanceText: routes.walking.distance < 1000
              ? `${Math.round(routes.walking.distance)} متر`
              : `${(routes.walking.distance / 1000).toFixed(1)} کیلومتر`,
            durationText: routes.walking.duration < 3600
              ? `${Math.round(routes.walking.duration / 60)} دقیقه`
              : `${Math.floor(routes.walking.duration / 3600)} ساعت و ${Math.round((routes.walking.duration % 3600) / 60)} دقیقه`,
          }
          : null,
      });

      // تنظیم مسافت پیاده‌روی
      if (routes.walking) {
        setWalkingDistance(Math.round(routes.walking.distance)); // مقدار مسافت پیاده‌روی در متر
      } else {
        setWalkingDistance(null); // در صورت عدم وجود مسیر پیاده‌روی
      }

    } catch (error) {
      setRouteError("خطا در محاسبه مسیر");
    } finally {
      setRouteLoading(false);
    }
  }, [selectedCentroidCoords, nearestFeatureCentroidCoords, calculateBothRoutes]);


  useEffect(() => {
    fetch('https://hominex-backend.ir/api/activity-types/', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      mode: 'cors',
      credentials: 'omit',
    })
      .then(async (res) => {
        if (!res.ok) {
          let errorText = await res.text();
          throw new Error(`خطا در دریافت لیست فعالیت‌ها: ${res.status} - ${errorText}`);
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setActivityTypes(data);
        else if (Array.isArray(data.results)) setActivityTypes(data.results);
        else if (Array.isArray(data.data)) setActivityTypes(data.data);
        else setActivityTypes([]);
      })
      .catch(err => {
        setActivityTypes([]);
      });
  }, []);

  const mapStyle = useMemo(() => ({
    color: "#999",
    weight: 1,
    fillOpacity: 0.1
  }), []);

  const selectedFeatureStyle = useMemo(() => ({
    color: "#666",
    weight: 2,
    fillOpacity: 0.3,
    dashArray: "4",
  }), []);

  const nearestFeatureStyle = useMemo(() => ({
    color: tabConfigs[selectedTab].color,
    weight: 3,
    fillOpacity: 0.5,
  }), [selectedTab]);

  const polylineOptions = useMemo(() => ({
    color: tabConfigs[selectedTab].color,
    weight: 4,
    dashArray: routeLoading ? "5,10" : null,
    opacity: routeLoading ? 0.6 : 0.8
  }), [selectedTab, routeLoading]);

  const formatDistance = useCallback((distance) => {
    return distance < 1000
      ? `${Math.round(distance)} متر`
      : `${(distance / 1000).toFixed(1)} کیلومتر`;
  }, []);

  const formatTime = useCallback((minutes) => {
    return minutes < 60
      ? `${minutes} دقیقه`
      : `${Math.floor(minutes / 60)} ساعت و ${minutes % 60} دقیقه`;
  }, []);

  const toggleDropdown = useCallback(() => {
    setDropdownOpen(prev => !prev);
    if (!dropdownOpen) {
      setSelectedCategory(null);
    }
  }, [dropdownOpen]);

  const handleCategorySelect = useCallback((category) => {
    if (category.children) {
      setSelectedCategory(category.label);
    } else {
      setSelectedTab(category.label);
      setDropdownOpen(false);
      setSelectedCategory(null);
    }
  }, []);

  const handleBackToMainMenu = useCallback(() => {
    setSelectedCategory(null);
  }, []);

  const isCategoryActive = useCallback((categoryLabel) => {
    const category = categories.find(cat => cat.label === categoryLabel);
    if (category && category.children) {
      return category.children.includes(selectedTab);
    }
    return categoryLabel === selectedTab;
  }, [selectedTab]);

  if (loading) {
    return (
      <div className="tahlil center_center">
        <div className="map-loading-container">
          <div className="map-loading-spinner">
            <div className="map-spinner"></div>
            <h3>{loadingMessage}</h3>
            <div className="loading-progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${loadingProgress}%` }}
                ></div>
              </div>
              <span className="progress-text">
                {Math.round(loadingProgress)}% - بارگذاری داده‌ها
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tahlil center_center">
        <div className="error-message">
          <h3>خطا در بارگذاری نقشه</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>تلاش مجدد</button>
        </div>
      </div>
    );
  }

  return (
    <div className="tahlil center_center">
      <div className="distance-info">
        <div className="info-card">
          <div className="info-card-header">
            <h4>نزدیک‌ترین</h4>
            <div className="inline-dropdown">
              <div
                className="dropdown-toggle"
                onClick={toggleDropdown}
              >
                <span className="selected-tab">
                  {selectedTab}
                </span>
                <i className={`ri-arrow-down-s-line${dropdownOpen ? " open" : ""}`}></i>
              </div>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  {selectedCategory ? (
                    <>
                      <div
                        className="dropdown-item back-button"
                        onClick={handleBackToMainMenu}
                      >
                        بازگشت
                        <i className="ri-arrow-left-s-line"></i>
                      </div>
                      {categories
                        .find(cat => cat.label === selectedCategory)
                        ?.children.map(subTab => (
                          <div
                            key={subTab}
                            className={`dropdown-item${subTab === selectedTab ? " active" : ""}`}
                            onClick={() => {
                              setSelectedTab(subTab);
                              setDropdownOpen(false);
                              setSelectedCategory(null);
                            }}
                          >
                            {subTab}
                          </div>
                        ))}
                    </>
                  ) : (
                    categories.map(category => (
                      <div
                        key={category.label}
                        className={`dropdown-item${isCategoryActive(category.label) ? " active" : ""}`}
                        onClick={() => handleCategorySelect(category)}
                      >
                        {category.label}
                        {category.children && (
                          <i className="ri-arrow-left-s-line"></i>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="distance-details">
            {distance && nearestFeature ? (
              <>
                <div className="distance-item">
                  <span style={{minWidth: '100px'}}><i className="ri-information-line"></i> فعالیت : </span>
                  {/* <span>{nearestFeature?.properties?.landuse_name}</span> */}
                  {(() => {
                    const val = nearestFeature?.properties?.activity_id;
                    if (!val) return <span>نامشخص</span>;
                    const ids = String(val).split('_').map(s => s.trim()).filter(Boolean);
                    const labels = ids.map(id => {
                      const found = activityTypes.find(item => String(item.activity_id) === String(id));
                      return found ? found.label : id;
                    });
                    return <span>{labels.length > 0 ? labels.join('، ') : 'نامشخص'}</span>;
                  })()}
                </div>
                {/* <div className="distance-item">
                  <span><i className="ri-map-pin-line"></i> مسافت : </span>
                  <span>{formatDistance(distance)}</span>
                </div> */}
                <div className="distance-item">
                  <span><i className="ri-walk-line"></i> پیاده :</span>
                  <span>{formatDistance(distance)}  ----  {formatTime(walkingTime)} </span>
                </div>
                <div className="distance-item">
                  <span><i className="ri-car-line"></i> با ماشین : </span>
                  <span>{walkingDistance} متر  ----  {formatTime(drivingTime)}</span>
                </div>

                <div className="distance-item">
                  <span><i className="ri-map-line"></i>  مقیاس عملکرد : </span>
                  {(() => {
                    const funcScaleMap = { 1: "محله", 2: "ناحیه", 3: "منطقه", 4: "شهر" };
                    const val = nearestFeature?.properties?.Func_Scale;
                    
                    // Debug: Log Func_Scale value
                    console.log('Func_Scale debug:', {
                      val: val,
                      type: typeof val,
                      nearestFeature: nearestFeature?.properties
                    });
                    
                    // If Func_Scale is not available, try to get from activityTypes
                    if (!val || val === 'null' || val === 'undefined') {
                      const activityId = nearestFeature?.properties?.activity_id;
                      if (activityId) {
                        const activityIdStr = String(activityId);
                        let ids = [];
                        
                        if (activityIdStr.includes('_')) {
                          ids = activityIdStr.split('_').map(s => s.trim()).filter(Boolean);
                        } else if (activityIdStr.length === 4 && /^\d{4}$/.test(activityIdStr)) {
                          ids = [activityIdStr];
                        } else {
                          ids = [activityIdStr];
                        }
                        
                        for (const id of ids) {
                          const found = activityTypes.find(item => {
                            const itemId = String(item.activity_id);
                            return itemId === id || Number(itemId) === Number(id);
                          });
                          if (found && found.scale) {
                            return <span>{found.scale}</span>;
                          }
                        }
                      }
                      
                      // If still no scale found, use default based on selectedTab
                      const tabToScaleMap = {
                        'بیمارستان': 'منطقه',
                        'درمانگاه': 'محله',
                        'داروخانه': 'محله',
                        'نانوایی': 'محله',
                        'میوه فروشی': 'محله',
                        'سوپر مارکت': 'محله',
                        'مهد کودک': 'محله',
                        'پیش دبستانی': 'محله',
                        'دبستان پسرانه': 'محله',
                        'دبستان دخترانه': 'محله',
                        'متوسطه اول پسرانه': 'محله',
                        'متوسطه اول دخترانه': 'محله',
                        'متوسطه دوم پسرانه': 'محله',
                        'متوسطه دوم دخترانه': 'محله',
                        'هنرستان پسرانه': 'محله',
                        'هنرستان دخترانه': 'محله',
                        'فضای سبز': 'محله',
                        'مسجد': 'محله'
                      };
                      
                      const defaultScale = tabToScaleMap[selectedTab] || 'محله';
                      return <span>{defaultScale}</span>;
                    }
                    
                    const label = funcScaleMap[val] || "محله";
                    return <span>{label}</span>;
                  })()}
                </div>
              </>
            ) : (
              <div className="distance-item loading">
                <i className="ri-loader-line"></i>
                <span>در حال جستجوی نزدیک‌ترین {selectedTab}...</span>
              </div>
            )}
            {routeLoading && (
              <div className="distance-item loading" style={{justifyContent: 'center'}}>
                <Riple color="#cc9e31" size="medium" text="" textColor="" />
              </div>
            )}
            {routeError && (
              <div className="distance-item error">
                <i className="ri-error-warning-line"></i>
                <span>{routeError}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <MapContainer
        className="map_controler"
        center={center || [35.7, 51.4]}
        zoom={15}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        dragging={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {selectedCentroidCoords && nearestFeatureCentroidCoords && (
          <MapFitBounds points={[selectedCentroidCoords, nearestFeatureCentroidCoords]} />
        )}
        {selectedFeature && selectedCentroidCoords && (
          <>
            <Marker position={selectedCentroidCoords} icon={locationIcon}>
              <Popup>
                <div style={{ textAlign: 'center', minWidth: '150px' }}>
                  <h4 style={{ margin: '0 0 8px 0', color: '#333' }}>📍 قطعه انتخاب شده</h4>
                  <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>
                    ID: {selectedFeature.properties.OBJECTID}
                  </p>
                </div>
              </Popup>
            </Marker>
            <GeoJSON
              data={selectedFeature}
              style={selectedFeatureStyle}
            />
          </>
        )}
        {nearestFeature && nearestFeatureCentroidCoords && (
          <>
            <Marker position={nearestFeatureCentroidCoords} icon={locationIcon}></Marker>
            <GeoJSON
              key={`nearest-${nearestFeature.properties.OBJECTID}-${selectedTab}`}
              data={nearestFeature}
              style={nearestFeatureStyle}
            />
          </>
        )}
        {streetPathCoords && (
          <Polyline
            positions={streetPathCoords}
            pathOptions={polylineOptions}
          />
        )}

        {selectedCentroidCoords && nearestFeatureCentroidCoords && (
          <Polyline
            positions={[selectedCentroidCoords, nearestFeatureCentroidCoords]}
            pathOptions={{
              color: '#ff6b6b',
              weight: 2,
              opacity: 0.6,
              dashArray: '5, 5'
            }}
          />
        )}
      </MapContainer>

    </div>
  );
}

export default memo(MapWithNearestPoint);