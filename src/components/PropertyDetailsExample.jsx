import React, { useState, useEffect } from 'react';
import PropertyDetails from './PropertyDetails';
import { usePropertyAPI } from '../hooks/usePropertyAPI';
import '../style/PropertyDetailsExample.css';

/**
 * Example component demonstrating how to use the PropertyDetails component
 * with proper neighborhood resolution, unit count display, and age (قدمت) handling.
 */
const PropertyDetailsExample = () => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(null);
  const [showPropertyDetails, setShowPropertyDetails] = useState(false);

  // Use the property API hook
  const {
    lookupNeighborhood,
    searchNeighborhoods,
    getPropertyDetails,
    getPropertiesByNeighborhood,
    searchProperties,
    neighborhoods,
    propertyTypes,
    statistics,
    loading,
    error,
    clearCache,
    getCacheStats
  } = usePropertyAPI();

  // Example property data (this would normally come from your map or API)
  const exampleProperties = [
    {
      id: 1,
      object_id: 12345,
      address: 'خیابان ولیعصر، پلاک 123',
      latitude: 35.7219,
      longitude: 51.3347,
      area: 150.5,
      perimeter: 45.2,
      properties: {
        mahalle_ID: 101,
        tdad_vahed: 8,  // Unit count
        tdad_tbqe: 4,   // Floor count
        qdmt: 12,       // Age in years
        Shape_Area: 150.5,
        Shape_Length: 45.2,
        Landuse_id: 1,
        malkiat: 1,     // Ownership type
        jht_qte: 2      // Orientation
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[51.3347, 35.7219], [51.3348, 35.7219], [51.3348, 35.7220], [51.3347, 35.7220], [51.3347, 35.7219]]]
      }
    },
    {
      id: 2,
      object_id: 67890,
      address: 'خیابان کریمخان، پلاک 456',
      latitude: 35.7019,
      longitude: 51.3447,
      area: 200.8,
      perimeter: 58.3,
      properties: {
        mahalle_ID: 102,
        tdad_vahed: 12,
        tdad_tbqe: 6,
        qdmt: 25,
        Shape_Area: 200.8,
        Shape_Length: 58.3,
        Landuse_id: 2,
        malkiat: 2,
        jht_qte: 1
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[51.3447, 35.7019], [51.3448, 35.7019], [51.3448, 35.7020], [51.3447, 35.7020], [51.3447, 35.7019]]]
      }
    },
    {
      id: 3,
      object_id: 11111,
      address: 'خیابان شریعتی، پلاک 789',
      latitude: 35.7319,
      longitude: 51.3247,
      area: 95.2,
      perimeter: 38.7,
      properties: {
        mahalle_ID: 103,
        tdad_vahed: 4,
        tdad_tbqe: 2,
        qdmt: 5,
        Shape_Area: 95.2,
        Shape_Length: 38.7,
        Landuse_id: 1,
        malkiat: 1,
        jht_qte: 3
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[[51.3247, 35.7319], [51.3248, 35.7319], [51.3248, 35.7320], [51.3247, 35.7320], [51.3247, 35.7319]]]
      }
    }
  ];

  // Handle property selection
  const handlePropertySelect = (property) => {
    setSelectedProperty(property);
    setShowPropertyDetails(true);
  };

  // Handle neighborhood search
  const handleNeighborhoodSearch = async (query) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await searchNeighborhoods(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Error searching neighborhoods:', error);
    }
  };

  // Handle neighborhood selection
  const handleNeighborhoodSelect = async (neighborhood) => {
    setSelectedNeighborhood(neighborhood);
    setSearchQuery(neighborhood.display_name);
    setSearchResults([]);

    try {
      const result = await getPropertiesByNeighborhood(neighborhood.id);
      console.log('Properties in neighborhood:', result);
    } catch (error) {
      console.error('Error getting properties by neighborhood:', error);
    }
  };

  // Property search functionality
  const handlePropertySearch = async (criteria) => {
    try {
      const results = await searchProperties(criteria);
      console.log('Property search results:', results);
    } catch (error) {
      console.error('Error searching properties:', error);
    }
  };

  return (
    <div className="property-details-example">
      <div className="example-header">
        <h1>نمونه نمایش جزئیات املاک</h1>
        <p>این صفحه نحوه استفاده از کامپوننت PropertyDetails را نشان می‌دهد</p>
      </div>

      <div className="example-content">
        {/* Control Panel */}
        <div className="control-panel">
          <div className="panel-section">
            <h3>جستجوی محله</h3>
            <div className="search-container">
              <input
                type="text"
                placeholder="نام محله را وارد کنید..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  handleNeighborhoodSearch(e.target.value);
                }}
                className="search-input"
              />
              {searchResults.length > 0 && (
                <div className="search-results">
                  {searchResults.map((result) => (
                    <div
                      key={result.id}
                      className="search-result-item"
                      onClick={() => handleNeighborhoodSelect(result)}
                    >
                      <div className="result-name">{result.display_name}</div>
                      <div className="result-type">{result.type}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="panel-section">
            <h3>جستجوی پیشرفته املاک</h3>
            <div className="advanced-search">
              <button
                onClick={() => handlePropertySearch({
                  min_units: 5,
                  max_units: 10,
                  min_age: 10,
                  max_age: 20
                })}
                className="search-button"
              >
                جستجو: 5-10 واحد، 10-20 سال قدمت
              </button>
              <button
                onClick={() => handlePropertySearch({
                  min_area: 100,
                  max_area: 200
                })}
                className="search-button"
              >
                جستجو: مساحت 100-200 متر
              </button>
            </div>
          </div>

          <div className="panel-section">
            <h3>ابزارها</h3>
            <div className="tools">
              <button onClick={clearCache} className="tool-button">
                پاک کردن کش
              </button>
              <button 
                onClick={() => console.log('Cache stats:', getCacheStats())} 
                className="tool-button"
              >
                نمایش آمار کش
              </button>
            </div>
          </div>

          {/* Loading and Error States */}
          {loading.neighborhoods && (
            <div className="loading-indicator">
              در حال بارگذاری محله‌ها...
            </div>
          )}
          
          {error.neighborhoods && (
            <div className="error-indicator">
              خطا: {error.neighborhoods}
            </div>
          )}
        </div>

        {/* Example Properties List */}
        <div className="properties-list">
          <h3>املاک نمونه</h3>
          <div className="properties-grid">
            {exampleProperties.map((property) => (
              <div
                key={property.id}
                className="property-card"
                onClick={() => handlePropertySelect(property)}
              >
                <div className="property-card-header">
                  <h4>ملک شماره {property.object_id}</h4>
                </div>
                <div className="property-card-content">
                  <div className="property-info">
                    <span className="info-label">آدرس:</span>
                    <span className="info-value">{property.address}</span>
                  </div>
                  <div className="property-info">
                    <span className="info-label">واحدها:</span>
                    <span className="info-value">{property.properties.tdad_vahed} واحد</span>
                  </div>
                  <div className="property-info">
                    <span className="info-label">قدمت:</span>
                    <span className="info-value">{property.properties.qdmt} سال</span>
                  </div>
                  <div className="property-info">
                    <span className="info-label">مساحت:</span>
                    <span className="info-value">{property.area} متر مربع</span>
                  </div>
                </div>
                <div className="property-card-footer">
                  <button className="view-details-button">
                    مشاهده جزئیات
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Display */}
        {statistics && (
          <div className="statistics-panel">
            <h3>آمار کلی</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">{statistics.total_properties?.toLocaleString('fa-IR')}</div>
                <div className="stat-label">کل املاک</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{statistics.neighborhoods_count}</div>
                <div className="stat-label">تعداد محله‌ها</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{statistics.unit_count_stats?.total_units?.toLocaleString('fa-IR')}</div>
                <div className="stat-label">کل واحدها</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{Math.round(statistics.age_stats?.avg || 0)}</div>
                <div className="stat-label">میانگین قدمت</div>
              </div>
            </div>
          </div>
        )}

        {/* Neighborhoods List */}
        {neighborhoods.length > 0 && (
          <div className="neighborhoods-panel">
            <h3>محله‌ها ({neighborhoods.length})</h3>
            <div className="neighborhoods-list">
              {neighborhoods.slice(0, 10).map((neighborhood) => (
                <div
                  key={neighborhood.id}
                  className="neighborhood-item"
                  onClick={() => handleNeighborhoodSelect(neighborhood)}
                >
                  <div className="neighborhood-name">{neighborhood.display_name}</div>
                  {neighborhood.city && (
                    <div className="neighborhood-city">{neighborhood.city}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Property Types */}
        {propertyTypes.length > 0 && (
          <div className="property-types-panel">
            <h3>انواع کاربری</h3>
            <div className="property-types-list">
              {propertyTypes.map((type) => (
                <div key={type.id} className="property-type-item">
                  <div className="type-name">{type.name_fa}</div>
                  <div className="type-category">{type.category}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Property Details Modal */}
      {showPropertyDetails && selectedProperty && (
        <div className="property-details-modal">
          <div className="modal-backdrop" onClick={() => setShowPropertyDetails(false)} />
          <div className="modal-content">
            <PropertyDetails
              propertyData={selectedProperty}
              onClose={() => setShowPropertyDetails(false)}
              showGeometry={true}
              compact={false}
            />
          </div>
        </div>
      )}

      {/* API Documentation */}
      <div className="api-documentation">
        <h3>مستندات API</h3>
        <div className="api-endpoints">
          <div className="endpoint">
            <code>GET /api/neighborhoods/lookup/?id=123</code>
            <span>دریافت اطلاعات محله با شناسه</span>
          </div>
          <div className="endpoint">
            <code>GET /api/property-details/123/detailed_info/</code>
            <span>دریافت جزئیات کامل ملک</span>
          </div>
          <div className="endpoint">
            <code>GET /api/property-details/by_neighborhood/?neighborhood_id=123</code>
            <span>دریافت املاک یک محله</span>
          </div>
          <div className="endpoint">
            <code>GET /api/property-details/search_by_criteria/?min_units=5&max_age=20</code>
            <span>جستجوی پیشرفته املاک</span>
          </div>
        </div>
      </div>

      {/* Field Mapping Information */}
      <div className="field-mapping-info">
        <h3>نگاشت فیلدها</h3>
        <div className="mapping-table">
          <div className="mapping-row">
            <div className="mapping-field">mahalle_ID</div>
            <div className="mapping-arrow">→</div>
            <div className="mapping-result">نام محله</div>
            <div className="mapping-description">شناسه عددی محله به نام محله تبدیل می‌شود</div>
          </div>
          <div className="mapping-row">
            <div className="mapping-field">tdad_vahed</div>
            <div className="mapping-arrow">→</div>
            <div className="mapping-result">واحدها</div>
            <div className="mapping-description">تعداد واحد در بخ�� "واحدها" نمایش داده می‌شود</div>
          </div>
          <div className="mapping-row">
            <div className="mapping-field">qdmt</div>
            <div className="mapping-arrow">→</div>
            <div className="mapping-result">قدمت</div>
            <div className="mapping-description">سن ساختمان به عنوان "قدمت" نمایش داده می‌شود</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsExample;