import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import "../style/Kalbadi.css";
import "../style/icon/remixicon.css";

const Kalbadi = ({ parcelData }) => {
  const { id } = useParams(); 
  const [feature, setFeature] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // اگر داده قبلاً از والد دریافت شده باشد، از آن استفاده می‌کنیم
    if (parcelData) {
      console.log('🔶 DEBUG - Kalbadi - داده‌های دریافتی از والد:', parcelData);
      console.log('🔶 DEBUG - Kalbadi - فیلدهای موجود:', Object.keys(parcelData));
      console.log('🔶 DEBUG - Kalbadi - floor_count:', parcelData.floor_count);
      console.log('🔶 DEBUG - Kalbadi - tdad_tbqe:', parcelData.tdad_tbqe);
      console.log('🔶 DEBUG - Kalbadi - properties.tdad_tbqe:', parcelData.properties?.tdad_tbqe);
      setFeature(parcelData);
      setLoading(false);
      return;
    }

    // در غیر این صورت، داده را از API دریافت می‌کنیم
    setLoading(true);
    fetch(`http://127.0.0.1:8000/api/parcels/${parseInt(id)}/`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Error fetching data: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        console.log('🔶 DEBUG - Kalbadi - داده از API دریافت شد:', data);
        console.log('🔶 DEBUG - Kalbadi - فیلدهای موجود:', Object.keys(data));
        console.log('🔶 DEBUG - Kalbadi - floor_count:', data.floor_count);
        console.log('🔶 DEBUG - Kalbadi - tdad_tbqe:', data.tdad_tbqe);
        console.log('🔶 DEBUG - Kalbadi - properties.tdad_tbqe:', data.properties?.tdad_tbqe);
        setFeature(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('خطا در دریافت داده‌ها از API:', err);
        setError(err.message);
        // اگر API با مشکل مواجه شد، تلاش می‌کنیم از فایل محلی بخوانیم
        loadFromLocalFile();
      });
  }, [id, parcelData]);

  // بارگیری از فایل محلی به عنوان پشتیبان
  const loadFromLocalFile = () => {
    fetch("/boj_21kh_FeaturesToJSON.geojson")
      .then(res => res.json())
      .then(data => {
        const features = data.features;
        const matched = features.find(f => f.properties.OBJECTID === parseInt(id));
        if (matched) {
          console.log('🔶 DEBUG - Kalbadi - داده از فایل محلی دریافت شد:', matched.properties);
          console.log('🔶 DEBUG - Kalbadi - tdad_tbqe از فایل:', matched.properties.tdad_tbqe);
          setFeature({ properties: matched.properties, geometry: matched.geometry });
          setLoading(false);
        } else {
          throw new Error('قطعه در فایل محلی پیدا نشد');
        }
      })
      .catch(err => {
        console.error("خطا در بارگیری از فایل محلی:", err);
        setError(err.message);
        setLoading(false);
      });
  };

  // Helper function to get floor count with proper fallback
  const getFloorCount = (feature) => {
    // Priority order for getting floor count
    const floorCount = 
      feature.floor_count || 
      feature.tdad_tbqe || 
      feature.floor_count_persian ||
      (feature.properties?.tdad_tbqe) ||
      (feature.properties?.nama) || // fallback for local file
      null;
    
    console.log('🏗️ Floor count calculation:', {
      floor_count: feature.floor_count,
      tdad_tbqe: feature.tdad_tbqe,
      floor_count_persian: feature.floor_count_persian,
      'properties.tdad_tbqe': feature.properties?.tdad_tbqe,
      'properties.nama': feature.properties?.nama,
      final: floorCount
    });
    
    return floorCount;
  };

  // Helper function to get unit count
  const getUnitCount = (feature) => {
    return feature.unit_count || 
           feature.properties?.tdad_vahed || 
           0;
  };

  // Helper function to get age category
  const getAgeCategory = (feature) => {
    const ageCategory = feature.age_category || feature.properties?.qdm    t || 1;
    
    switch(ageCategory) {
      case 1: return "زیر 5 سال";
      case 2: return "5 تا 10 سال";
      case 3: return "10 تا 15 سال";
      case 4: return "بیشتر از 15 سال";
      default: return "نامشخص";
    }
  };

  useEffect(() => {
    const rows = document.querySelectorAll(".kalbadi_tb tbody tr");
    rows.forEach((row) => {
      const compareCell = row.children[4];
      if (!compareCell) return;

      const text = compareCell.innerText;
      if (text.includes("کمی ضعیف")) compareCell.style.color = "#ff4747";
      else if (text.includes("ضعیف")) compareCell.style.color = "red";
      else if (text.includes("متوسط")) compareCell.style.color = "orange";
      else if (text.includes("مناسب")) compareCell.style.color = "green";
    });
  }, [feature]);

  if (loading) {
    return (
      <div className="Kalbadi">
        <div className="kalbadi_tb">
          <h2 className='title'>ویژگی های کالبدی</h2>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>ویژگی</th>
                <th>مقدار</th>
                <th>میانگین محله</th>
                <th>مقایسه</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(4)].map((_, i) => (
                <tr key={i}>
                  <td className='td_icon'><i className="ri-sun-fill"></i></td>
                  <td><div className="skeleton-box"></div></td>
                  <td className='td_def'><div className="skeleton-box"></div></td>
                  <td className='td_def'><div className="skeleton-box"></div></td>
                  <td><div className="skeleton-box"></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="fani_tb">
          <h2 className='title'>ویژگی های فنی قطعه</h2>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>ویژگی</th>
                <th>مقدار</th>
                <th>تحلیل</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(4)].map((_, i) => (
                <tr key={i}>
                  <td className='td_icon'><i className="ri-sun-fill"></i></td>
                  <td><div className="skeleton-box"></div></td>
                  <td className='td_def'><div className="skeleton-box"></div></td>
                  <td className='td_def'><div className="skeleton-box"></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="Kalbadi">
        <div className="error-container">
          <h2>خطا در بارگذاری اطلاعات کالبدی</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!feature) {
    return (
      <div className="Kalbadi">
        <div className="error-container">
          <h2>اطلاعات کالبدی یافت نشد</h2>
        </div>
      </div>
    );
  }

  // استخراج داده‌ها براساس نوع منبع داده (API یا فایل محلی)
  const isFromApi = feature.object_id !== undefined;
  
  // محاسبه میانگین‌ها
  function getFirstValid(obj, keys, fallback = '...') {
    for (const key of keys) {
      if (obj && obj[key] !== undefined && obj[key] !== null && obj[key] !== '') {
        return obj[key];
      }
    }
    return fallback;
  }

  const avgArea = feature.mahalle_mean_area ?? '...';
  const avgFloors = feature.mahalle_mean_floors ?? '...';
  const avgUnitsPer10000m = feature.mahalle_mean_units ?? '...';
  const avgAge = feature.mahalle_mean_age ?? '...';

  // استخراج داده‌های اصلی
  const area = feature.area ? Math.round(feature.area) : 
               (feature.properties?.Shape_Area ? Math.round(feature.properties.Shape_Area) : 0);
  
  const floorCount = getFloorCount(feature);
  const unitCount = getUnitCount(feature);
  const ageCategory = getAgeCategory(feature);
  
  // محاسبه مقایسه‌ها
  const areaComparison = area < avgArea ? "ضعیف" : area < avgArea + 50 ? "کمی ضعیف" : "مناسب";
  const floorComparison = floorCount && floorCount < avgFloors ? "ضعیف" : 
                         floorCount && floorCount < avgFloors + 1 ? "کمی ضعیف" : "مناسب";
  const unitComparison = unitCount < avgUnitsPer10000m ? "ضعیف" : 
                        unitCount === avgUnitsPer10000m ? "متوسط" : "مناسب";
  const ageComparison = "مناسب";

  // استخراج سایر اطلاعات
  const malkiat = (feature.ownership_type === 1 || feature.properties?.malkiat === 1) ? "خصوصی" : "دولتی";
  const orientation = feature.orientation || "جنوبی";
  const perimeter = feature.perimeter || feature.properties?.bar;
  const facadeType = feature.facade_type || "سیمان";

  return (
    <div className="Kalbadi">
      <div className="kalbadi_tb">
        <h2 className='title'>ویژگی های کالبدی</h2>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>ویژگی</th>
              <th>مقدار</th>
              <th>میانگین محله</th>
              <th>مقایسه</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className='td_icon'><i className="ri-sun-fill"></i></td>
              <td>مساحت</td>
              <td className='td_def'>{area} متر</td>
              <td className='td_def'>{avgArea} متر</td>
              <td>{areaComparison}</td>
            </tr>
            <tr>
              <td className='td_icon'><i className="ri-building-fill"></i></td>
              <td>تعداد طبقات</td>
              <td className='td_def'>
                {floorCount !== null && floorCount !== undefined ? 
                  `${floorCount} طبقه` : 
                  'بدون مقدار'
                }
              </td>
              <td className='td_def'>{avgFloors} طبقه</td>
              <td>{floorCount !== null && floorCount !== undefined ? floorComparison : 'نامشخص'}</td>
            </tr>
            <tr>
              <td className='td_icon'><i className="ri-home-fill"></i></td>
              <td>واحد ها</td>
              <td className='td_def'>{unitCount} واحد</td>
              <td className='td_def'>{avgUnitsPer10000m} واحد هر 10,000 متر</td>
              <td>{unitComparison}</td>
            </tr>
            <tr>
              <td className='td_icon'><i className="ri-time-fill"></i></td>
              <td>قدمت</td>
              <td className='td_def'>{ageCategory}</td>
              <td className='td_def'>{avgAge}</td>
              <td>{ageComparison}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="fani_tb">
        <h2 className='title'>ویژگی های فنی قطعه</h2>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>ویژگی</th>
              <th>مقدار</th>
              <th>تحلیل</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className='td_icon'><i className="ri-compass-fill"></i></td>
              <td>جهت قطعه</td>
              <td className='td_def'>{orientation}</td>
              <td className='td_def'>نور گیری مناسب در صبح</td>
            </tr>
            <tr>
              <td className='td_icon'><i className="ri-ruler-fill"></i></td>
              <td>بر زمین</td>
              <td className='td_def'>
                {perimeter ? `${perimeter.toFixed(1)} متر` : "نامشخص"}
              </td>
              <td className='td_def'>امکان ایجاد قطعه کاربری تجاری</td>
            </tr>
            <tr>
              <td className='td_icon'><i className="ri-paint-fill"></i></td>
              <td>جنس نما</td>
              <td className='td_def'>{facadeType}</td>
              <td className='td_def'>13٪ از نمای محله سیمان است</td>
            </tr>
            <tr>
              <td className='td_icon'><i className="ri-user-fill"></i></td>
              <td>مالکیت</td>
              <td className='td_def'>{malkiat}</td>
              <td className='td_def'>۸۲٪ قطعه‌ها خصوصی‌اند</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Debug information (remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{ 
          marginTop: '20px', 
          padding: '10px', 
          backgroundColor: '#f0f0f0', 
          fontSize: '12px',
          fontFamily: 'monospace'
        }}>
          <h4>🐛 Debug Info:</h4>
          <p>Floor Count Sources:</p>
          <ul>
            <li>feature.floor_count: {JSON.stringify(feature.floor_count)}</li>
            <li>feature.tdad_tbqe: {JSON.stringify(feature.tdad_tbqe)}</li>
            <li>feature.floor_count_persian: {JSON.stringify(feature.floor_count_persian)}</li>
            <li>feature.properties?.tdad_tbqe: {JSON.stringify(feature.properties?.tdad_tbqe)}</li>
            <li>Final value: {JSON.stringify(floorCount)}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Kalbadi;