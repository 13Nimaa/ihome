import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import '../style/PropertyDetails.css';

// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

// API client
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Neighborhood lookup hook
const useNeighborhoodLookup = () => {
  const [cache, setCache] = useState(new Map());

  const lookupNeighborhood = useCallback(async (neighborhoodId) => {
    if (!neighborhoodId) return null;

    // Check cache first
    if (cache.has(neighborhoodId)) {
      return cache.get(neighborhoodId);
    }

    try {
      const response = await apiClient.get(`/neighborhoods/lookup/?id=${neighborhoodId}`);
      const neighborhoodData = response.data;
      
      // Cache the result
      setCache(prev => new Map(prev.set(neighborhoodId, neighborhoodData)));
      
      return neighborhoodData;
    } catch (error) {
      console.error('Error looking up neighborhood:', error);
      return {
        id: neighborhoodId,
        name: `محله ${neighborhoodId}`,
        display_name: `محله ${neighborhoodId}`,
        source: 'fallback'
      };
    }
  }, [cache]);

  return { lookupNeighborhood, cache };
};

// Property data processor
const usePropertyDataProcessor = () => {
  const { lookupNeighborhood } = useNeighborhoodLookup();

  const processPropertyData = useCallback(async (rawProperty) => {
    const processed = {
      // Basic info
      id: rawProperty.id,
      object_id: rawProperty.object_id,
      address: rawProperty.address || 'آدرس نامشخص',
      
      // Geometry
      geometry: rawProperty.geometry,
      coordinates: {
        latitude: rawProperty.latitude,
        longitude: rawProperty.longitude
      },
      
      // Processed fields
      neighborhood: null,
      units: null,
      age: null,
      floorCount: null,
      area: null,
      perimeter: null,
      
      // Additional details
      propertyType: null,
      ownership: null,
      facade: null,
      orientation: null,
      
      // Raw properties for reference
      properties: rawProperty.properties || {}
    };

    // Process neighborhood (محله)
    const neighborhoodId = rawProperty.properties?.mahalle_ID || 
                          rawProperty.neighborhood_id ||
                          rawProperty.mahalle_ID;
    
    if (neighborhoodId) {
      try {
        const neighborhoodData = await lookupNeighborhood(neighborhoodId);
        processed.neighborhood = {
          id: neighborhoodId,
          name: neighborhoodData?.display_name || neighborhoodData?.name_fa || `محله ${neighborhoodId}`,
          city: neighborhoodData?.city,
          district: neighborhoodData?.district,
          source: neighborhoodData?.source || 'api'
        };
      } catch (error) {
        processed.neighborhood = {
          id: neighborhoodId,
          name: `محله ${neighborhoodId}`,
          source: 'fallback'
        };
      }
    }

    // Process unit count (تعداد واحد)
    const unitCount = rawProperty.properties?.tdad_vahed || 
                     rawProperty.unit_count ||
                     rawProperty.properties?.tdad_tbqe || // Fallback to floor count
                     rawProperty.floor_count;
    
    if (unitCount) {
      processed.units = {
        count: parseInt(unitCount),
        display: `${unitCount} واحد`,
        label: 'واحدها'
      };
    }

    // Process age (قدمت)
    const age = rawProperty.properties?.qdmt || 
               rawProperty.building_age ||
               rawProperty.age;
    
    if (age) {
      const ageValue = parseInt(age);
      let category = 'نامشخص';
      
      if (ageValue <= 5) {
        category = 'جدید';
      } else if (ageValue <= 15) {
        category = 'نسبتاً جدید';
      } else if (ageValue <= 30) {
        category = 'قدیمی';
      } else {
        category = 'خیلی قدیمی';
      }
      
      processed.age = {
        years: ageValue,
        display: `${ageValue} سال`,
        category: category,
        label: 'قدمت'
      };
    }

    // Process floor count (تعداد طبقات)
    const floorCount = rawProperty.properties?.tdad_tbqe || 
                      rawProperty.floor_count;
    
    if (floorCount) {
      processed.floorCount = {
        count: parseInt(floorCount),
        display: `${floorCount} طبقه`,
        label: 'تعداد طبقات'
      };
    }

    // Process area (مساحت)
    const area = rawProperty.area || 
                rawProperty.properties?.Shape_Area;
    
    if (area) {
      const areaValue = parseFloat(area);
      processed.area = {
        value: areaValue,
        display: `${areaValue.toLocaleString('fa-IR')} متر مربع`,
        displayShort: `${areaValue.toLocaleString('fa-IR')} م²`,
        label: 'مساحت'
      };
    }

    // Process perimeter (محیط)
    const perimeter = rawProperty.perimeter || 
                     rawProperty.properties?.Shape_Length;
    
    if (perimeter) {
      const perimeterValue = parseFloat(perimeter);
      processed.perimeter = {
        value: perimeterValue,
        display: `${perimeterValue.toLocaleString('fa-IR')} متر`,
        label: 'محیط'
      };
    }

    // Process property type
    const landuseId = rawProperty.properties?.Landuse_id ||
                     rawProperty.landuse_type?.id;
    
    if (landuseId || rawProperty.landuse_type) {
      processed.propertyType = {
        id: landuseId,
        name: rawProperty.landuse_type?.name_fa || 
              rawProperty.landuse_type?.name || 
              'نامشخص',
        category: rawProperty.landuse_type?.category || 'unknown'
      };
    }

    // Process ownership (مالکیت)
    const ownership = rawProperty.properties?.malkiat || 
                     rawProperty.ownership_type || 1;
    
    const ownershipMap = {
      1: 'خصوصی',
      2: 'دولتی', 
      3: 'تعاونی',
      4: 'مختلط'
    };
    
    processed.ownership = {
      id: parseInt(ownership),
      name: ownershipMap[parseInt(ownership)] || 'خصوصی',
      label: 'نوع مالکیت'
    };

    // Process facade type (نوع نما)
    const facade = rawProperty.facade_type || 'concrete';
    const facadeMap = {
      'brick': 'آجری',
      'concrete': 'سیمان',
      'stone': 'سنگی',
      'glass': 'شیشه‌ای',
      'mixed': 'ترکیبی'
    };
    
    processed.facade = {
      type: facade,
      name: facadeMap[facade] || 'سیمان',
      label: 'نوع نما'
    };

    // Process orientation (جهت)
    const orientation = rawProperty.properties?.jht_qte || 
                       rawProperty.orientation || 2;
    
    const orientationMap = {
      1: 'شمالی',
      2: 'جنوبی',
      3: 'شرقی',
      4: 'غربی',
      5: 'شمال شرقی',
      6: 'شمال غربی',
      7: 'جنوب شرقی',
      8: 'جنوب غربی'
    };
    
    processed.orientation = {
      id: parseInt(orientation),
      name: orientationMap[parseInt(orientation)] || 'جنوبی',
      label: 'جهت ساختمان'
    };

    return processed;
  }, [lookupNeighborhood]);

  return { processPropertyData };
};

// Property info card component
const PropertyInfoCard = ({ label, value, icon, className = '' }) => {
  if (!value) return null;

  return (
    <div className={`property-info-card ${className}`}>
      <div className="info-icon">
        <i className={icon}></i>
      </div>
      <div className="info-content">
        <div className="info-label">{label}</div>
        <div className="info-value">{value}</div>
      </div>
    </div>
  );
};

// Property section component
const PropertySection = ({ title, children, icon, collapsible = false }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`property-section ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="section-header" onClick={collapsible ? () => setIsCollapsed(!isCollapsed) : undefined}>
        <div className="section-title">
          {icon && <i className={icon}></i>}
          <span>{title}</span>
        </div>
        {collapsible && (
          <i className={`ri-arrow-${isCollapsed ? 'down' : 'up'}-s-line`}></i>
        )}
      </div>
      {!isCollapsed && (
        <div className="section-content">
          {children}
        </div>
      )}
    </div>
  );
};

// Main property details component
const PropertyDetails = ({ 
  propertyId, 
  propertyData, 
  onClose,
  showGeometry = false,
  compact = false 
}) => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { processPropertyData } = usePropertyDataProcessor();

  // Load property data
  useEffect(() => {
    const loadPropertyData = async () => {
      if (propertyData) {
        // Use provided data
        try {
          setLoading(true);
          const processed = await processPropertyData(propertyData);
          setProperty(processed);
        } catch (err) {
          setError('خطا در پردازش اطلاعات ملک');
          console.error('Error processing property data:', err);
        } finally {
          setLoading(false);
        }
      } else if (propertyId) {
        // Fetch data from API
        try {
          setLoading(true);
          const response = await apiClient.get(`/property-details/${propertyId}/detailed_info/`);
          const processed = await processPropertyData(response.data);
          setProperty(processed);
        } catch (err) {
          setError('خطا در بارگذاری اطلاعات ملک');
          console.error('Error loading property data:', err);
        } finally {
          setLoading(false);
        }
      }
    };

    loadPropertyData();
  }, [propertyId, propertyData, processPropertyData]);

  if (loading) {
    return (
      <div className="property-details loading">
        <div className="loading-spinner"></div>
        <div className="loading-text">در حال بارگذاری اطلاعات...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="property-details error">
        <div className="error-icon">
          <i className="ri-error-warning-line"></i>
        </div>
        <div className="error-text">{error}</div>
        {onClose && (
          <button onClick={onClose} className="close-button">
            بستن
          </button>
        )}
      </div>
    );
  }

  if (!property) {
    return (
      <div className="property-details empty">
        <div className="empty-text">اطلاعات ملک یافت نشد</div>
        {onClose && (
          <button onClick={onClose} className="close-button">
            بستن
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`property-details ${compact ? 'compact' : ''}`}>
      {/* Header */}
      <div className="property-header">
        <div className="header-content">
          <h2 className="property-title">
            ملک شماره {property.object_id}
          </h2>
          <div className="property-subtitle">
            {property.address}
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="close-button">
            <i className="ri-close-line"></i>
          </button>
        )}
      </div>

      {/* Main content */}
      <div className="property-content">
        
        {/* Location Section */}
        <PropertySection title="موقعیت" icon="ri-map-pin-line">
          <div className="info-grid">
            {property.neighborhood && (
              <PropertyInfoCard
                label="محله"
                value={property.neighborhood.name}
                icon="ri-community-line"
                className="neighborhood"
              />
            )}
            {property.coordinates.latitude && property.coordinates.longitude && (
              <PropertyInfoCard
                label="مختصات"
                value={`${property.coordinates.latitude.toFixed(6)}, ${property.coordinates.longitude.toFixed(6)}`}
                icon="ri-map-2-line"
                className="coordinates"
              />
            )}
          </div>
        </PropertySection>

        {/* Building Characteristics */}
        <PropertySection title="مشخصات ساختمان" icon="ri-building-line">
          <div className="info-grid">
            {property.units && (
              <PropertyInfoCard
                label={property.units.label}
                value={property.units.display}
                icon="ri-home-4-line"
                className="units highlight"
              />
            )}
            {property.floorCount && (
              <PropertyInfoCard
                label={property.floorCount.label}
                value={property.floorCount.display}
                icon="ri-stack-line"
                className="floors"
              />
            )}
            {property.age && (
              <PropertyInfoCard
                label={property.age.label}
                value={property.age.display}
                icon="ri-time-line"
                className="age highlight"
              />
            )}
          </div>
        </PropertySection>

        {/* Physical Measurements */}
        <PropertySection title="اندازه‌گیری" icon="ri-ruler-line">
          <div className="info-grid">
            {property.area && (
              <PropertyInfoCard
                label={property.area.label}
                value={property.area.display}
                icon="ri-square-line"
                className="area"
              />
            )}
            {property.perimeter && (
              <PropertyInfoCard
                label={property.perimeter.label}
                value={property.perimeter.display}
                icon="ri-shape-line"
                className="perimeter"
              />
            )}
          </div>
        </PropertySection>

        {/* Property Details */}
        <PropertySection title="جزئیات ملک" icon="ri-information-line" collapsible={compact}>
          <div className="info-grid">
            {property.propertyType && (
              <PropertyInfoCard
                label="نوع کاربری"
                value={property.propertyType.name}
                icon="ri-building-2-line"
                className="property-type"
              />
            )}
            {property.ownership && (
              <PropertyInfoCard
                label={property.ownership.label}
                value={property.ownership.name}
                icon="ri-user-line"
                className="ownership"
              />
            )}
            {property.facade && (
              <PropertyInfoCard
                label={property.facade.label}
                value={property.facade.name}
                icon="ri-paint-brush-line"
                className="facade"
              />
            )}
            {property.orientation && (
              <PropertyInfoCard
                label={property.orientation.label}
                value={property.orientation.name}
                icon="ri-compass-line"
                className="orientation"
              />
            )}
          </div>
        </PropertySection>

        {/* Age Category Details */}
        {property.age && (
          <PropertySection title="دسته‌بندی قدمت" icon="ri-calendar-line" collapsible={compact}>
            <div className="age-category-details">
              <div className="age-category-badge">
                <span className="category-name">{property.age.category}</span>
                <span className="category-years">{property.age.display}</span>
              </div>
              <div className="age-description">
                {property.age.years <= 5 && "ساختمان جدید با امکانات مدرن"}
                {property.age.years > 5 && property.age.years <= 15 && "ساختمان با کیفیت مناسب"}
                {property.age.years > 15 && property.age.years <= 30 && "ساختمان قدیمی که ممکن است نیاز به بازسازی داشته باشد"}
                {property.age.years > 30 && "ساختمان بسیار قدیمی که احتمالاً نیاز به بازسازی کامل دارد"}
              </div>
            </div>
          </PropertySection>
        )}

        {/* Geometry Section (if requested) */}
        {showGeometry && property.geometry && (
          <PropertySection title="اطلاعات هندسی" icon="ri-shape-2-line" collapsible={true}>
            <div className="geometry-info">
              <div className="geometry-type">
                نوع هندسه: {property.geometry.type}
              </div>
              <details className="geometry-details">
                <summary>مشاهده مختصات</summary>
                <pre className="geometry-coordinates">
                  {JSON.stringify(property.geometry, null, 2)}
                </pre>
              </details>
            </div>
          </PropertySection>
        )}

        {/* Raw Properties (for debugging) */}
        {process.env.NODE_ENV === 'development' && (
          <PropertySection title="اطلاعات خام (توسعه)" icon="ri-code-line" collapsible={true}>
            <details className="raw-properties">
              <summary>مشاهده اطلاعات خام</summary>
              <pre className="raw-data">
                {JSON.stringify(property.properties, null, 2)}
              </pre>
            </details>
          </PropertySection>
        )}
      </div>

      {/* Footer Actions */}
      <div className="property-footer">
        <button 
          className="action-button primary"
          onClick={() => window.open(`/property/${property.object_id}`, '_blank')}
        >
          <i className="ri-external-link-line"></i>
          مشاهده کامل
        </button>
        <button 
          className="action-button secondary"
          onClick={() => {
            const coords = `${property.coordinates.latitude},${property.coordinates.longitude}`;
            window.open(`https://maps.google.com/?q=${coords}`, '_blank');
          }}
        >
          <i className="ri-map-line"></i>
          نمایش در نقشه
        </button>
      </div>
    </div>
  );
};

export default PropertyDetails;

// Export additional components for reuse
export { PropertyInfoCard, PropertySection, usePropertyDataProcessor, useNeighborhoodLookup };