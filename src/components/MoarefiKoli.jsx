import React, { useRef, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "../style/MoarefiKoli.css";
import { curry } from 'lodash';

const MoarefiKoli = ({ parcelData }) => {
  const { id } = useParams();
  const selectedId = parseInt(id);
  const [feature, setFeature] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [boxsHeight, setBoxsHeight] = useState(150 * 5);

  useEffect(() => {
    const showMoreEl = document.querySelector('.show_more');
    if (showMoreEl) {
      showMoreEl.style.display = 'none';
    }
  }, [boxsHeight]);
  



  useEffect(() => {

    
    if (parcelData) {
      setFeature(parcelData);
      setLoading(false);
      return;
    }
    
    
    setLoading(true);
    
            fetch(`https://hominex-backend.ir/admin/api/parcels/${selectedId}/`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`خطای HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setFeature(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        
        loadFromLocalFile();
    });



  }, [selectedId, parcelData]);

  
  const loadFromLocalFile = () => {
    fetch("/boj_21kh_FeaturesToJSON.geojson")
      .then(res => res.json())
      .then(data => {
        const matched = data.features.find(
          f => f.properties.OBJECTID === selectedId
        );
        if (matched) {
          
          setFeature({ properties: matched.properties, geometry: matched.geometry });
          setLoading(false);
        } else {
          throw new Error('قطعه در فایل محلی پیدا نشد');
        }
      })
      .catch(err => {
        setError('خطا در بارگیری اطلاعات قطعه');
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="MoarefiKoli center_center">
        <h2 className='title'>معرفی کلی قطعه</h2>
        <div className="box skeleton-box"></div>
        <div className="box skeleton-box"></div>
        <div className="box skeleton-box"></div>
        <div className="box skeleton-box"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="MoarefiKoli center_center">
        <h2 className='title'>معرفی کلی قطعه</h2>
        <div className="error-message">
          <h3>خطا در بارگیری اطلاعات</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!feature) {
    return (
      <div className="MoarefiKoli center_center">
        <h2 className='title'>معرفی کلی قطعه</h2>
        <div className="error-message">
          <h3>قطعه پیدا نشد</h3>
        </div>
      </div>
    );
  }

  
  if (!feature) {
    return (
      <div className="MoarefiKoli center_center">
        <h2 className='title'>معرفی کلی قطعه</h2>
        <div className="error-message">
          <h3>اطلاعات قطعه موجود نیست</h3>
        </div>
      </div>
    );
  }
  const isFromApi = feature?.object_id !== undefined;

  
  if (isFromApi) {
    
    let coords = null;
    try {
      const geometry = feature.geometry || (feature.geometry_json ? JSON.parse(feature.geometry_json) : null);
      if (geometry && geometry.coordinates) {
        if (geometry.type === 'Polygon') {
          coords = geometry.coordinates[0][0];
        } else if (geometry.type === 'MultiPolygon') {
          coords = geometry.coordinates[0][0][0];
        }
      }
    } catch (e) {
      
    }

    
    const shapeArea = feature.area;
    const areaSizeInMeters = shapeArea ? Math.round(shapeArea) : 'نامشخص';

    return (
      <div className="MoarefiKoli center_center" style={{height: boxsHeight + 'px'}}>
        <h2 className='title'>معرفی کلی قطعه</h2>
        <div className="box">
          <h2>{feature.properties.landuse_name || 'نامشخص'}</h2>
          <p>نام فعالیت</p>
        </div>
        <div className="box">
          <h2>{feature.landuse_type.name || 'نامشخص'}</h2>
          <p>نوع فعالیت</p>
        </div>
        <div className="box">
          <h2>{areaSizeInMeters + ' متر ' || 'نامشخص'}</h2>
          <p>مساحت</p>
        </div>

        <div className="box">
          <h2>{(() => {
            const neighborhoodDisplay = feature.neighborhood_name || feature.mahalle_name || feature.mahalle_ID || feature.neighborhood || "نامشخص";
     
            return neighborhoodDisplay;
          })()}</h2>
          <p>نام محله</p>
        </div>
        <div className="box">
          {(() => {
            const firstCoord = feature?.geometry?.coordinates?.[0]?.[0];
            if (firstCoord && firstCoord.length === 2) {
              const [lng, lat] = firstCoord;
              const mapUrl = `https://www.google.com/maps?q=${lat},${lng}`;
              return (
                <>
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                    <h2><i className="ri-road-map-line"></i></h2>
                    <p>نمایش در مپ</p>
                  </a>
                </>
              );
            } else {
              return (
                <>
                  <h2>مختصات موجود نیست</h2>
                  <p>نمایش در مپ</p>
                </>
              );
            }
          })()}
        </div>
        <div className="box" style={{ cursor: 'pointer' }} onClick={() => {
          const shareData = {
            title: "اشتراک‌گذاری قطعه",
            text: `شناسه محله`,
            url: window.location.href
          };

          if (navigator.share) {
            navigator.share(shareData)
              .then(() => {
              })
              .catch((err) => {
              });
          } else {
            alert("مرورگر شما از قابلیت اشتراک‌گذاری پشتیبانی نمی‌کند.");
          }
        }}>
          <h2><i className="ri-share-line"></i></h2>
          <p>اشتراک گذاری</p>
        </div>
        {/* <div className="show_more" onClick={(e) => { setBoxsHeight(150 * 5.4); e.target.style.display = 'none' }}>
          <p>مشاهده بیشتر</p>
          <i className="ri-arrow-down-s-line"></i>
        </div> */}

      </div>
    );
  } else {
    
    const props = feature?.properties || {};
    const coords = feature?.geometry?.coordinates?.[0]?.[0] || [];
    
    const shapeArea = props?.Shape_Area ?? props?.shape_area ?? feature?.Shape_Area ?? feature?.shape_area;
    const areaSizeInMeters = shapeArea ? Math.round(shapeArea) : 'نامشخص';

    return (
      <div className="MoarefiKoli center_center">
        <h2 className='title'>معرفی کلی قطعه</h2>
        <div className="box">
          <h2>{id || "مشخص نشده"}</h2>
          <p>شناسه قطعه</p>
        </div>
        <div className="box">
          <h2>{areaSizeInMeters} متر</h2>
          <p>مساحت</p>
        </div>
        <div className="box">
          <h2>{props.mahalle_ID || props.mahalle_name || "نامشخص"}</h2>
          <p>نام محله</p>
        </div>
      </div>
    );
  }
};

export default MoarefiKoli;
