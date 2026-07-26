import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { loadCss } from 'esri-loader';
import Graphic from "@arcgis/core/Graphic";
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import WebTileLayer from "@arcgis/core/layers/WebTileLayer";
import Basemap from "@arcgis/core/Basemap";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import "@arcgis/core/assets/esri/themes/light/main.css";
import { Mosaic } from "react-loading-indicators";
import '../style/SelectOfMap.css';

// 🚀 کانفیگ‌های بهینه‌سازی
const CONFIG = {
  API_BASE_URL: 'https://hominex-backend.ir/api',
  INITIAL_PAGE_SIZE: 2000, // افزایش اندازه صفحه برای کاهش تعداد درخواست‌ها
  CHUNK_SIZE: 100, // تعداد گرافیک‌هایی که هر بار به نقشه اضافه می‌شوند
  RENDER_DELAY: 50, // تاخیر بین هر chunk
  CACHE_DURATION: 900000, // 15 دقیقه
};

const SimpleMap = () => {
  const viewRef = useRef(null);
  const mapRef = useRef(null);
  const parcelsLayerRef = useRef(null);
  const labelLayerRef = useRef(null);
  const neighborhoodsLayerRef = useRef(null); // برای دسترسی به layer محلات
  const loadingControllerRef = useRef(null); // برای کنترل cancel کردن درخواست‌ها
  const renderLabelsRef = useRef(null); // برای دسترسی به تابع renderLabels در useEffect
  const [neighborhoods, setNeighborhoods] = useState([]);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(null);
  const [zoomedNeighborhood, setZoomedNeighborhood] = useState(null);
  const [loading, setLoading] = useState(false);
  const [allParcels, setAllParcels] = useState([]);
  const [isLoadingParcels, setIsLoadingParcels] = useState(false);
  const [showLightbox, setShowLightbox] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showPopup, setShowPopup] = useState(false);
  const [popupContent, setPopupContent] = useState({ pelak: '', landuse_type_name: '' });
  const basemapRef = useRef(null);

  // 🌓 دریافت theme از localStorage (همان که در header تنظیم می‌شود)
  const [currentTheme, setCurrentTheme] = useState(() => {
    // چک کردن theme از localStorage و body
    const stored = localStorage.getItem('theme');
    const bodyHasDark = document.body.classList.contains('dark');
    
    // اگه هیچکدوم نداریم، از body class استفاده می‌کنیم
    if (!stored) {
      return bodyHasDark ? 'dark' : 'light';
    }
    return stored;
  });

  // 🌓 گوش دادن به تغییرات theme از header
  useEffect(() => {
    const handleThemeChange = () => {
      // چک کردن theme از localStorage (روش اصلی)
      const themeFromStorage = localStorage.getItem('theme');
      // چک کردن از body class (روش جایگزین)
      const themeFromBody = document.body.classList.contains('dark') ? 'dark' : 'light';
      
      // اولویت با localStorage
      const newTheme = themeFromStorage || themeFromBody;
      
      // اگر theme تغییر کرده باشه
      if (newTheme !== currentTheme) {
        setCurrentTheme(newTheme);
      }
      
      // تغییر basemap (برعکس!)
      if (mapRef.current && basemapRef.current) {
        const isHeaderDark = newTheme === 'dark';
        const isMapDark = !isHeaderDark;  // 🔄 برعکس header!
        
        const newBasemap = new Basemap({
          baseLayers: [isMapDark ? basemapRef.current.dark : basemapRef.current.light],
          id: isMapDark ? "dark-basemap" : "light-basemap"
        });
        mapRef.current.basemap = newBasemap;
        
        // ✨ آپدیت لیبل‌ها و مرزهای محلات (بر اساس map theme نه header!)
        if (renderLabelsRef.current) {
          renderLabelsRef.current();
        }
        
        // آپدیت مرزهای محلات
        if (neighborhoodsLayerRef.current) {
          neighborhoodsLayerRef.current.graphics.forEach(g => {
            const isSelected = g.attributes.isSelected;
            if (isSelected) {
              // محله انتخاب شده
              g.symbol = {
                type: "simple-fill",
                color: isMapDark 
                  ? [50, 120, 200, 0.25]
                  : [80, 150, 255, 0.20],
                outline: { 
                  color: isMapDark ? [100, 180, 255, 1] : [30, 100, 200, 1],
                  width: 3.5
                }
              };
            } else {
              // محلات عادی - خط چین با بک‌گراند
              g.symbol = {
                type: "simple-fill",
                color: isMapDark 
                  ? [40, 40, 40, 0.25]     // خاکستری تیره شفاف در Map Dark (برای لیبل سفید)
                  : [80, 80, 81, 0.15],    // خاکستری تیره شفاف در Map Light
                outline: { 
                  color: isMapDark 
                    ? [255, 255, 255, 0.9]  // سفید در Map Dark
                    : [80, 80, 81, 0.9],    // خاکستری تیره در Map Light
                  width: 2.5,
                  style: "dash"
                }
              };
            }
          });
        }
        
        // ✨ آپدیت رنگ قطعات
        if (parcelsLayerRef.current) {
          parcelsLayerRef.current.graphics.forEach(g => {
            g.symbol = {
              type: "simple-fill",
              color: isMapDark 
                ? [255, 255, 255, 0.4]  // سفید شفاف در Dark Mode
                : [80, 80, 81, 0.30],    // خاکستری تیره در Light Mode
              outline: { 
                color: isMapDark 
                  ? [255, 255, 255, 0.9]  // مرز سفید در Dark Mode
                  : [80, 80, 81, 0.8],     // مرز خاکستری در Light Mode
                width: 1.5 
              }
            };
          });
        }
      }
    };

    // اولین بار فوراً اجرا کن
    handleThemeChange();

    // بررسی theme هر 300ms (برای همگام‌سازی با header)
    const themeInterval = setInterval(handleThemeChange, 300);
    
    // گوش دادن به storage events (وقتی localStorage تغییر می‌کنه)
    window.addEventListener('storage', handleThemeChange);

    return () => {
      clearInterval(themeInterval);
      window.removeEventListener('storage', handleThemeChange);
    };
  }, [currentTheme]);

  // 🚀 تابع کمکی برای اضافه کردن گرافیک‌ها به صورت chunk
  const addGraphicsInChunks = useCallback(async (graphics) => {
    if (!parcelsLayerRef.current) return;

    for (let i = 0; i < graphics.length; i += CONFIG.CHUNK_SIZE) {
      const chunk = graphics.slice(i, i + CONFIG.CHUNK_SIZE);
      
      // استفاده از requestAnimationFrame برای بهینه‌سازی رندرینگ
      await new Promise((resolve) => {
        requestAnimationFrame(() => {
          if (parcelsLayerRef.current) {
            parcelsLayerRef.current.addMany(chunk);
          }
          setTimeout(resolve, CONFIG.RENDER_DELAY);
        });
      });
    }
  }, []);

  // 🚀 بهینه‌سازی شده: Progressive Loading (بدون cache فعلاً)
  const loadParcelsForNeighborhoodOnDemand = useCallback(async (mahalleId) => {
    if (!parcelsLayerRef.current) return;
    
    // لغو درخواست قبلی اگر وجود داشته باشد
    if (loadingControllerRef.current) {
      loadingControllerRef.current.abort();
    }
    
    loadingControllerRef.current = new AbortController();
    const signal = loadingControllerRef.current.signal;
    
    setIsLoadingParcels(true);
    parcelsLayerRef.current.removeAll();

    let page = 1;
    let hasMore = true;
    let firstGraphicAdded = false;

    while (hasMore && !signal.aborted) {
      try {
        const apiUrl = `${CONFIG.API_BASE_URL}/parcels-geojson/?page=${page}&page_size=${CONFIG.INITIAL_PAGE_SIZE}&mahalle_ID=${mahalleId}`;
        const response = await fetch(apiUrl, { signal });
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const features = data.features || [];

        if (features.length > 0) {
          // تبدیل features به graphics با رنگ‌های واضح و زیبا
          const graphics = features.map((feature, idx) => {
            let rings = feature.geometry.coordinates[0];
            if (feature.geometry.type === "MultiPolygon") {
              rings = feature.geometry.coordinates[0][0];
            }
            
            // تشخیص theme برای رنگ‌بندی قطعات - برعکس!
            const headerTheme = localStorage.getItem('theme') || 'dark';
            const isDark = headerTheme !== 'dark';  // 🔄 Map برعکس header!
            
            return new Graphic({
              geometry: { type: "polygon", rings },
              attributes: {
                object_id: feature.properties?.OBJECTID || idx,
                mahalle_ID: mahalleId,
                pelak: feature.properties?.pelak || 'نامشخص',
                landuse_type_name: feature.properties?.landuse_name || 'نامشخص'
              },
              symbol: {
                type: "simple-fill",
                // رنگ پر کننده
                color: isDark 
                  ? [255, 255, 255, 0.4]  // سفید شفاف در dark mode
                  : [80, 80, 81, 0.30],    // خاکستری تیره در light mode
                outline: { 
                  // مرز
                  color: isDark 
                    ? [255, 255, 255, 0.9]  // مرز سفید در dark mode
                    : [80, 80, 81, 0.8],     // مرز خاکستری در light mode
                  width: 1.5 
                }
              }
            });
          });

          // 🚀 Progressive Rendering: اضافه کردن به صورت chunk
          await addGraphicsInChunks(graphics);

          // لودینگ را بعد از اولین chunk خاموش کن
          if (!firstGraphicAdded && graphics.length > 0) {
            firstGraphicAdded = true;
            setIsLoadingParcels(false);
          }
        }

        if (data.pagination?.has_next) {
          page++;
        } else {
          hasMore = false;
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        hasMore = false;
      }
    }

    if (!firstGraphicAdded) setIsLoadingParcels(false);
  }, [addGraphicsInChunks]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initMap = async () => {
      if (viewRef.current) return;
      await loadCss();

      const neighborhoodsLayer = new GraphicsLayer({ title: "محلات" });
      neighborhoodsLayerRef.current = neighborhoodsLayer;
      
      const parcelsLayer = new GraphicsLayer({ title: "قطعات" });
      parcelsLayerRef.current = parcelsLayer;

      const labelLayer = new GraphicsLayer({ title: "Labels", listMode: "hide-children" });
      labelLayerRef.current = labelLayer;

      // 🌍 نقشه فارسی با جزئیات کامل خانه‌ها و ساختمان‌ها
      
      // Light Mode - OpenStreetMap با جزئیات کامل ساختمان‌ها
      const lightTileLayer = new WebTileLayer({
        urlTemplate: "https://{subDomain}.tile.openstreetmap.org/{level}/{col}/{row}.png",
        subDomains: ["a", "b", "c"],
        copyright: "© OpenStreetMap contributors"
      });

      // Dark Mode - CartoDB Dark با رنگ‌بندی زیبا
      const darkTileLayer = new WebTileLayer({
        urlTemplate: "https://{subDomain}.basemaps.cartocdn.com/dark_all/{level}/{col}/{row}{r}.png",
        subDomains: ["a", "b", "c", "d"],
        copyright: "© CartoDB © OpenStreetMap contributors"
      });

      // تشخیص theme فعلی (مطابق با header)
      const storedTheme = localStorage.getItem('theme');
      const bodyHasDark = document.body.classList.contains('dark');
      const headerTheme = storedTheme || (bodyHasDark ? 'dark' : 'light');
      const isHeaderDark = headerTheme === 'dark';
      const isMapDark = !isHeaderDark;  // 🔄 Map برعکس header!
      
      // ساخت basemap برعکس header
      const basemap = new Basemap({ 
        baseLayers: [isMapDark ? darkTileLayer : lightTileLayer],
        id: isMapDark ? "dark-basemap" : "light-basemap"
      });
      basemapRef.current = { light: lightTileLayer, dark: darkTileLayer };
      
      const map = new Map({ basemap, layers: [neighborhoodsLayer, parcelsLayer, labelLayer] });
      mapRef.current = map; // ذخیره reference

      const view = new MapView({
        container: "viewDiv",
        map,
        center: [57.329, 37.4722],
        zoom: 14.5,
        constraints: { minZoom: 12, maxZoom: 45 }
      });

      viewRef.current = view;
      await view.when();

      view.highlightOptions = { color: [0, 0, 0, 0], haloOpacity: 0, fillOpacity: 0 };

      // 🚀 بهینه‌سازی: استفاده از AbortController برای محلات
      const neighborhoodsController = new AbortController();
      
      try {
        const resp = await fetch(`${CONFIG.API_BASE_URL}/mahalles/`, {
          signal: neighborhoodsController.signal
        });
        const data = await resp.json();
        if (!isMounted) return;
        const neighborhoodsData = data.results || [];
        setNeighborhoods(neighborhoodsData);

        // تابع تبدیل کاراکترهای عربی به فارسی
        const fixPersianText = (text) => {
          if (!text) return text;
          return text
            .replace(/ي/g, "ی") // ی عربی
            .replace(/ك/g, "ک") // ک عربی
            .replace(/\u200C/g, ""); // حذف نیم‌فاصله (ZWNJ)
        };



        // محله‌ها با مرزهای واضح و رنگ‌بندی زیبا
        neighborhoodsData.forEach(neigh => {
          try {
            const ring = neigh.geometry?.coordinates?.[0];
            if (!Array.isArray(ring) || ring.length <= 2) return;

            const name = fixPersianText(neigh.properties?.Name) || `محله ${neigh.id}`;
            const mahalleID = neigh.properties?.mahalle_ID || neigh.id;

            // تشخیص theme فعلی برای رنگ مرزها - برعکس!
            const headerTheme = localStorage.getItem('theme') || 'dark';
            const isDark = headerTheme !== 'dark';  // 🔄 Map برعکس header!

            const graphic = new Graphic({
              geometry: { type: "polygon", rings: [ring] },
              attributes: { name, mahalle_ID: mahalleID, isSelected: false },
              symbol: {
                type: "simple-fill",
                color: isDark 
                  ? [40, 40, 40, 0.25]     // خاکستری تیره شفاف در Dark Mode (برای لیبل سفید)
                  : [80, 80, 81, 0.15],    // خاکستری تیره شفاف در Light Mode
                outline: { 
                  color: isDark 
                    ? [255, 255, 255, 0.9]  // سفید در Dark Mode
                    : [80, 80, 81, 0.9],    // خاکستری تیره در Light Mode
                  width: 2.5,
                  style: "dash" // خط چین
                }
              }
            });

            neighborhoodsLayer.add(graphic);
          } catch { }
        });
      } catch (error) {
        // خطا در لود محلات
      }


      // 🚀 تابع debounce برای بهینه‌سازی renderLabels
      let renderLabelsTimeout;
      const debouncedRenderLabels = () => {
        clearTimeout(renderLabelsTimeout);
        renderLabelsTimeout = setTimeout(() => renderLabels(), 50); // کاهش به 50ms برای smooth تر شدن
      };

      // ✅ تابع برای رندر و آپدیت لیبل‌های محلات (ساده و واضح)
      const renderLabels = () => {
        // پاک کردن لیبل‌های قبلی
        document.querySelectorAll(".map-label").forEach(el => el.remove());
        
        // اگر zoom کم است، لیبل‌ها رو نشون نده
        if (view.zoom < 13) {
          return;
        }

        // استفاده از requestAnimationFrame برای بهینه‌سازی رندرینگ
        requestAnimationFrame(() => {
          neighborhoodsLayer.graphics.forEach(graphic => {
            const name = graphic.attributes?.name;
            const isSelected = graphic.attributes?.isSelected;
            
            // اگر این محله انتخاب شده، لیبلش رو نشون نده (فقط این محله)
            if (isSelected) {
              return; // skip این محله
            }
            
            if (!name) return;

            const center = graphic.geometry.centroid || graphic.geometry.extent.center;
            const screenPoint = view.toScreen(center);

            // تشخیص theme فعلی (مستقیم از localStorage) - برعکس!
            const currentThemeFromStorage = localStorage.getItem('theme') || 'dark';
            const isHeaderDark = currentThemeFromStorage === 'dark';
            const isDark = !isHeaderDark;  // 🔄 Map برعکس header!

            const labelDiv = document.createElement("div");
            labelDiv.className = "map-label";
            labelDiv.style.position = "absolute";
            labelDiv.style.left = `${screenPoint.x}px`;
            labelDiv.style.top = `${screenPoint.y}px`;
            
            // 🎨 استایل لیبل - فقط text با افکت 3D (بدون background)
            labelDiv.style.padding = "0";
            labelDiv.style.fontSize = "14px";
            labelDiv.style.fontWeight = "800";
            
            // 🌈 افکت 3D فقط روی text
            if (isDark) {
              // 🌙 Dark Mode - سفید با سایه‌های طلایی
              labelDiv.style.color = "#ffff"; // سفید
              labelDiv.style.textShadow =  `
rgb(255 255 255) 0px 1px 0px, rgb(0 0 0) 0px 2px 0px, rgb(0 0 0) 0px 3px 0px, rgb(0 0 0) 0px 4px 0px, rgb(0 0 0) 0px 5px 0px, rgba(255, 215, 0, 0) 0px 6px 10px, rgb(0 0 0 / 40%) 0px 8px 20px
              `
            } else {
              // ☀️ Light Mode - زرد با سایه‌های قرمز/نارنجی
              labelDiv.style.color = "rgb(80 80 81)"; // زرد روشن
              labelDiv.style.textShadow = `
                0 1px 0 rgb(71 71 71),
                0 2px 0 rgb(255 255 255),
                0 3px 0 rgb(71 71 71),
                0 4px 0 rgb(255 255 255),
                0 5px 0 rgb(255 255 255),
                0 6px 10px rgb(255 215 0 / 0%),
                0 8px 20px rgba(244, 67, 54, 0.4)
              `;
            }
            
            // 🎭 Transform برای افکت بیشتر
            labelDiv.style.transform = "translate(-50%, -50%) translateY(-3px)";
            
            // استایل‌های مشترک
            labelDiv.style.fontFamily = "'Vazirmatn', 'Segoe UI', Tahoma, Arial, sans-serif";
            labelDiv.style.pointerEvents = "none";
            labelDiv.style.whiteSpace = "nowrap";
            labelDiv.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
            labelDiv.style.letterSpacing = "0.5px";
            labelDiv.style.lineHeight = "1.5";
            labelDiv.style.userSelect = "none";
            labelDiv.style.WebkitFontSmoothing = "antialiased";
            labelDiv.innerHTML = name;

            view.container.appendChild(labelDiv);
          });
        });
      };

      // ذخیره تابع در ref برای دسترسی از useEffect
      renderLabelsRef.current = renderLabels;


      // وقتی نقشه آماده شد
      view.when(() => {
        renderLabels();

        // ✨ آپدیت لیبل‌ها با هر تغییری (حرکت، zoom, rotate)
        view.watch("extent", () => {
          renderLabels(); // فوری و مستقیم
        });
        
        // آپدیت حین drag کردن نقشه
        let dragUpdateInterval;
        view.on("drag", () => {
          if (!dragUpdateInterval) {
            dragUpdateInterval = setInterval(() => {
              renderLabels();
            }, 100); // هر 100ms حین drag
          }
        });
        
        // توقف آپدیت وقتی drag تمام شد
        view.watch("interacting", (isInteracting) => {
          if (!isInteracting && dragUpdateInterval) {
            clearInterval(dragUpdateInterval);
            dragUpdateInterval = null;
            renderLabels(); // یک آپدیت نهایی
          }
        });
        
        // آپدیت لیبل‌ها بعد از هر حرکت که تمام شد
        view.watch("stationary", (isStationary) => {
          if (isStationary) {
            renderLabels();
          }
        });
      });




      const toggleLabelsVisibility = () => {
        const zoom = view.zoom;
        labelLayer.visible = zoom >= 15;
      };
      view.watch("zoom", toggleLabelsVisibility);
      toggleLabelsVisibility();

      view.on("click", async (event) => {
        const response = await view.hitTest(event);

        const parcelResult = response.results.find(r => r.graphic && r.graphic.layer === parcelsLayer);
        if (parcelResult) {
          const parcelGraphic = parcelResult.graphic;

          // تشخیص theme فعلی - برعکس!
          const headerTheme = localStorage.getItem('theme') || 'dark';
          const isDark = headerTheme !== 'dark';  // 🔄 Map برعکس header!

          // 🟢 همه قطعات قبلی رو به حالت اولیه برگردون
          parcelsLayer.graphics.forEach(g => {
            g.symbol = {
              type: "simple-fill",
              color: isDark 
                ? [255, 255, 255, 0.4]  // سفید شفاف در dark mode
                : [80, 80, 81, 0.30],    // خاکستری تیره در light mode
              outline: { 
                color: isDark 
                  ? [255, 255, 255, 0.9]  // مرز سفید در dark mode
                  : [80, 80, 81, 0.8],     // مرز خاکستری در light mode
                width: 1.5 
              }
            };
          });

          // 🟢 قطعه انتخاب شده رو نارنجی/زرد روشن کن (برای تمایز واضح)
          parcelGraphic.symbol = {
            type: "simple-fill",
            color: isDark 
              ? [255, 180, 50, 0.6]   // نارنجی روشن برای dark
              : [255, 200, 80, 0.5],  // زرد نارنجی برای light
            outline: { 
              color: isDark 
                ? [255, 200, 100, 1] 
                : [230, 140, 30, 1], 
              width: 2.5 
            }
          };

          setPopupContent({
            pelak: parcelGraphic.attributes.pelak,
            landuse_type_name: parcelGraphic.landuse_type,
            landuse_name: parcelGraphic.attributes.landuse_type_name,
            object_id: parcelGraphic.attributes.object_id,
          });
          setShowPopup(true);
          return;
        }

        const neighborhoodResult = response.results.find(r => r.graphic && r.graphic.layer === neighborhoodsLayer);
        if (neighborhoodResult) {
          const neighborhoodGraphic = neighborhoodResult.graphic;
          const mahalleId = neighborhoodGraphic.attributes.mahalle_ID;
          const mahalleName = neighborhoodGraphic.attributes.name;
          const isAlreadySelected = neighborhoodGraphic.attributes.isSelected;
          
          // تشخیص theme فعلی - برعکس!
          const headerTheme = localStorage.getItem('theme') || 'dark';
          const isDark = headerTheme !== 'dark';  // 🔄 Map برعکس header!

          if (isAlreadySelected) {
            // اگر قبلاً انتخاب شده بود، همه چیز را به حالت عادی برگردان
            neighborhoodsLayer.graphics.forEach(g => {
              g.attributes.isSelected = false;
              g.symbol = {
                type: "simple-fill",
                color: isDark 
                  ? [40, 40, 40, 0.25]     // خاکستری تیره شفاف در Dark Mode (برای لیبل سفید)
                  : [80, 80, 81, 0.15],    // خاکستری تیره شفاف در Light Mode
                outline: { 
                  color: isDark 
                    ? [255, 255, 255, 0.9]  // سفید در Dark Mode
                    : [80, 80, 81, 0.9],    // خاکستری تیره در Light Mode
                  width: 2.5,
                  style: "dash" // خط چین
                }
              };
            });
            
            parcelsLayer.removeAll();
            setSelectedNeighborhood(null);
            setZoomedNeighborhood(null);
            renderLabels();
          } else {
            // انتخاب محله جدید
            setSelectedNeighborhood({ id: mahalleId, name: mahalleName });
            setLoading(true);

            // ✨ Highlight کردن محله انتخاب شده و کم‌رنگ کردن بقیه
            neighborhoodsLayer.graphics.forEach(g => {
              const isCurrent = g.attributes.mahalle_ID === mahalleId;
              g.attributes.isSelected = isCurrent;
              
              if (isCurrent) {
                // محله انتخاب شده - رنگی و واضح
                g.symbol = {
                  type: "simple-fill",
                  color: isDark 
                    ? [50, 120, 200, 0.25]  // آبی تیره شفاف
                    : [80, 150, 255, 0.20], // آبی روشن شفاف
                  outline: { 
                    color: isDark ? [100, 180, 255, 1] : [30, 100, 200, 1],
                    width: 3.5
                  }
                };
              } else {
                // سایر محلات - خط چین کم‌رنگ‌تر با بک‌گراند
                g.symbol = {
                  type: "simple-fill",
                  color: isDark 
                    ? [40, 40, 40, 0.15]     // خاکستری تیره کم‌رنگ در Dark (برای لیبل سفید)
                    : [80, 80, 81, 0.10],    // خاکستری تیره بسیار کم‌رنگ در Light
                  outline: { 
                    color: isDark 
                      ? [255, 255, 255, 0.3]  // سفید کم‌رنگ در Dark
                      : [80, 80, 81, 0.4],    // خاکستری کم‌رنگ در Light
                    width: 1.5,
                    style: "dash" // خط چین
                  }
                };
              }
            });

            // آپدیت لیبل‌ها برای نمایش محله انتخاب شده
            renderLabels();

            try {
              // پاک کردن قطعات قبلی
              parcelsLayer.removeAll();
              
              // لود کردن فقط قطعات این محله
              await loadParcelsForNeighborhoodOnDemand(mahalleId);
              setZoomedNeighborhood(mahalleId);
              setLoading(false);

              // Zoom روی محله
              view.goTo({
                target: neighborhoodGraphic.geometry.extent.expand(1.15),
                zoom: 17
              }, { duration: 800, easing: "ease-in-out" });
            } catch (err) {
              setLoading(false);
            }
          }
        }
      });


      view.on("pointer-move", (event) => {
        view.hitTest(event).then((response) => {
          const graphic = response.results.find(r => r.graphic &&
            (r.graphic.layer === neighborhoodsLayer || r.graphic.layer === parcelsLayer)
          );

          if (graphic) {
            view.container.style.cursor = "pointer";
          } else {
            view.container.style.cursor = "default";
          }
        });
      });
    };

    initMap();

    return () => {
      isMounted = false;
      if (viewRef.current) viewRef.current.destroy();
    };
  }, []);

  return (
    <div className='map-wrapper'>
      <div
        className="mousecontoroler"
        style={{
          left: `${mousePosition.x - 20}px`,
          top: `${mousePosition.y - 20}px`,
        }}
      ></div>
      <div id="viewDiv" style={{ height: '100%', width: '100%' }}></div>

      {isLoadingParcels && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1000 }}>
          <Mosaic color="#3189cc" size="medium" text="در حال لود" textColor="white" />
        </div>
      )}

      {showLightbox && (
        <div className="custom-lightbox">
          <div className="custom-lightbox-content">
            <p>برای انتخاب قطعه مد نظر لطفا ابتدا محله و سپس روی قطعه مورد نظر کلیک کنید تا به صفحه جزئیات قطعه منتقل شوید.</p>
            <button className="custom-lightbox-button" onClick={() => setShowLightbox(false)}>متوجه شدم</button>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="poplight center_center">
          <div className="popbox">
            <h2 className="text-2xl font-bold mb-4">جزئیات قطعه</h2>
            <p className="text-lg mb-2"><strong>پــــلـــا کــ :</strong> {popupContent.pelak}</p>
            <p className="text-lg mb-6"><strong>نـوع کاربری :</strong> {popupContent.landuse_type_name}</p>
            <p className="text-lg mb-6"><strong>نام فعالیت :</strong> {popupContent.landuse_name}</p>
            <div className="flex flex-wrap  justify-center gap-4">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={() => {
                  window.location.href = `/parcel/${popupContent.object_id}`;
                }}
              >
                مشاهده جزئیات
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                onClick={() => setShowPopup(false)}
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimpleMap;