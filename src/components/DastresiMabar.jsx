import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon, Polyline, useMap } from 'react-leaflet';
import { Mosaic } from "react-loading-indicators";
import 'leaflet/dist/leaflet.css';
import '../style/DastresiMabar.css';

const FitBounds = ({ bounds }) => {
  const map = useMap();
  React.useEffect(() => {
    if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, {
        padding: [100, 100],
        maxZoom: 18,
        minZoom: 20,
        animate: true
      });
    }
  }, [bounds, map]);
  return null;
};

const DastresiMabarMap = ({ parcelData }) => {
  const [mabars, setMabars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showQualityPopup, setShowQualityPopup] = useState(false); // state برای پاپ‌آپ کیفیت
  const boundsRef = useRef([]);

  useEffect(() => {
    if (!parcelData) return;


    const fetchMabars = async () => {
      try {
        const mabarIdsRaw = parcelData.properties.mabar_id;
        if (!mabarIdsRaw) {
          setMabars([]);
          setLoading(false);
          return;
        }

        const mabarIds = mabarIdsRaw
          .split('_')
          .map(id => id.trim())
          .filter(id => id !== '');



        const response = await fetch('https://hominex-backend.ir/mabar-simple/?format=json', {
          signal: AbortSignal.timeout(10000),
        });
        if (!response.ok) throw new Error('خطا در دریافت معابر');

        const allMabars = await response.json();



        const mabarArray = allMabars.results && Array.isArray(allMabars.results) ? allMabars.results : [];

        
        if (!Array.isArray(mabarArray)) {
          setMabars([]);
          setLoading(false);
          return;
        }

        // Filter و parse امن معابر
        const filteredMabars = mabarArray
          .filter(m => {
            const mabarId = m.properties?.mabar_id;

            if (!mabarId || typeof mabarId !== 'string') {
              console.warn('[DastresiMabar] bad mabarId:', mabarId, 'for m.id=', m.id);
              return false;
            }

            const mabarIdList = mabarId.split('_').map(id => id.trim());

            const match = mabarIds.some(id =>
              mabarIdList.some(mid =>
                mid === id ||                    // رشته‌ای دقیق
                mid === id.replace(/^0+/, '') || // حذف صفر اول از parcelData
                parseInt(mid, 10) === parseInt(id, 10) // مقایسه عددی
              )
            );

            return match;
          })
          .map(m => {
            let geom = null;
            try {
              if (m.geometry_json) {
                geom = JSON.parse(m.geometry_json);
              } else if (m.geometry) {
                geom = m.geometry; // اگر geometry مستقیم موجوده
              } else {
                console.warn('[DastresiMabar] no geometry_json or geometry for m.id=', m.id);
              }
            } catch (e) {
              console.error('[DastresiMabar] JSON.parse failed for mabar', m.id, m.geometry_json, e);
            }

            return { ...m, geometry: geom };
          });


        setMabars(filteredMabars);
        setLoading(false);

      } catch (err) {
        setMabars([]);
        setLoading(false);

      }
    };

    fetchMabars();
  }, [parcelData]);

  if (!parcelData) return <div>در حال بارگذاری اطلاعات نقشه...</div>;
  if (loading) return (
    <div className='DastresiMabar'>
      <div className="title">
        <h2>مشخصات معابر قطعه</h2>
      </div>
      <p>
        در نقشه زیر امکان مشاهده معابر اطراف قطعه مد نظر وجود دارد.
        شما با کلیک بر روی معبر مد نظر میتوانید اطلاعات مربوط به آن معبر را در همین صفحه مشاهده کنید.
      </p>
      <br /><br /><br /><br /><br /><br /><br />
      <Mosaic color="#31aecc" size="medium" text="" textColor="" />
    </div>
  );

  boundsRef.current = [];
  const addBounds = (geometry) => {
    if (!geometry || !geometry.coordinates) {
      return;
    }
    const { type, coordinates } = geometry;
    if (type === 'Point' && coordinates.length >= 2) {
      boundsRef.current.push([coordinates[1], coordinates[0]]);
    } else if (type === 'Polygon' && coordinates[0]?.length) {
      coordinates[0].forEach(coord => boundsRef.current.push([coord[1], coord[0]]));
    }
  };

  function trafiktext(ntrafik) {
    switch (ntrafik) {
      case 1:
        return ('خیلی روان')
      case 2:
        return ('روان')
      case 3:
        return ('مناسب')
      case 4:
        return ('شلوغ')
      case 5:
        return ('خیلی شلوغ')
    }
  }

  function selseletext(nselsele) {
    switch (nselsele) {
      case 1:
        return ('بزرگراه')
      case 2:
        return ('شریانی اصلی')
      case 3:
        return ('شریانی فرعی')
      case 4:
        return ('محلی اصلی')
      case 5:
        return ('محلی فرعی')

    }
  }

  const getHierarchyColor = (hierarchy) => {
    switch (hierarchy) {
      case 1: return '#aaff99'; // آبی
      case 2: return '#99c3ff'; // سفید
      case 3: return '#ffffff'; // سبز
      case 4: return '#ffd466'; // نارنجی
      case 5: return '#f5897d'; // قرمز
      default: return '#dfe8e8'; // رنگ پیش‌فرض
    }
  };

  addBounds(parcelData.geometry);
  mabars.forEach(m => addBounds(m.geometry));

  return (
    <div className='DastresiMabar'>
      <div className="title">
        <h2>مشخصات معابر قطعه</h2>
      </div>
      <p>
        در نقشه زیر امکان مشاهده معابر اطراف قطعه مد نظر وجود دارد.
        شما با کلیک بر روی معبر مد نظر میتوانید اطلاعات مربوط به آن معبر را در همین صفحه مشاهده کنید.
      </p>
      <MapContainer center={[37.47184671324957, 57.342173427364706]} zoom={30} scrollWheelZoom={true} className='mabarmap'>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />

        {parcelData.geometry.type === 'Point' ? (
          <Marker position={[parcelData.geometry.coordinates[1], parcelData.geometry.coordinates[0]]}>
            <Popup>{parcelData.properties.nama || 'قطعه انتخابی'}</Popup>
          </Marker>
        ) : (
          <Polygon positions={parcelData.geometry.coordinates[0].map(c => [c[1], c[0]])} pathOptions={{
            color: "#dfe8e8",
            weight: 1,
            fillColor: "#dfe8e8",
            fillOpacity: 0.2
          }}>
            <Popup>{parcelData.properties.nama || 'قطعه انتخابی'}</Popup>
          </Polygon>
        )}

        {mabars.map(m => {
          const geom = m.geometry;
          if (!geom || !geom.coordinates) return null;

          if (geom.type === 'Point') {
            return (
              <Marker key={m.id} position={[geom.coordinates[1], geom.coordinates[0]]}>
                <Popup>
                  <div>
                    <strong>{m.properties?.Name || `معبر ${m.properties?.OBJECTID}`}</strong><br />
                    <span>عرض: {m.properties?.Width} متر</span><br />
                    <span>
                      کیفیت: {m.properties?.keyfiat_ma} از 50{' '}
                      <i
                        className="ri-error-warning-line"
                        style={{ cursor: 'pointer', marginRight: '5px' }}
                        onClick={() => setShowQualityPopup(true)}
                      ></i>
                    </span><br />
                    <span>ترافیک: {trafiktext(trafiktext(m.properties?.trafic))} </span><br />
                    <span>سلسله مراتب: {selseletext(m.properties?.Hierarchy)}</span>
                  </div>
                </Popup>
              </Marker>
            );
          }
          if (geom.type === 'Polygon') {
            return (
              <Polyline
                key={m.id}
                positions={geom.coordinates[0].map(c => [c[1], c[0]])}
                pathOptions={{
                  color: getHierarchyColor(m.properties?.trafic),
                  weight: 12,
                  opacity: 0.6
                }}
              >
                <Popup>
                  <div>
                    <strong>{m.properties?.Name || `معبر ${m.id}`}</strong><br />
                    <span>عرض: {m.properties?.Width} متر</span><br />
                    <span>
                      کیفیت: {m.properties?.keyfiat_ma} از 50{' '}
                      <i
                        className="ri-error-warning-line"
                        style={{ cursor: 'pointer', marginRight: '5px' }}
                        onClick={() => setShowQualityPopup(true)}
                      ></i>
                    </span><br />
                    <span>ترافیک: {trafiktext(m.properties?.trafic)} </span><br />
                    <span>سلسله مراتب: {selseletext(m.properties?.Hierarchy)}</span>
                  </div>
                </Popup>
              </Polyline>
            );
          }

          if (geom.type === 'LineString') {
            return (
              <Polyline
                key={m.id}
                positions={geom.coordinates.map(c => [c[1], c[0]])}
                pathOptions={{
                  color: getHierarchyColor(m.properties?.trafic),
                  weight: 12,
                  opacity: 0.6
                }}
              >
                <Popup>
                  <div>
                    <strong>{m.properties?.Name || `معبر ${m.id}`}</strong><br />
                    <span>عرض: {m.properties?.Width} متر</span><br />
                    <span>
                      کیفیت: {m.properties?.keyfiat_ma} از 50{' '}
                      <i
                        className="ri-error-warning-line"
                        style={{ cursor: 'pointer', marginRight: '5px' }}
                        onClick={() => setShowQualityPopup(true)}
                      ></i>
                    </span><br />
                    <span>ترافیک: {trafiktext(m.properties?.trafic)} </span><br />
                    <span>سلسله مراتب: {selseletext(m.properties?.Hierarchy)}</span>
                  </div>
                </Popup>
              </Polyline>
            );
          }



          if (geom.type === 'MultiLineString') {
            return geom.coordinates.map((line, idx) => (
              <Polyline
                key={`${m.id}-${idx}`}
                positions={line.map(c => [c[1], c[0]])}
                pathOptions={{
                  color: getHierarchyColor(m.properties?.trafic),
                  weight: 12,
                  opacity: 0.6
                }}
              >
                <Popup>
                  <div>
                    <strong>{m.properties?.Name || `معبر ${m.id}`}</strong><br />
                    <span>عرض: {m.properties?.Width} متر</span><br />
                    <span>
                      کیفیت: {m.properties?.keyfiat_ma} از 50{' '}
                      <i
                        className="ri-error-warning-line"
                        style={{ cursor: 'pointer', marginRight: '5px' }}
                        onClick={() => setShowQualityPopup(true)}
                      ></i>
                    </span><br />
                    <span>ترافیک: {trafiktext(m.properties?.trafic)} </span><br />
                    <span>سلسله مراتب: {selseletext(m.properties?.Hierarchy)}</span>
                  </div>
                </Popup>
              </Polyline>
            ));
          }

          return null;
        })}

        <FitBounds bounds={boundsRef.current} />

        {showQualityPopup && (
          <div className="poplight center_center">
            <div className="popbox">
              <p className="text-lg mb-6">«برای ارزیابی کیفیت معابر، شاخص‌هایی چون کف‌سازی، عرض مسیر، وجود پیاده‌رو، سبزینگی، نحوه استقرار ساختمان‌ها و روشنایی مورد بررسی قرار گرفته و به هر معبر نمره‌ای از ۵۰ اختصاص داده شده است.»</p>
              <div className="flex justify-center gap-4">
                <button
                  className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                  onClick={() => setShowQualityPopup(false)}
                >
                  بستن
                </button>
              </div>
            </div>
          </div>
        )}
      </MapContainer>
    </div>
  );
};

export default DastresiMabarMap;
