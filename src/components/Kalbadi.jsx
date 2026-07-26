import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import tahlil from '../components/packags/tahlil.js';
import "../style/Kalbadi.css";
import "../style/icon/remixicon.css";
// import OrientationAnalysis from 'react-orientation-analysis';

const Kalbadi = ({ parcelData }) => {
  const { id } = useParams();
  const [feature, setFeature] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedAnalysisIndex, setSelectedAnalysisIndex] = useState(null);
  const [mahallehAverages, setMahallehAverages] = useState(null);
  const [activeBox, setActiveBox] = useState(null);






  useEffect(() => {
    if (parcelData) {
      setFeature(parcelData);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`https://hominexx.liara.run/api/parcels/${parseInt(id)}/`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Error fetching data: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setFeature(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        loadFromLocalFile();
      });
  }, [id, parcelData]);


  useEffect(() => {
    if (!feature) return;
    const mahalleId = feature.mahalle_id || feature.properties?.mahalle_id;
    if (!mahalleId) return;
    fetch(`https://hominexx.liara.run/api/mahalles/${mahalleId}/`)
      .then(res => {
        if (!res.ok) throw new Error('خطا در دریافت اطلاعات محله');
        return res.json();
      })
      .then(data => {
        setMahallehAverages(data);
      })
      .catch(err => {
        setMahallehAverages(null);
      });
  }, [feature]);

  const loadFromLocalFile = () => {
    fetch("/BOJNORD.geojson")
      .then(res => res.json())
      .then(data => {
        const features = data.features;
        const matched = features.find(f => f.properties.OBJECTID === parseInt(id));
        if (matched) {
          setFeature({ properties: matched.properties, geometry: matched.geometry });
          setLoading(false);
        } else {
          throw new Error('قطعه در فایل محلی پیدا نشد');
        }
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  const getFloorCount = (feature) => {
    const floorCount =
      feature.floor_count ||
      feature.tdad_tbqe ||
      feature.floor_count_persian ||
      (feature.properties?.tdad_tbqe) ||
      null;


    return floorCount;
  };

  const getUnitCount = (feature) => {
    return feature.unit_count ||
      feature.properties?.tdad_vahed ||
      0;
  };

  const getAgeCategory = (feature) => {
    const ageCategory = feature.age_category || feature.properties?.qdmt || 1;

    switch (ageCategory) {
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

  const openModal = (randomIndex) => {
    setSelectedAnalysisIndex(randomIndex);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
  };

  function getFirstValid(obj, keys, fallback = '...') {
    for (const key of keys) {
      if (obj && obj[key] !== undefined && obj[key] !== null && obj[key] !== '') {
        return obj[key];
      }
    }
    return fallback;
  }

  function getFirstNumber(obj, fallback = '...') {
    if (!obj) return fallback;
    for (const key in obj) {
      if (typeof obj[key] === 'number' && !isNaN(obj[key])) {
        return obj[key];
      }
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        const nested = getFirstNumber(obj[key], null);
        if (nested !== null && nested !== undefined) return nested;
      }
    }
    return fallback;
  }



  if (loading) {
    return (
      <div className="Kalbadi">
        <div className="kalbadi_tb">
          <h2 className='title'>ویژگی های کالبدی</h2>
          <div className="table-scroll">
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
        </div>

        <div className="fani_tb">
          <h2 className='title'>ویژگی های فنی قطعه</h2>
          <div className="table-scroll">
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
          <h2>اطلاعات کالبدی یافت ند</h2>
        </div>
      </div>
    );
  }

  const isFromApi = feature.object_id !== undefined;

  const avgArea = (feature.mahalle_mean_area !== undefined && feature.mahalle_mean_area !== null)
    ? feature.mahalle_mean_area
    : '...';

  const avgFloors = (feature.mahalle_mean_floors !== undefined && feature.mahalle_mean_floors !== null)
    ? feature.mahalle_mean_floors
    : '...';

  const avgUnitsPer10000m = (feature.mahalle_mean_units !== undefined && feature.mahalle_mean_units !== null)
    ? feature.mahalle_mean_units
    : '...';

  const avgAge = (feature.mahalle_mean_age !== undefined && feature.mahalle_mean_age !== null)
    ? feature.mahalle_mean_age
    : '...';


  const area = feature.area ? Math.round(feature.area) :
    (feature.properties?.Shape_Area ? Math.round(feature.properties.Shape_Area) : 0);

  const floorCount = getFloorCount(feature);
  const unitCount = getUnitCount(feature);
  const qdmtLabels = {
    0: "بایر",
    1: "در حال ساخت",
    2: "۱ تا ۵",
    3: "۵ تا ۱۵",
    4: "۱۵ تا ۳۰",
    5: "۳۰ تا ۵۰",
    6: "بالای ۵۰"
  };

  const qdmtValue = feature.qdmt !== undefined && feature.qdmt !== null ? feature.qdmt : (feature.properties?.qdmt ?? null);
  const qdmtLabel = qdmtValue !== null && qdmtValue !== undefined && qdmtLabels.hasOwnProperty(qdmtValue)
    ? qdmtLabels[qdmtValue]
    : "نامشخص";

  const areaComparison = area > avgArea ? "بیشتر از میانگین محله" : "کمتر از میانگین محله";
  const floorComparison = floorCount > avgFloors ? "بیشتر از میانگین محله" : "کمتر از میانگین محله";
  const unitComparison = unitCount > avgUnitsPer10000m ? "بیشتر از میانگین محله" : "کمتر از میانگین محله";
  const ageComparison = avgAge !== '...' ? (feature.age_category > avgAge ? "بیشتر از میانگین محله" : "کمتر از میانگین محله") : "...";


  const malkiatLabels = {
    1: "خصوصی",
    2: "دولتی"
  };
  const malkiatValue = feature.malkiat !== undefined && feature.malkiat !== null ? feature.malkiat : (feature.properties?.malkiat ?? null);
  const malkiat = malkiatValue !== null && malkiatValue !== undefined && malkiatLabels.hasOwnProperty(malkiatValue)
    ? malkiatLabels[malkiatValue]
    : "نامشخص";

  const orientationLabels = {
    1: "شمالی",
    2: "جنوبی",
    3: "شرقی",
    4: "غربی",
    5: "دونبش"
  };
  const orientationValue = feature.jht_qte !== undefined && feature.jht_qte !== null ? feature.jht_qte : (feature.properties?.jht_qte ?? null);
  const orientation = orientationValue !== null && orientationValue !== undefined && orientationLabels.hasOwnProperty(orientationValue)
    ? orientationLabels[orientationValue]
    : "نامشخص";
  const perimeter = feature.properties?.bar_qte;
  const facadeLabels = {
    1: "سنگی",
    2: "آجری",
    3: "ترکیبی",
    4: "کامپوزیت",
    5: "سیمانی",
    6: "بدون نما",
    7: "درحال ساخت",
    8: "مغازه",
    9: "شیشه ای"
  };
  const facadeValue = feature.nama !== undefined && feature.nama !== null ? feature.nama : (feature.properties?.nama ?? null);
  const facadeType = facadeValue !== null && facadeValue !== undefined && facadeLabels.hasOwnProperty(facadeValue)
    ? facadeLabels[facadeValue]
    : "نامشخص";


  const toggleBox = (index) => {
    setActiveBox(activeBox === index ? null : index);
  };


  return (
    <div className="Kalbadi">
      {mahallehAverages && (
        <pre style={{ background: '#f5f5f5', color: '#333', direction: 'ltr', textAlign: 'left', padding: '10px', borderRadius: '6px', fontSize: '12px', marginBottom: '16px' }}>
          {JSON.stringify(mahallehAverages, null, 2)}
        </pre>
      )}
      <div className="acardionkalbadi">
        <h2 className='title'>ویژگی های کالبدی</h2>
        <div className={`acBox ${activeBox === 0 ? "active" : ""}`} onClick={() => toggleBox(0)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-custom-size"></i> مساحت : {area} متر</h2>
          <p>میانگین محله : {avgArea} متر</p>
          <p>مقایسه با محله : {areaComparison}</p>
        </div>
        <div className={`acBox ${activeBox === 1 ? "active" : ""}`} onClick={() => toggleBox(1)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-building-line"></i> تعداد طبقات : {floorCount === 100
            ? 'بایر'
            : (floorCount !== null && floorCount !== undefined && floorCount !== 0
              ? `${floorCount} طبقه`
              : 'همکف')}</h2>
          <p>میانگین محله : {avgFloors} طبقه</p>
          <p>مقایسه با محله : {floorComparison}</p>
        </div>
        <div className={`acBox ${activeBox === 2 ? "active" : ""}`} onClick={() => toggleBox(2)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-home-3-line"></i> تعداد واحد ها : {unitCount === 100
            ? 'بایر'
            : (unitCount !== null && unitCount !== undefined && unitCount !== 0
              ? `${unitCount} واحد`
              : 'همکف')}</h2>
          <p>میانگین محله : {avgUnitsPer10000m} واحد</p>
          <p>مقایسه با محله : {unitComparison}</p>
        </div>
        <div className={`acBox ${activeBox === 3 ? "active" : ""}`} onClick={() => toggleBox(3)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-calendar-schedule-line"></i> قدمت : {qdmtLabel}</h2>
          <p>میانگین محله : {avgAge}</p>
          <p>مقایسه با محله : {unitComparison}</p>
        </div>
        <h2 className='title'>ویژگی های فنی</h2>
        <div className={`acBox ${activeBox === 4 ? "active" : ""}`} onClick={() => toggleBox(4)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-compass-line"></i> جهت قطعه : {orientation}</h2>
          {/* <p>{tahlil.TahlilJT(orientation, floorCount)}</p> */}
          <button className="btn-analysis" onClick={() => openModal(tahlil.TahlilJT(orientation, floorCount))}>مشاهده تحلیل</button>
        </div>
        <div className={`acBox ${activeBox === 5 ? "active" : ""}`} onClick={() => toggleBox(5)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-ruler-line"></i> بر زمین : {perimeter ? `${perimeter.toFixed(1)} متر` : "نامشخص"}</h2>
          {/* <p>{tahlil.TahlilBR(perimeter)}</p> */}
          <button className="btn-analysis" onClick={() => openModal(tahlil.TahlilBR(perimeter))}>مشاهده تحلیل</button>
        </div>
        <div className={`acBox ${activeBox === 6 ? "active" : ""}`} onClick={() => toggleBox(6)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-paint-brush-line"></i> جنس نما : {facadeType}</h2>
          <button className="btn-analysis" onClick={() => openModal(tahlil.TahlilJN(facadeType))}>مشاهده تحلیل</button>
        </div>
        <div className={`acBox ${activeBox === 7 ? "active" : ""}`} onClick={() => toggleBox(7)}>
          <h2><i className="ri-arrow-down-s-line"></i> <i className="ri-file-user-line"></i> مالکیت : {malkiat}</h2>
          <button className="btn-analysis" onClick={() => openModal(tahlil.TahlilMK(malkiat))}>مشاهده تحلیل</button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-content">
              {selectedAnalysisIndex}
            </div>
            <button className="btn-close" onClick={closeModal}>باشه</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Kalbadi;