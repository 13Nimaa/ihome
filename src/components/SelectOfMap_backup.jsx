import React, { useEffect, useRef, useState } from "react";
import { loadModules, loadCss } from "esri-loader";
import MinimalMapLoading from "./MinimalMapLoading";
import { useMapLoading } from "../hooks/useMapLoading";
import "../style/SelectOfMap.css";
import "../style/font.css";
import "../style/icon/remixicon.css";
import "../style/MinimalMapLoading.css";

const SelectOfMap = () => {
  const viewRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dataSource, setDataSource] = useState(""); // 'api' یا 'local'
  const [apiStatus, setApiStatus] = useState("checking"); // 'checking', 'success', 'failed'
  const parcelsDataRef = useRef(null); // برای ذخیره داده‌های قطعات

  // Beautiful loading screen state
  const {
    isLoading: isMapLoading,
    progress: mapProgress,
    currentMessage: mapLoadingMessage,
    updateProgress: updateMapProgress,
    completeLoading: completeMapLoading,
    runLoadingSequence,
  } = useMapLoading({ autoStart: true });

  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    const initMap = async () => {
      try {
        setLoading(true);
        // console.log("🔍 Initializing map...");

        // Update loading progress
        updateMapProgress(10, "در حال راه‌اندازی ماژول‌های نقشه...");
        loadCss();
        updateMapProgress(25, "بارگذاری ماژول‌های ArcGIS...");

        const [Map, MapView, WebTileLayer, Basemap, Graphic, GraphicsLayer] =
          await loadModules([
            "esri/Map",
            "esri/views/MapView",
            "esri/layers/WebTileLayer",
            "esri/Basemap",
            "esri/Graphic",
            "esri/layers/GraphicsLayer",
          ]);

        console.log("🔍 ArcGIS modules loaded successfully");
        console.log("🔍 Graphic constructor:", typeof Graphic);
        console.log("🔍 GraphicsLayer constructor:", typeof GraphicsLayer);

        updateMapProgress(40, "تنظیم لایه‌های نقشه...");

        const popupTemplate = {
          title: "اطلاعات قطعه ی شماره: {object_id}",
          content: (feature) => {
            const div = document.createElement("div");
            div.classList.add("popup_content");
            const attrs = feature.graphic?.attributes || {};
            // Use tdad_tbqe first, then fall back to floor_count
            const floor_count =
              attrs.tdad_tbqe ?? attrs.floor_count ?? "بدون مقدار";
            const area =
              attrs.area != null
                ? Number(attrs.area).toLocaleString("fa-IR", {
                    maximumFractionDigits: 0,
                  })
                : "بدون مقدار";
            const perimeter =
              attrs.perimeter != null
                ? Number(attrs.perimeter).toLocaleString("fa-IR", {
                    maximumFractionDigits: 0,
                  })
                : "بدون مقدار";
            const objectId = attrs.object_id ?? null;
            div.innerHTML = `
              <b>تعداد طبقات : <span>
                ${
                  floor_count === 100
                    ? "بایر"
                    : floor_count !== null &&
                      floor_count !== undefined &&
                      floor_count !== 0
                    ? `${floor_count} طبقه`
                    : "همکف"
                }
              </span></b>
              <b>مساحت: <span>${area} متر مربع</span></b>
              <button id="detailBtn">مشاهده جزئیات قطعه</button>
            `;
            const button = div.querySelector("#detailBtn");
            if (button && objectId) {
              button.addEventListener("click", () => {
                window.open(`/parcel/${objectId}`, "_blank");
              });
            }
            return div;
          },
        };

        console.log("🔍 Creating graphics layer...");
        updateMapProgress(50, "ایجاد لایه‌های گرافیکی...");
        const parcelsLayer = new GraphicsLayer({ title: "قطعات" });
        console.log("🔍 Parcels layer created:", parcelsLayer);
        console.log(
          "🔍 Parcels layer graphics count:",
          parcelsLayer.graphics.length
        );
        const darkTileLayer = new WebTileLayer({
          urlTemplate:
            "https://{subDomain}.basemaps.cartocdn.com/dark_all/{level}/{col}/{row}.png",
          subDomains: ["a", "b", "c"],
          copyright: "© OpenStreetMap contributors © CARTO",
          title: "CartoDB Dark",
        });
        const darkBasemap = new Basemap({
          baseLayers: [darkTileLayer],
          title: "Dark Basemap",
          id: "dark-map",
        });
        const map = new Map({
          basemap: darkBasemap,
          layers: [parcelsLayer],
        });
        console.log("🔍 Map created with parcels layer");
        console.log("🔍 Map layers count:", map.layers.length);
        updateMapProgress(65, "راه‌اندازی نمای نقشه...");
        const view = new MapView({
          container: "viewDiv",
          map: map,
          center: [57.329, 37.4722],
          zoom: 18,
          constraints: { minZoom: 16, maxZoom: 20 },
        });
        viewRef.current = view;
        console.log("🔍 Map view created and assigned to ref");

        updateMapProgress(75, "آماده‌سازی لایه‌های داده...");

        // بارگذاری آزمایشی فایل استاتیک بعد از بارگذاری نقشه
        setTimeout(() => {
          // console.log("🔍 Testing static GeoJSON loading after map initialization...");
          // ابتدا امتحان کردن مسیر در پوشه public
          fetch("/boj_21kh_FeaturesToJSON.geojson")
            .then((response) => {
              // console.log(`🔍 TEST - Response status for /boj_21kh_FeaturesToJSON.geojson: ${response.status}`);
              if (!response.ok)
                throw new Error(
                  "Test file not found at /boj_21kh_FeaturesToJSON.geojson"
                );
              return response.json();
            })
            .then((data) => {
              // console.log("🔍 TEST - Successfully loaded GeoJSON from /boj_21kh_FeaturesToJSON.geojson");
              // console.log(`🔍 TEST - Number of features: ${data.features?.length || 0}`);
            })
            .catch((err) => {
              // console.error("🔍 TEST - Error loading from public path:", err);

              // امتحان کردن مسیر در پوشه src/style
              fetch("../style/boj_21kh_FeaturesToJSON.geojson")
                .then((response) => {
                  // console.log(`🔍 TEST - Response status for ../style/boj_21kh_FeaturesToJSON.geojson: ${response.status}`);
                  if (!response.ok)
                    throw new Error(
                      "Test file not found at ../style/boj_21kh_FeaturesToJSON.geojson"
                    );
                  return response.json();
                })
                .then((data) => {
                  // console.log("🔍 TEST - Successfully loaded GeoJSON from ../style/boj_21kh_FeaturesToJSON.geojson");
                  // console.log(`🔍 TEST - Number of features: ${data.features?.length || 0}`);
                })
                .catch((err2) => {
                  // console.error("🔍 TEST - Error loading from style path:", err2);
                });
            });
        }, 2000);

        // Simple function to convert Web Mercator coordinates to WGS84 (manual calculation)
        const convertToGeographic = (extent) => {
          // Constants for the Web Mercator projection
          const EARTH_RADIUS = 6378137; // Earth radius in meters
          const D2R = Math.PI / 180; // Degrees to radians conversion factor
          const R2D = 180 / Math.PI; // Radians to degrees conversion factor
          const HALF_EARTH_CIRC = Math.PI * EARTH_RADIUS; // Half of Earth's circumference

          // Convert x (longitude) from Web Mercator to WGS84
          const lon1 = (extent.xmin / HALF_EARTH_CIRC) * 180;
          const lon2 = (extent.xmax / HALF_EARTH_CIRC) * 180;

          // Convert y (latitude) from Web Mercator to WGS84
          const lat1 =
            (2 * Math.atan(Math.exp(extent.ymin / EARTH_RADIUS)) -
              Math.PI / 2) *
            R2D;
          const lat2 =
            (2 * Math.atan(Math.exp(extent.ymax / EARTH_RADIUS)) -
              Math.PI / 2) *
            R2D;

          // console.log("🔍 Web Mercator coords:", extent);
          // console.log("🔍 Converted to WGS84:", { xmin: lon1, ymin: lat1, xmax: lon2, ymax: lat2 });

          return {
            xmin: lon1,
            ymin: lat1,
            xmax: lon2,
            ymax: lat2,
          };
        };

        // Load static GeoJSON fallback function
        const loadStaticGeoJSON = () => {
          // console.log("🔍 Trying to load static GeoJSON as fallback...");

          // بررسی مسیرهای مختلف فایل GeoJSON استاتیک
          const possiblePaths = [
            "/boj_21kh_FeaturesToJSON.geojson",
            "./boj_21kh_FeaturesToJSON.geojson",
            "../public/boj_21kh_FeaturesToJSON.geojson",
            "/public/boj_21kh_FeaturesToJSON.geojson",
            "boj_21kh_FeaturesToJSON.geojson",
            "./public/boj_21kh_FeaturesToJSON.geojson",
            "../style/boj_21kh_FeaturesToJSON.geojson",
          ];

          let pathIndex = 0;

          const tryLoadFromPath = (path) => {
            // console.log(`🔍 Attempting to load GeoJSON from path: ${path}`);

            fetch(path)
              .then((response) => {
                // console.log(`🔍 Response status for ${path}: ${response.status}`);
                if (!response.ok) {
                  throw new Error(
                    `Failed to load from ${path}: ${response.status}`
                  );
                }
                return response.json();
              })
              .then((staticData) => {
                // console.log(`🔍 Static GeoJSON loaded successfully from ${path}`);
                if (
                  staticData &&
                  staticData.features &&
                  staticData.features.length > 0
                ) {
                  const staticFeatures = staticData.features;
                  // console.log(`🔍 Processing ${staticFeatures.length} static features from ${path}`);

                  staticFeatures.forEach((feature, idx) => {
                    if (feature.geometry) {
                      try {
                        // Create a graphic for each feature
                        const graphic = new Graphic({
                          geometry: {
                            type: "polygon",
                            rings:
                              feature.geometry.type === "Polygon"
                                ? feature.geometry.coordinates
                                : feature.geometry.coordinates[0],
                          },
                          attributes: {
                            object_id: feature.properties.OBJECTID || idx,
                            floor_count: feature.properties.tdad_tbqe || 0,
                            tdad_tbqe: feature.properties.tdad_tbqe || 0,
                            area: feature.properties.Shape_Area || 0,
                            perimeter: feature.properties.Shape_Length || 0,
                          },
                          symbol: {
                            type: "simple-fill",
                            color: "#353535",
                            opacity: 0.2,
                            outline: {
                              color: "#ffffff5b",
                              width: 0.1,
                            },
                          },
                          popupTemplate: isMobile ? null : popupTemplate,
                        });

                        parcelsLayer.add(graphic);

                        if (
                          idx === 0 ||
                          idx === staticFeatures.length - 1 ||
                          idx % 100 === 0
                        ) {
                          // console.log(`🔍 Added static feature ${idx} to layer from ${path}`);
                        }
                      } catch (err) {
                        console.error(
                          `🔍 Error processing static feature ${idx} from ${path}:`,
                          err
                        );
                      }
                    }
                  });

                  // console.log(`🔍 Finished loading static GeoJSON data from ${path}`);
                  setLoading(false);
                } else {
                  console.error(
                    `🔍 Static GeoJSON from ${path} has no features`
                  );
                  tryNextPath();
                }
              })
              .catch((err) => {
                console.error(
                  `🔍 Failed to load static GeoJSON from ${path}:`,
                  err
                );
                tryNextPath();
              });
          };

          const tryNextPath = () => {
            pathIndex++;
            if (pathIndex < possiblePaths.length) {
              tryLoadFromPath(possiblePaths[pathIndex]);
            } else {
              console.error(
                "🔍 Failed to load GeoJSON from all possible paths"
              );
              setLoading(false);
            }
          };

          // Start with first path
          tryLoadFromPath(possiblePaths[0]);
        };

        // Fetch parcels from Django API
        const fetchParcelsFromAPI = async () => {
          try {
            setLoading(true);
            setApiStatus("checking");
            setDataSource("");
            const extent = view.extent;
            let bbox = null;

            if (extent) {
              // Convert to geographic coordinates for the API
              const geoExtent = convertToGeographic(extent);
              bbox = `${geoExtent.xmin},${geoExtent.ymin},${geoExtent.xmax},${geoExtent.ymax}`;
              // console.log("🔍 Converted extent to WGS84:", geoExtent);
            }

            const apiUrl = bbox
              ? `https://backend.ir/admin/api/parcels/within_bbox/?bbox=${bbox}&format=json`
              : "https://backend.ir/admin/api/parcels/?format=json";

            // console.log("🔍 Fetching parcels from:", apiUrl);
            // console.log("🔍 Sending API request to:", apiUrl);

            try {
              const response = await fetch(apiUrl);
              // console.log("🔍 API response status:", response.status);

              if (!response.ok) {
                console.error(
                  `🔍 API request failed with status: ${response.status}`
                );
                setApiStatus("failed");
                setDataSource("local");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              const rawData = await response.text();
              // console.log("🔍 Raw API response received, length:", rawData.length);

              if (!rawData || rawData.trim() === "") {
                console.error("🔍 Empty response from API");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              let data;
              try {
                data = JSON.parse(rawData);
                // console.log("🔍 JSON parsed successfully");
              } catch (parseError) {
                console.error("🔍 JSON parse error:", parseError);
                // console.log("🔍 Raw response causing the error (first 100 chars):", rawData.substring(0, 100));
                setApiStatus("failed");
                setDataSource("local");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              // Handle both array and paginated response formats
              const parcels = Array.isArray(data) ? data : data.results || [];
              // console.log("🔍 Number of parcels:", parcels.length);

              // Debug: Log first parcel structure if available
              if (parcels.length > 0) {
                // console.log("🔍 First parcel structure:", parcels[0]);
                // console.log("🔍 Available fields:", Object.keys(parcels[0]));

                const firstParcel = parcels[0];
                const hasGeometry =
                  firstParcel.geometry &&
                  typeof firstParcel.geometry === "object";
                const hasGeometryJson = firstParcel.geometry_json;

                // console.log("🔍 Geometry field (parsed):", hasGeometry ? "✅ Available" : "❌ Missing");
                // console.log("🔍 Geometry_json field (raw):", hasGeometryJson ? "✅ Available" : "❌ Missing");

                if (hasGeometry) {
                  // console.log("🔍 Geometry type:", firstParcel.geometry.type);
                }
                if (hasGeometryJson) {
                  // console.log("🔍 Geometry_json type:", typeof firstParcel.geometry_json);
                }
              }

              if (parcels.length === 0) {
                // console.log("🔍 No parcels returned from API, falling back to static file");
                setApiStatus("failed");
                setDataSource("local");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              parcelsLayer.removeAll();
              // console.log("🔍 Cleared existing graphics");

              let successCount = 0;

              let skippedCount = 0;
              let invalidGeometryCount = 0;

              parcels.forEach((parcel, index) => {
                try {
                  // console.log(`🔍 Processing parcel ${index}, object_id: ${parcel.object_id || 'unknown'}`);

                  if (!parcel.geometry_json && !parcel.geometry) {
                    console.warn(
                      `🔍 Parcel ${index} (object_id: ${parcel.object_id}) has no geometry data - skipping`
                    );
                    skippedCount++;
                    return;
                  }

                  let geometryJson;
                  try {
                    // Try to use geometry field first (from API serializer), then fallback to geometry_json
                    if (
                      parcel.geometry &&
                      typeof parcel.geometry === "object"
                    ) {
                      geometryJson = parcel.geometry;
                    } else if (parcel.geometry_json) {
                      // Handle case where geometry_json might already be an object
                      if (typeof parcel.geometry_json === "object") {
                        geometryJson = parcel.geometry_json;
                      } else {
                        geometryJson = JSON.parse(parcel.geometry_json);
                      }
                    } else {
                      console.warn(
                        `🔍 Parcel ${index} has no valid geometry data`
                      );
                      return;
                    }
                    // console.log(`🔍 Parsed geometry for parcel ${index}, type: ${geometryJson.type}`);
                  } catch (err) {
                    console.error(
                      `🔍 Error parsing geometry for parcel ${index}:`,
                      err
                    );
                    if (
                      parcel.geometry_json &&
                      typeof parcel.geometry_json === "string"
                    ) {
                      // console.log(`🔍 Invalid geometry_json:`, parcel.geometry_json.substring(0, 100) + "...");
                    } else {
                      // console.log(`🔍 Invalid geometry data:`, typeof parcel.geometry, typeof parcel.geometry_json);
                    }
                    return;
                  }

                  // Handle different geometry types correctly
                  if (geometryJson.type === "Polygon") {
                    // For Polygon, use the first coordinate array (exterior ring)
                    console.log(
                      `🔍 Polygon with ${geometryJson.coordinates.length} rings`
                    );

                    try {
                      const graphic = new Graphic({
                        geometry: {
                          type: "polygon",
                          rings: geometryJson.coordinates[0], // Use the first ring (exterior)
                        },
                        attributes: {
                          object_id: parcel.object_id,
                          floor_count: parcel.floor_count,
                          area: parcel.area,
                          perimeter: parcel.perimeter,
                        },
                        symbol: {
                          type: "simple-fill",
                          color: "#353535",
                          opacity: 0.2,
                          outline: {
                            color: "#ffffff5b",
                            width: 0.1,
                          },
                        },
                        popupTemplate: isMobile ? null : popupTemplate,
                      });

                      parcelsLayer.add(graphic);
                      successCount++;
                    } catch (err) {
                      console.error(
                        `🔍 Error creating Polygon graphic for parcel ${parcel.object_id}:`,
                        err
                      );
                    }
                  } else if (geometryJson.type === "MultiPolygon") {
                    // For MultiPolygon, create a separate graphic for each polygon
                    // console.log(`🔍 MultiPolygon with ${geometryJson.coordinates.length} polygons`);

                    geometryJson.coordinates.forEach(
                      (polygonCoords, polygonIndex) => {
                        try {
                          // Each polygon has its own rings, use the first ring (exterior)
                          if (!polygonCoords || !polygonCoords[0]) {
                            console.warn(
                              `🔍 Invalid polygon structure at index ${polygonIndex}`
                            );
                            return;
                          }

                          const graphic = new Graphic({
                            geometry: {
                              type: "polygon",
                              rings: polygonCoords[0], // First ring of each polygon (exterior)
                            },
                            attributes: {
                              object_id: parcel.object_id,
                              floor_count: parcel.floor_count,
                              tdad_tbqe: parcel.tdad_tbqe,
                              area: parcel.area,
                              perimeter: parcel.perimeter,
                              polygon_part: polygonIndex + 1,
                            },
                            symbol: {
                              type: "simple-fill",
                              color: "#353535",
                              opacity: 0.2,
                              outline: {
                                color: "#ffffff5b",
                                width: 0.1,
                              },
                            },
                            popupTemplate: isMobile ? null : popupTemplate,
                          });

                          parcelsLayer.add(graphic);
                          successCount++;
                        } catch (err) {
                          console.error(
                            `🔍 Error processing MultiPolygon part ${polygonIndex} for parcel ${parcel.object_id}:`,
                            err
                          );
                        }
                      }
                    );
                  } else {
                    console.warn(
                      `🔍 Unsupported geometry type: ${geometryJson.type}`
                    );
                    return;
                  }

                  if (
                    index === 0 ||
                    index === parcels.length - 1 ||
                    index % 50 === 0
                  ) {
                    // console.log(`🔍 Added parcel ${index} to layer`);
                  }
                } catch (err) {
                  console.error(`🔍 Error processing parcel ${index}:`, err);
                }
              });

              // console.log(`🔍 Successfully rendered ${successCount} out of ${parcels.length} parcels`);
              setApiStatus("success");
              setDataSource("api");
              setLoading(false);
            } catch (fetchError) {
              console.error("🔍 Fetch error:", fetchError);
              setApiStatus("failed");
              setDataSource("local");
              parcelsLayer.removeAll();
              updateMapProgress(95, "بارگذاری داده‌های پشتیبان...");
              loadStaticGeoJSON();
              return;
            }
          } catch (error) {
            console.error("🔍 Error in fetchParcelsFromAPI:", error);
            setApiStatus("failed");
            setDataSource("local");
            parcelsLayer.removeAll();
            loadStaticGeoJSON();
            setLoading(false);
          }
        };

        view.when(() => {
          // console.log("🔍 View ready, initial fetch starting...");
          updateMapProgress(85, "بارگذاری اطلاعات قطعات...");

          // بارگذاری از API با پارامتر no_pagination برای دریافت همه قطعات
          // console.log("🔍 Loading all parcels from API with no_pagination=true");

          // تابع بارگذاری همه قطعات از API
          const loadAllParcelsFromAPI = async () => {
            try {
              setLoading(true);
              setApiStatus("checking");
              setDataSource("");
              updateMapProgress(90, "دریافت قطعات از سرور...");

              // استفاده از endpoint جدید برای دریافت همه قطعات
              const apiUrl =
                "https://backend.ir/admin/api/parcels/all_parcels/";

              // console.log("🔍 Fetching ALL parcels from:", apiUrl);
              // console.log("🔍 Sending API request to load complete dataset...");

              try {
                const response = await fetch(apiUrl, {
                  method: "GET",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                  },
                  mode: "cors",
                });
                // console.log("🔍 API response status:", response.status);

                if (!response.ok) {
                  console.error(
                    `🔍 API request failed with status: ${response.status}`
                  );
                  setApiStatus("failed");
                  setDataSource("local");
                  parcelsLayer.removeAll();
                  loadStaticGeoJSONDirectly();
                  return;
                }

                const rawData = await response.text();
                // console.log("🔍 Raw API response received, length:", rawData.length);

                if (!rawData || rawData.trim() === "") {
                  console.error("🔍 Empty response from API");
                  parcelsLayer.removeAll();
                  loadStaticGeoJSONDirectly();
                  return;
                }

                let data;
                try {
                  data = JSON.parse(rawData);
                  // console.log("🔍 JSON parsed successfully");
                } catch (parseError) {
                  console.error("🔍 JSON parse error:", parseError);
                  // console.log("🔍 Raw response causing the error (first 100 chars):", rawData.substring(0, 100));
                  setApiStatus("failed");
                  setDataSource("local");
                  parcelsLayer.removeAll();
                  loadStaticGeoJSONDirectly();
                  return;
                }

                // Handle both array and paginated response formats
                const parcels = Array.isArray(data) ? data : data.results || [];
                // console.log("🔍 Number of parcels from API:", parcels.length);

                if (parcels.length === 0) {
                  // console.log("🔍 No parcels returned from API, falling back to static file");
                  setApiStatus("failed");
                  setDataSource("local");
                  parcelsLayer.removeAll();
                  loadStaticGeoJSONDirectly();
                  return;
                }

                parcelsLayer.removeAll();

                // Process parcels in chunks to avoid blocking UI
                const CHUNK_SIZE = 200;
                let processedCount = 0;
                let successCount = 0;

                const processChunk = (startIdx) => {
                  const endIdx = Math.min(
                    startIdx + CHUNK_SIZE,
                    parcels.length
                  );
                  const chunk = parcels.slice(startIdx, endIdx);

                  // console.log(`🔍 Processing parcels ${startIdx} to ${endIdx-1}...`);

                  chunk.forEach((parcel) => {
                    try {
                      if (!parcel.geometry_json && !parcel.geometry) {
                        return;
                      }

                      let geometryJson;
                      try {
                        if (
                          parcel.geometry &&
                          typeof parcel.geometry === "object"
                        ) {
                          geometryJson = parcel.geometry;
                        } else if (parcel.geometry_json) {
                          if (typeof parcel.geometry_json === "object") {
                            geometryJson = parcel.geometry_json;
                          } else {
                            geometryJson = JSON.parse(parcel.geometry_json);
                          }
                        } else {
                          return;
                        }
                      } catch (err) {
                        console.error(`🔍 Error parsing geometry:`, err);
                        return;
                      }

                      if (geometryJson.type === "Polygon") {
                        try {
                          const graphic = new Graphic({
                            geometry: {
                              type: "polygon",
                              rings: geometryJson.coordinates[0],
                            },
                            attributes: {
                              object_id: parcel.object_id,
                              floor_count: parcel.floor_count,
                              tdad_tbqe: parcel.tdad_tbqe,
                              area: parcel.area,
                              perimeter: parcel.perimeter,
                            },
                            symbol: {
                              type: "simple-fill",
                              color: "#353535",
                              opacity: 0.2,
                              outline: {
                                color: "#ffffff5b",
                                width: 0.1,
                              },
                            },
                            popupTemplate: isMobile ? null : popupTemplate,
                          });

                          parcelsLayer.add(graphic);
                          successCount++;
                        } catch (err) {
                          console.error(
                            `🔍 Error creating Polygon graphic:`,
                            err
                          );
                        }
                      } else if (geometryJson.type === "MultiPolygon") {
                        geometryJson.coordinates.forEach(
                          (polygonCoords, polygonIndex) => {
                            try {
                              if (!polygonCoords || !polygonCoords[0]) {
                                return;
                              }

                              const graphic = new Graphic({
                                geometry: {
                                  type: "polygon",
                                  rings: polygonCoords[0],
                                },
                                attributes: {
                                  object_id: parcel.object_id,
                                  floor_count: parcel.floor_count,
                                  tdad_tbqe: parcel.tdad_tbqe,
                                  area: parcel.area,
                                  perimeter: parcel.perimeter,
                                  polygon_part: polygonIndex + 1,
                                },
                                symbol: {
                                  type: "simple-fill",
                                  color: "#353535",
                                  opacity: 0.2,
                                  outline: {
                                    color: "#ffffff5b",
                                    width: 0.1,
                                  },
                                },
                                popupTemplate: isMobile ? null : popupTemplate,
                              });

                              parcelsLayer.add(graphic);
                              successCount++;
                            } catch (err) {
                              console.error(
                                `🔍 Error processing MultiPolygon part:`,
                                err
                              );
                            }
                          }
                        );
                      }
                    } catch (err) {
                      console.error(`🔍 Error processing parcel:`, err);
                    }
                  });

                  processedCount += chunk.length;
                  const percentComplete = Math.floor(
                    (processedCount / parcels.length) * 100
                  );
                  updateMapProgress(
                    90 + percentComplete / 10,
                    `بارگذاری قطعات: ${percentComplete}%`
                  );

                  // console.log(`🔍 Added ${successCount} graphics from chunk ${startIdx}-${endIdx-1}`);

                  // Process next chunk if there are more parcels
                  if (endIdx < parcels.length) {
                    setTimeout(() => {
                      processChunk(endIdx);
                    }, 10); // Small delay to prevent UI freezing
                  } else {
                    // All chunks processed
                    console.log(
                      `🔍 All parcels processed! Total loaded: ${successCount}`
                    );
                    console.log(
                      `🔍 Final parcels layer graphics count: ${parcelsLayer.graphics.length}`
                    );
                    updateMapProgress(100, "نقشه آماده است!");
                    setTimeout(() => {
                      setLoading(false);
                      completeMapLoading();
                    }, 500);
                    setApiStatus("success");
                    setDataSource("api");
                  }
                };

                // Start processing the first chunk
                console.log("🔍 Starting to process parcels...");
                console.log("🔍 Parcels layer exists:", !!parcelsLayer);
                console.log(
                  "🔍 Parcels layer graphics count before:",
                  parcelsLayer.graphics.length
                );
                processChunk(0);
              } catch (fetchError) {
                console.error("🔍 Fetch error:", fetchError);
                setApiStatus("failed");
                setDataSource("local");
                parcelsLayer.removeAll();
                loadStaticGeoJSONDirectly();
                return;
              }
            } catch (error) {
              console.error("🔍 Error in loadAllParcelsFromAPI:", error);
              setApiStatus("failed");
              setDataSource("local");
              parcelsLayer.removeAll();
              loadStaticGeoJSONDirectly();
              setLoading(false);
            }
          };

          // فراخوانی تابع بارگذاری از API
          loadAllParcelsFromAPI();

          // Disable automatic fetching on extent change
          // Comment out the extent watcher since we want to load everything at once
          /*
          let extentChangeTimeout;
          view.watch("extent", function(extent) {
            console.log("🔍 Extent changed:", extent.xmin, extent.ymin, extent.xmax, extent.ymax);
            if (extentChangeTimeout) {
              clearTimeout(extentChangeTimeout);
            }
            extentChangeTimeout = setTimeout(() => {
              console.log("🔍 Fetching parcels after extent change...");
              if (apiStatus === 'success') {
                fetchParcelsFromAPI();
              }
            }, 500);
          });
          */
        });

        view.on("pointer-move", function (event) {
          view.hitTest(event).then(function (response) {
            const result = response.results.find(
              (r) => r.graphic.layer === parcelsLayer
            );
            view.container.style.cursor = result ? "pointer" : "default";
          });
        });

        if (isMobile) {
          view.on("click", (event) => {
            view.hitTest(event).then((response) => {
              const result = response.results.find(
                (r) => r.graphic.layer === parcelsLayer
              );
              if (result) {
                const objectId = result.graphic.attributes?.object_id;
                if (objectId) {
                  window.location.href = `/parcel/${objectId}`;
                }
              }
            });
          });
        }

        // تابع بارگذاری مستقیم فایل GeoJSON استاتیک (با مسیر دقیق و صحیح)
        const loadStaticGeoJSONDirectly = () => {
          // console.log("🔍 Loading static GeoJSON directly...");
          setLoading(true);
          setDataSource("local");
          parcelsLayer.removeAll();

          fetch("/boj_21kh_FeaturesToJSON.geojson")
            .then((response) => {
              if (!response.ok) {
                throw new Error(`Failed to load GeoJSON: ${response.status}`);
              }
              return response.json();
            })
            .then((data) => {
              // console.log(`🔍 Static GeoJSON loaded, processing ${data.features.length} features`);

              if (!data || !data.features || data.features.length === 0) {
                console.error("🔍 No features found in GeoJSON");
                setLoading(false);
                return;
              }

              // ذخیره کل داده‌ها برای استفاده در جستجو
              parcelsDataRef.current = data.features;

              // بهینه‌سازی با استفاده از چانک‌بندی برای جلوگیری از انسداد رندر
              const allFeatures = data.features;
              const totalFeatures = allFeatures.length;
              const chunkSize = 1000; // پردازش 1000 فیچر در هر دسته
              let processedCount = 0;
              let addedCount = 0;
              let errorCount = 0;

              // پردازش دسته‌ای از فیچرها
              const processChunk = (startIndex) => {
                const endIndex = Math.min(
                  startIndex + chunkSize,
                  totalFeatures
                );
                const graphics = [];

                for (let i = startIndex; i < endIndex; i++) {
                  try {
                    const feature = allFeatures[i];
                    if (!feature.geometry || !feature.geometry.coordinates) {
                      continue;
                    }

                    let rings;
                    if (feature.geometry.type === "Polygon") {
                      rings = feature.geometry.coordinates;
                    } else if (feature.geometry.type === "MultiPolygon") {
                      rings = feature.geometry.coordinates[0];
                    } else {
                      continue;
                    }

                    const graphic = new Graphic({
                      geometry: {
                        type: "polygon",
                        rings: rings,
                      },
                      attributes: {
                        object_id: feature.properties.OBJECTID || i,
                        floor_count: feature.properties.tdad_tbqe || 0,
                        tdad_tbqe: feature.properties.tdad_tbqe || 0,
                        area: feature.properties.Shape_Area || 0,
                        perimeter: feature.properties.Shape_Length || 0,
                      },
                      symbol: {
                        type: "simple-fill",
                        color: "#353535",
                        opacity: 0.2,
                        outline: {
                          color: "#ffffff5b",
                          width: 0.1,
                        },
                      },
                      popupTemplate: isMobile ? null : popupTemplate,
                    });

                    graphics.push(graphic);
                    addedCount++;
                  } catch (err) {
                    errorCount++;
                    if (errorCount <= 3) {
                      console.error(
                        `🔍 Error processing feature at index ${i}:`,
                        err
                      );
                    }
                  }
                }

                // اضافه کردن همه گرافیک‌ها به لایه در یک عملیات
                if (graphics.length > 0) {
                  parcelsLayer.addMany(graphics);
                }

                processedCount += endIndex - startIndex;

                // نمایش پیشرفت (فقط در مراحل 25%, 50%, 75% و 100%)
                const percentComplete = Math.floor(
                  (processedCount / totalFeatures) * 100
                );
                if (
                  percentComplete % 25 === 0 ||
                  processedCount === totalFeatures
                ) {
                  // console.log(`🔍 Progress: ${percentComplete}% - Added ${addedCount} features so far`);
                }

                // اگر هنوز فیچرهایی باقی مانده، دسته بعدی را پردازش کن
                if (endIndex < totalFeatures) {
                  // استفاده از setTimeout برای جلوگیری از قفل شدن رندر
                  setTimeout(() => processChunk(endIndex), 10);
                } else {
                  // تمام شد
                  // console.log(`🔍 Completed: Added ${addedCount} features to map (${errorCount} errors)`);
                  setApiStatus("failed"); // چون از فایل محلی استفاده کردیم
                  updateMapProgress(100, "نقشه آماده است!");
                  setTimeout(() => {
                    setLoading(false);
                    completeMapLoading();
                  }, 500);
                }
              };

              // شروع پردازش از اولین دسته
              processChunk(0);
            })
            .catch((err) => {
              console.error("🔍 Failed to load static GeoJSON:", err);
              setApiStatus("failed");
              updateMapProgress(100, "نقشه آماده است!");
              setTimeout(() => {
                setLoading(false);
                completeMapLoading();
              }, 500);
            });
        };

        // New function to load all parcels at once without bbox filtering
        const loadAllParcels = async () => {
          try {
            setLoading(true);
            setApiStatus("checking");
            setDataSource("");
            updateMapProgress(90, "دریافت قطعات از سرور...");

            // استفاده از endpoint جدید برای دریافت همه قطعات
            const apiUrl = "https://backend.ir/admin/api/parcels/all_parcels/";

            // console.log("🔍 Fetching ALL parcels from:", apiUrl);
            // console.log("🔍 Sending API request to load complete dataset...");

            try {
              const response = await fetch(apiUrl);
              // console.log("🔍 API response status:", response.status);

              if (!response.ok) {
                console.error(
                  `🔍 API request failed with status: ${response.status}`
                );
                setApiStatus("failed");
                setDataSource("local");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              const rawData = await response.text();
              // console.log("🔍 Raw API response received, length:", rawData.length);

              if (!rawData || rawData.trim() === "") {
                console.error("🔍 Empty response from API");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              let data;
              try {
                data = JSON.parse(rawData);
                // console.log("🔍 JSON parsed successfully");
              } catch (parseError) {
                console.error("🔍 JSON parse error:", parseError);
                // console.log("🔍 Raw response causing the error (first 100 chars):", rawData.substring(0, 100));
                setApiStatus("failed");
                setDataSource("local");
                parcelsLayer.removeAll();
                loadStaticGeoJSON();
                return;
              }

              // Handle both array and paginated response formats
              const parcels = Array.isArray(data) ? data : data.results || [];
              console.log("🔍 Number of parcels:", parcels.length);
              console.log("🔍 First parcel structure:", parcels[0]);
              console.log(
                "🔍 Data structure:",
                typeof data,
                Array.isArray(data) ? "array" : "object"
              );

              // Process parcels in chunks to avoid blocking UI
              const CHUNK_SIZE = 200;
              const processParcelChunk = (startIdx) => {
                const endIdx = Math.min(startIdx + CHUNK_SIZE, parcels.length);
                const chunk = parcels.slice(startIdx, endIdx);

                // console.log(`🔍 Processing parcels ${startIdx} to ${endIdx-1}...`);

                // Process this chunk of parcels
                let successCount = 0;

                chunk.forEach((parcel, index) => {
                  try {
                    const realIndex = startIdx + index;

                    // Debug: Log parcel structure
                    if (realIndex === 0) {
                      console.log("🔍 Sample parcel structure:", parcel);
                      console.log("🔍 Has geometry:", !!parcel.geometry);
                      console.log(
                        "🔍 Has geometry_json:",
                        !!parcel.geometry_json
                      );
                    }

                    // Rest of the parcel processing code remains the same
                    // This is already fixed to handle both Polygon and MultiPolygon types
                    if (!parcel.geometry_json && !parcel.geometry) {
                      console.warn(
                        `🔍 Parcel ${realIndex} (object_id: ${parcel.object_id}) has no geometry data - skipping`
                      );
                      return;
                    }

                    let geometryJson;
                    try {
                      if (
                        parcel.geometry &&
                        typeof parcel.geometry === "object"
                      ) {
                        geometryJson = parcel.geometry;
                        if (realIndex === 0)
                          console.log("🔍 Using parcel.geometry");
                      } else if (parcel.geometry_json) {
                        if (typeof parcel.geometry_json === "object") {
                          geometryJson = parcel.geometry_json;
                          if (realIndex === 0)
                            console.log(
                              "🔍 Using parcel.geometry_json (object)"
                            );
                        } else {
                          geometryJson = JSON.parse(parcel.geometry_json);
                          if (realIndex === 0)
                            console.log(
                              "🔍 Using parcel.geometry_json (parsed string)"
                            );
                        }
                      } else {
                        console.warn(
                          `🔍 Parcel ${realIndex} has no valid geometry data`
                        );
                        return;
                      }

                      if (realIndex === 0) {
                        console.log("🔍 Parsed geometry:", geometryJson);
                        console.log("🔍 Geometry type:", geometryJson.type);
                        console.log(
                          "🔍 Has coordinates:",
                          !!geometryJson.coordinates
                        );
                      }
                    } catch (err) {
                      console.error(
                        `🔍 Error parsing geometry for parcel ${realIndex}:`,
                        err
                      );
                      return;
                    }

                    if (geometryJson.type === "Polygon") {
                      try {
                        if (realIndex === 0) {
                          console.log(
                            "🔍 Creating Polygon graphic with coordinates:",
                            geometryJson.coordinates[0]
                          );
                        }

                        const graphic = new Graphic({
                          geometry: {
                            type: "polygon",
                            rings: geometryJson.coordinates[0],
                          },
                          attributes: {
                            object_id: parcel.object_id,
                            floor_count: parcel.floor_count,
                            tdad_tbqe: parcel.tdad_tbqe,
                            area: parcel.area,
                            perimeter: parcel.perimeter,
                          },
                          symbol: {
                            type: "simple-fill",
                            color: "#353535",
                            opacity: 0.2,
                            outline: {
                              color: "#ffffff5b",
                              width: 0.1,
                            },
                          },
                          popupTemplate: isMobile ? null : popupTemplate,
                        });

                        parcelsLayer.add(graphic);
                        successCount++;

                        if (realIndex === 0) {
                          console.log(
                            "🔍 Successfully created and added graphic"
                          );
                        }
                      } catch (err) {
                        console.error(
                          `🔍 Error creating Polygon graphic for parcel ${parcel.object_id}:`,
                          err
                        );
                      }
                    } else if (geometryJson.type === "MultiPolygon") {
                      geometryJson.coordinates.forEach(
                        (polygonCoords, polygonIndex) => {
                          try {
                            if (!polygonCoords || !polygonCoords[0]) {
                              return;
                            }

                            const graphic = new Graphic({
                              geometry: {
                                type: "polygon",
                                rings: polygonCoords[0],
                              },
                              attributes: {
                                object_id: parcel.object_id,
                                floor_count: parcel.floor_count,
                                area: parcel.area,
                                perimeter: parcel.perimeter,
                                polygon_part: polygonIndex + 1,
                              },
                              symbol: {
                                type: "simple-fill",
                                color: "#353535",
                                opacity: 0.2,
                                outline: {
                                  color: "#ffffff5b",
                                  width: 0.1,
                                },
                              },
                              popupTemplate: isMobile ? null : popupTemplate,
                            });

                            parcelsLayer.add(graphic);
                            successCount++;
                          } catch (err) {
                            console.error(
                              `🔍 Error processing MultiPolygon part ${polygonIndex} for parcel ${parcel.object_id}:`,
                              err
                            );
                          }
                        }
                      );
                    }
                  } catch (err) {
                    console.error(`🔍 Error processing parcel:`, err);
                  }
                });

                // console.log(`🔍 Added ${successCount} graphics from chunk ${startIdx}-${endIdx-1}`);

                // Process next chunk if there are more parcels
                if (endIdx < parcels.length) {
                  setTimeout(() => {
                    processParcelChunk(endIdx);
                  }, 10); // Small delay to prevent UI freezing
                } else {
                  // All chunks processed
                  // console.log(`🔍 All parcels processed! Total loaded: ${parcels.length}`);
                  updateMapProgress(100, "نقشه آماده است!");
                  setTimeout(() => {
                    setLoading(false);
                    completeMapLoading();
                  }, 500);
                  setApiStatus("success");
                  setDataSource("api");
                }
              };

              // Start processing the first chunk
              parcelsLayer.removeAll();
              updateMapProgress(95, "پردازش اطلاعات قطعات...");
              processParcelChunk(0);
            } catch (fetchError) {
              console.error("🔍 Fetch error:", fetchError);
              console.error("🔍 Error details:", {
                message: fetchError.message,
                name: fetchError.name,
                stack: fetchError.stack,
              });
              setApiStatus("failed");
              setDataSource("local");
              parcelsLayer.removeAll();
              loadStaticGeoJSON();
              return;
            }
          } catch (error) {
            console.error("🔍 Error in loadAllParcels:", error);
            setApiStatus("failed");
            setDataSource("local");
            parcelsLayer.removeAll();
            updateMapProgress(95, "بارگذاری داده‌های پشتیبان...");
            loadStaticGeoJSON();
            setTimeout(() => {
              setLoading(false);
              completeMapLoading();
            }, 1000);
          }
        };
      } catch (error) {
        console.error("🔍 Error initializing map:", error);
        updateMapProgress(100, "نقشه آماده است!");
        setTimeout(() => {
          setLoading(false);
          completeMapLoading();
        }, 500);
      }
    };

    initMap();
    return () => {
      if (viewRef.current) {
        viewRef.current.destroy();
      }
    };
  }, []);

  // تابع جستجوی قطعات
  const handleSearch = () => {
    if (!searchQuery.trim() || !viewRef.current) {
      return;
    }

    setIsSearching(true);

    // جستجو از طریق API به جای فایل محلی
    const apiUrl = `https://backend.ir/admin/api/parcels/all_parcels/?search=${searchQuery.trim()}`;

    fetch(apiUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      mode: "cors",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        let results = [];

        // تبدیل داده‌های API به ساختار مورد نیاز برای نمایش
        if (Array.isArray(data)) {
          results = data;
        } else if (data.results && Array.isArray(data.results)) {
          results = data.results;
        } else {
          console.warn("Unexpected API response structure:", data);
        }

        // console.log(`🔍 جستجو ${results.length} نتیجه برای "${searchQuery}" پیدا کرد`);

        // ذخیره نتایج برای نمایش
        setSearchResults(
          results.map((parcel) => ({
            attributes: {
              object_id: parcel.object_id,
              floor_count: parcel.floor_count || 0,
              area: parcel.area || 0,
              perimeter: parcel.perimeter || 0,
            },
            geometry:
              parcel.geometry || JSON.parse(parcel.geometry_json || "{}"),
          }))
        );

        // اگر فقط یک نتیجه پیدا شد، به آن زوم کن
        if (results.length === 1) {
          const parcel = results[0];
          const centroid = {
            lat: parcel.latitude,
            lng: parcel.longitude,
          };

          // زوم به مختصات نتیجه پیدا شده
          viewRef.current.goTo(
            {
              target: centroid,
              zoom: 18,
            },
            {
              duration: 1000,
              easing: "ease-out",
            }
          );

          // هایلایت کردن نتیجه روی نقشه
          highlightParcel(parcel);
        }
      })
      .catch((error) => {
        console.error("🔍 خطا در جستجو:", error);

        // اگر API با خطا مواجه شد، تلاش کنیم از داده‌های محلی استفاده کنیم
        searchInLocalData();
      })
      .finally(() => {
        setIsSearching(false);
      });
  };

  // تابع جستجو در داده‌های محلی (پشتیبان)
  const searchInLocalData = () => {
    if (!parcelsDataRef.current) {
      console.warn("🔍 داده‌های محلی موجود نیست");
      return;
    }

    // تبدیل عبارت جستجو به عدد اگر فقط شامل اعداد باشد
    const isNumeric = /^\d+$/.test(searchQuery.trim());
    const numericQuery = isNumeric ? parseInt(searchQuery.trim(), 10) : null;

    try {
      // جستجو در داده‌های قطعات
      const results = [];

      parcelsDataRef.current.forEach((feature, idx) => {
        // جستجو بر اساس شماره قطعه (OBJECTID)
        if (
          numericQuery !== null &&
          feature.properties.OBJECTID === numericQuery
        ) {
          results.push({
            feature,
            attributes: {
              object_id: feature.properties.OBJECTID || idx,
              floor_count: feature.properties.tdad_tbqe || 0,
              area: feature.properties.Shape_Area || 0,
              perimeter: feature.properties.Shape_Length || 0,
            },
            geometry: feature.geometry,
          });
        }
        // جستجو بر اساس سایر ویژگی‌ها (محله، آدرس و غیره)
        else if (!isNumeric) {
          const query = searchQuery.trim().toLowerCase();
          const searchableProps = [
            feature.properties.mahalle_name || "", // نام محله
            feature.properties.address || "", // آدرس
            feature.properties.land_use || "", // کاربری زمین
            String(feature.properties.OBJECTID || ""),
          ].map((prop) => prop.toLowerCase());

          if (searchableProps.some((prop) => prop.includes(query))) {
            results.push({
              feature,
              attributes: {
                object_id: feature.properties.OBJECTID || idx,
                floor_count: feature.properties.tdad_tbqe || 0,
                area: feature.properties.Shape_Area || 0,
                perimeter: feature.properties.Shape_Length || 0,
              },
              geometry: feature.geometry,
            });
          }
        }
      });

      console.log(
        `🔍 جستجوی محلی ${results.length} نتیجه برای "${searchQuery}" پیدا کرد`
      );
      setSearchResults(results);

      // اگر فقط یک نتیجه پیدا شد، به آن زوم کن
      if (results.length === 1) {
        zoomToParcel(results[0]);
      }
    } catch (error) {
      console.error("🔍 خطا در جستجوی محلی:", error);
    }
  };

  // تابع هایلایت کردن قطعه در نقشه
  const highlightParcel = (parcel) => {
    if (!viewRef.current || !parcel) {
      return;
    }

    try {
      viewRef.current.graphics.removeAll();

      loadModules(["esri/Graphic", "esri/geometry/Polygon"])
        .then(([Graphic, Polygon]) => {
          // اگر geometry_json موجود است، آن را استفاده کن
          let geometryJson;
          try {
            if (parcel.geometry && typeof parcel.geometry === "object") {
              geometryJson = parcel.geometry;
            } else if (parcel.geometry_json) {
              if (typeof parcel.geometry_json === "object") {
                geometryJson = parcel.geometry_json;
              } else {
                geometryJson = JSON.parse(parcel.geometry_json);
              }
            }

            if (!geometryJson) {
              console.warn("نمی‌توان هندسه قطعه را پیدا کرد");
              return;
            }

            let rings;
            if (geometryJson.type === "Polygon") {
              rings = geometryJson.coordinates[0];
            } else if (geometryJson.type === "MultiPolygon") {
              rings = geometryJson.coordinates[0][0];
            } else {
              console.warn(`نوع هندسه پشتیبانی نشده: ${geometryJson.type}`);
              return;
            }

            // اضافه کردن گرافیک هایلایت
            const highlightGraphic = new Graphic({
              geometry: {
                type: "polygon",
                rings: rings,
              },
              symbol: {
                type: "simple-fill",
                color: [255, 255, 0, 0.3],
                outline: {
                  color: [255, 255, 0, 1],
                  width: 2,
                },
              },
            });

            viewRef.current.graphics.add(highlightGraphic);
          } catch (error) {
            console.error("خطا در هایلایت کردن قطعه:", error);
          }
        })
        .catch((err) => {
          console.error("🔍 خطا در بارگذاری ماژول‌های ArcGIS:", err);
        });
    } catch (error) {
      console.error("🔍 خطا در highlightParcel:", error);
    }
  };

  // زوم به قطعه مورد نظر
  const zoomToParcel = (parcel) => {
    if (!viewRef.current || !parcel || !parcel.geometry) {
      return;
    }

    try {
      // هایلایت کردن قطعه انتخاب شده
      viewRef.current.graphics.removeAll();

      loadModules(["esri/Graphic", "esri/geometry/Polygon"])
        .then(([Graphic, Polygon]) => {
          // ساخت هندسه پولیگون
          const polygonGeometry = new Polygon({
            rings:
              parcel.geometry.type === "Polygon"
                ? parcel.geometry.coordinates
                : parcel.geometry.coordinates[0],
          });

          // اضافه کردن گرافیک هایلایت
          const highlightGraphic = new Graphic({
            geometry: polygonGeometry,
            symbol: {
              type: "simple-fill",
              color: [255, 255, 0, 0.3],
              outline: {
                color: [255, 255, 0, 1],
                width: 2,
              },
            },
          });

          viewRef.current.graphics.add(highlightGraphic);

          // زوم به قطعه
          viewRef.current.goTo(
            {
              target: polygonGeometry.extent.expand(1.5),
            },
            {
              duration: 1000,
              easing: "ease-out",
            }
          );
        })
        .catch((err) => {
          console.error("🔍 Error zooming to parcel:", err);
        });
    } catch (error) {
      console.error("🔍 Error in zoomToParcel:", error);
    }
  };

  return (
    <div className="SelectOfMap">
      <h2>انتخاب قطعه</h2>

      {/* API Test Button for debugging */}
      <div
        style={{
          marginBottom: "20px",
          padding: "10px",
          backgroundColor: "#f8f9fa",
          borderRadius: "5px",
        }}
      >
        <button
          onClick={async () => {
            try {
              console.log("🔍 Testing API connection...");
              const response = await fetch(
                "https://backend.ir/admin/api/parcels/?format=json",
                {
                  method: "GET",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                  },
                  mode: "cors",
                }
              );
              console.log("🔍 Test response status:", response.status);
              if (response.ok) {
                const data = await response.json();
                console.log("🔍 Test response data:", data);
                alert("API connection successful! Check console for details.");
              } else {
                console.error(
                  "🔍 Test failed:",
                  response.status,
                  response.statusText
                );
                alert(
                  `API test failed: ${response.status} ${response.statusText}`
                );
              }
            } catch (error) {
              console.error("🔍 Test error:", error);
              alert(`API test error: ${error.message}`);
            }
          }}
          style={{
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Test API Connection
        </button>
        <span style={{ marginLeft: "10px", fontSize: "12px", color: "#666" }}>
          Click to test API connection and see console output
        </span>
      </div>

      {/* نمایش وضعیت بارگذاری داده‌ها */}
      {/* {!loading && ( */}
      {/* // <div className="data-source-status">
        //   {dataSource === 'api' && ( */}
      {/* //     <div className="status-message success">
        //       <i className="ri-cloud-line"></i>
        //       <span>داده‌ها از سرور بارگذاری شده‌اند</span>
        //     </div>
        //   )}
        //   {dataSource === 'local' && ( */}
      {/* //     <div className="status-message warning">
        //       <i className="ri-folder-line"></i>
        //       <span>داده‌ها از منبع محلی بارگذاری شده‌اند</span>
        //     </div>
        //   )}
        //   {apiStatus === 'checking' && ( */}
      {/* //     <div className="status-message info">
        //       <i className="ri-loader-line rotating"></i>
        //       <span>در حال بررسی اتصال به سرور...</span>
        //     </div>
        //   )}
          
        // </div> */}

      {/* باکس جستجو */}
      {/* <div className="search-container">
        <input 
          type="text" 
          placeholder="جستجو بر اساس شماره قطعه..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="search-input"
        />
        <button 
          onClick={handleSearch} 
          className="search-button"
          disabled={isSearching}
        >
          {isSearching ? 'در حال جستجو...' : 'جستجو'}
        </button>
      </div> */}

      {/* نمایش نتایج جستجو */}
      {searchResults.length > 0 && (
        <div className="search-results">
          <h3>نتایج جستجو ({searchResults.length})</h3>
          <ul>
            {searchResults.map((result, index) => (
              <li key={index} onClick={() => zoomToParcel(result)}>
                قطعه شماره {result.attributes.object_id}
                {result.attributes.floor_count > 0 &&
                  ` - ${result.attributes.floor_count} طبقه`}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="map-wrapper" style={{ position: "relative" }}>
        <div id="viewDiv"></div>

        {/* Minimal Loading Indicator */}
        <MinimalMapLoading
          isLoading={isMapLoading}
          progress={mapProgress}
          message={mapLoadingMessage || "در حال بارگذاری نقشه..."}
          position="center"
          size="medium"
          theme="transparent"
        />
      </div>
    </div>
  );
};

export default SelectOfMap;
