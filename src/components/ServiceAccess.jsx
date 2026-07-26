import React, { useState, useEffect } from 'react';
import "../style/ServiceAccess.css";
import "../style/icon/remixicon.css";

const ServiceAccess = ({ parcelData, staticData }) => {
  const [facilities, setFacilities] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // اگر داده‌ها موجود است، بارگذاری را متوقف کن
    if (parcelData || staticData) {
      setLoading(false);

      // تلاش برای دریافت اطلاعات امکانات نزدیک از API
      if (parcelData && parcelData.object_id) {
        fetchNearbyFacilities(parcelData.object_id);
      } else {
        // تولید داده‌های مثال در صورت عدم دسترسی به API
        generateMockData();
      }
    }
  }, [parcelData, staticData]);

  const fetchNearbyFacilities = async (parcelId) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/parcels/${parcelId}/nearest_facilities/`);
      
      if (!response.ok) {
        console.warn(`API request for facilities failed with status: ${response.status}`);
        generateMockData();
        return;
      }
      
      const data = await response.json();
      console.log("🔍 Nearby facilities from API:", data);
      setFacilities(data);
    } catch (error) {
      console.error("Error fetching nearby facilities:", error);
      generateMockData();
    }
  };

  // تولید داده‌های مثال در صورت عدم دسترسی به API
  const generateMockData = () => {
    const mockFacilities = [
      {
        facility_type: 'hospital',
        name: 'درمانگاه شبانه‌روزی',
        distance: 0.35,
        walking_time: 5,
        scale: 'محلی'
      },
      {
        facility_type: 'education',
        name: 'دبستان شهید باهنر',
        distance: 0.25,
        walking_time: 3,
        scale: 'محلی'
      },
      {
        facility_type: 'park',
        name: 'بوستان ملت',
        distance: 0.52,
        walking_time: 7,
        scale: 'منطقه‌ای'
      },
      {
        facility_type: 'commercial',
        name: 'فروشگاه زنجیره‌ای رفاه',
        distance: 0.18,
        walking_time: 2,
        scale: 'محلی'
      }
    ];
    
    setFacilities(mockFacilities);
  };

  const getFacilityIcon = (type) => {
    const icons = {
      'hospital': 'ri-hospital-line',
      'education': 'ri-school-line',
      'park': 'ri-plant-line',
      'commercial': 'ri-store-2-line',
      'religious': 'ri-building-4-line',
      'government': 'ri-government-line'
    };
    
    return icons[type] || 'ri-map-pin-line';
  };
  
  const getFacilityTypeLabel = (type) => {
    const labels = {
      'hospital': 'مرکز درمانی',
      'education': 'مرکز آموزشی',
      'park': 'فضای سبز',
      'commercial': 'مرکز تجاری',
      'religious': 'مرکز مذهبی',
      'government': 'مرکز دولتی'
    };
    
    return labels[type] || type;
  };

  if (loading) {
    return (
      <div className="ServiceAccess">
        <h2 className='title'>دسترسی به مراکز خدماتی</h2>
        <div className="facilities-grid">
          {[...Array(4)].map((_, i) => (
            <div className="facility-card skeleton-box" key={i}>
              <div className="facility-icon"></div>
              <div className="facility-info">
                <div className="facility-name"></div>
                <div className="facility-distance"></div>
                <div className="facility-time"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="ServiceAccess">
      <h2 className='title'>دسترسی به مراکز خدماتی</h2>
      
      <div className="facilities-grid">
        {facilities && facilities.map((facility, index) => (
          <div className="facility-card" key={index}>
            <div className="facility-icon">
              <i className={getFacilityIcon(facility.facility_type)}></i>
            </div>
            <div className="facility-info">
              <h3 className="facility-name">{facility.name}</h3>
              <p className="facility-type">{getFacilityTypeLabel(facility.facility_type)} - {facility.scale}</p>
              <div className="facility-metrics">
                <span className="facility-distance">
                  <i className="ri-pin-distance-line"></i>
                  {(facility.distance * 1000).toFixed(0)} متر
                </span>
                <span className="facility-time">
                  <i className="ri-time-line"></i>
                  {facility.walking_time} دقیقه پیاده‌روی
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceAccess; 