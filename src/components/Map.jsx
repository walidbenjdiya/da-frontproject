// import L from "leaflet";
// import "leaflet/dist/leaflet.css";
// import {
//   MapContainer,
//   TileLayer,
//   Popup,
//   GeoJSON,
//   CircleMarker,
//   useMap,
// } from "react-leaflet";
// import { useEffect, useMemo, useRef, useState } from "react";
// import { Box } from "@mui/material";
// import { request } from "../utils/apiHelperReporting";
// import iconUrl from "leaflet/dist/images/marker-icon.png";
// import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
// import shadowUrl from "leaflet/dist/images/marker-shadow.png";

// /* =====================
//    LEAFLET ICON FIX
//    ===================== */
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl,
//   iconUrl,
//   shadowUrl,
// });

// /* =====================
//    CA COLOR SCALE
//    ===================== */
// const CA_LEGEND = [
//   { label: "< 5 M MAD", min: 0, max: 5_000_000, color: "#93c5fd" },
//   { label: "5 – 15 M MAD", min: 5_000_000, max: 15_000_000, color: "#3b82f6" },
//   { label: "15 – 30 M MAD", min: 15_000_000, max: 30_000_000, color: "#f97316" },
//   { label: "30 – 50 M MAD", min: 30_000_000, max: 50_000_000, color: "#dc2626" },
//   { label: "> 50 M MAD", min: 50_000_000, max: Infinity, color: "#7f1d1d" },
// ];

// const getColorByCA = (ca) =>
//   CA_LEGEND.find((r) => ca >= r.min && ca < r.max)?.color || "#93c5fd";

// const getSizeMultiplierByCA = (ca) => {
//   if (ca < 5_000_000) return 1;
//   if (ca < 15_000_000) return 1.8;
//   if (ca < 30_000_000) return 2.6;
//   if (ca < 50_000_000) return 3.4;
//   return 4.2;
// };

// const getRadius = (zoom, ca) => {
//   const base = zoom >= 11 ? 7 : zoom >= 9 ? 5 : 3;
//   return base * getSizeMultiplierByCA(ca);
// };

// /* =====================
//    LEGEND
//    ===================== */
// function CALegend() {
//   const map = useMap();

//   useEffect(() => {
//     const legend = L.control({ position: "topleft" });

//     legend.onAdd = () => {
//       const div = L.DomUtil.create("div");
//       div.style.background = "rgba(255,255,255,0.95)";
//       div.style.padding = "12px 14px";
//       div.style.borderRadius = "10px";
//       div.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)";
//       div.style.fontSize = "13px";

//       div.innerHTML = `
//         <div style="font-weight:700; margin-bottom:8px;color:black;">
//           CA par station
//         </div>
//         ${CA_LEGEND.map(
//         (i) => `
//           <div style="display:flex;  align-items:center; margin-bottom:6px;">
//             <div style="width:14px;height:14px;border-radius:50%;background:${i.color};margin-right:8px;"></div>
//             <div style="color:black;">${i.label}</div>
//           </div>`
//       ).join("")}
//       `;

//       L.DomEvent.disableClickPropagation(div);
//       return div;
//     };

//     legend.addTo(map);
//     return () => legend.remove();
//   }, [map]);

//   return null;
// }

// /* =====================
//    MAIN MAP
//    ===================== */
// export default function MarocMap() {
//   const mapRef = useRef(null);

//   const [geojsonData, setGeojsonData] = useState(null);
//   const [stations, setStations] = useState([]);
//   const [selectedCity, setSelectedCity] = useState(null);
//   const [zoom, setZoom] = useState(6);

//   /* ---------- LOAD BORDERS ---------- */
//   useEffect(() => {
//     fetch("/morocco_provinces_simplified.geojson")
//       .then((res) => res.json())
//       .then(setGeojsonData);
//   }, []);

//   /* ---------- LOAD STATIONS ---------- */
//   useEffect(() => {
//     async function loadStations() {
//       const result = await request("/api/post/stations/ca-map");
//       if (!Array.isArray(result)) return;

//       setStations(
//         result.map((s) => ({
//           stationId: s.stationId,
//           stationName: s.stationNom,
//           ca: Number(s.ca) || 0,              // 🔹 CA station
//           caVille: Number(s.ca_ville) || 0,
//           latitude: s.stationLatitude,
//           longitude: s.stationLongitude,
//           ville: s.villeNom,
//           villeLatitude: s.villeLatitude,
//           villeLongitude: s.villeLongitude,
//         }))
//       );
//     }
//     loadStations();
//   }, []);

//   /* ---------- BUILD CITIES ---------- */
//   const cities = useMemo(() => {
//     return Object.values(
//       stations.reduce((acc, s) => {
//         if (
//           !s.ville ||
//           typeof s.villeLatitude !== "number" ||
//           typeof s.villeLongitude !== "number"
//         ) {
//           return acc;
//         }

//         if (!acc[s.ville]) {
//           acc[s.ville] = {
//             ville: s.ville,
//             latitude: s.villeLatitude,
//             longitude: s.villeLongitude,

//             ca: s.caVille,     
//             stations: [],
//           };
//         }

//         acc[s.ville].stations.push(s);
//         return acc;
//       }, {})
//     );
//   }, [stations]);


//   /* ---------- ESC RESET ---------- */
//   useEffect(() => {
//     const onKeyDown = (e) => {
//       if (e.key === "Escape") {
//         setSelectedCity(null);
//         mapRef.current?.flyTo([31.7917, -7.0926], 6, { duration: 0.6 });
//       }
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, []);

//   return (
//     <Box sx={{ width: "100%", position: "relative" }}>
//       {/* BREADCRUMB */}
//       <Box sx={{ mb: 1.5, fontSize: 13, fontWeight: 600 }}>
//         <span
//           style={{ cursor: selectedCity ? "pointer" : "default" }}
//           onClick={() => setSelectedCity(null)}
//         >
//           Maroc
//         </span>
//         {selectedCity && (
//           <>
//             {" "}
//             › <span style={{ color: "#1d4ed8" }}>{selectedCity.ville}</span>
//           </>
//         )}
//       </Box>

//       <Box sx={{ height: 600 }}>
//         {selectedCity && (
//           <Box
//             sx={{
//               position: "absolute",
//               top: 56,
//               right: 16,
//               zIndex: 1000, // 🔥 ABOVE LEAFLET
//             }}
//           >
//             <Box
//               onClick={() => setSelectedCity(null)}
//               sx={{
//                 px: 2,
//                 py: 1,
//                 borderRadius: "999px",
//                 bgcolor: "#1d4ed8",
//                 color: "#fff",
//                 fontSize: 13,
//                 fontWeight: 600,
//                 cursor: "pointer",
//                 boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
//                 "&:hover": {
//                   bgcolor: "#1e40af",
//                 },
//               }}
//             >
//               ← Retour aux villes
//             </Box>
//           </Box>
//         )}

//         <MapContainer
//           center={[31.7917, -7.0926]}
//           zoom={zoom}
//           style={{ height: "100%", width: "100%" }}
//           scrollWheelZoom
//           whenCreated={(map) => {
//             mapRef.current = map;
//             map.on("zoomend", () => {
//               const z = map.getZoom();
//               setZoom(z);
//               if (z < 8) setSelectedCity(null);
//             });
//           }}
//         >
//           <CALegend />

//           <TileLayer url="https://basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png" />

//           {geojsonData && (
//             <GeoJSON
//               data={geojsonData}
//               style={{
//                 color: "#555",
//                 weight: 1,
//                 fillColor: "#e5e5e5",
//                 fillOpacity: 0.3,
//               }}
//             />
//           )}

//           {/* CITY VIEW */}
//           {!selectedCity &&
//             cities.map((c) => (
//               <CircleMarker
//                 key={c.ville}
//                 center={[c.latitude, c.longitude]}
//                 radius={getRadius(zoom, c.ca)}
//                 pathOptions={{
//                   color: getColorByCA(c.ca),
//                   fillColor: getColorByCA(c.ca),
//                   fillOpacity: 0.85,
//                   weight: 1,
//                 }}
//                 eventHandlers={{
//                   mouseover: (e) => e.target.openPopup(),
//                   mouseout: (e) => e.target.closePopup(),
//                   click: () => {
//                     setSelectedCity(c);
//                     mapRef.current?.flyTo(
//                       [c.latitude, c.longitude],
//                       10,
//                       { duration: 0.8 }
//                     );
//                   },
//                 }}
//               >
//                 <Popup closeButton={false}>
//                   <strong>{c.ville}</strong>
//                   <br />
//                   CA total : {c.ca.toLocaleString("fr-FR")} MAD
//                   <br />
//                   Stations : {c.stations.length}
//                 </Popup>
//               </CircleMarker>
//             ))}

//           {/* STATION VIEW */}
//           {selectedCity &&
//             selectedCity.stations.map(
//               (s) =>
//                 typeof s.latitude === "number" &&
//                 typeof s.longitude === "number" && (
//                   <CircleMarker
//                     key={s.stationId}
//                     center={[s.latitude, s.longitude]}
//                     radius={getRadius(zoom, s.ca)}
//                     pathOptions={{
//                       color: getColorByCA(s.ca),
//                       fillColor: getColorByCA(s.ca),
//                       fillOpacity: 0.85,
//                       weight: 1,
//                     }}
//                     eventHandlers={{
//                       mouseover: (e) => e.target.openPopup(),
//                       mouseout: (e) => e.target.closePopup(),
//                     }}
//                   >
//                     <Popup closeButton={false} autoClose={false}>
//                       <strong>{s.stationName}</strong>
//                       <br />
//                       CA total : {s.ca.toLocaleString("fr-FR")} MAD
//                     </Popup>
//                   </CircleMarker>
//                 )
//             )}

//         </MapContainer>
//       </Box>
//     </Box>
//   );
// }


import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.heat";

import {
  MapContainer,
  TileLayer,
  Popup,
  GeoJSON,
  CircleMarker,
  useMap,
} from "react-leaflet";

import { useEffect, useMemo, useRef, useState } from "react";
import { Box } from "@mui/material";
import { request } from "../utils/apiHelperReporting";

import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

/* =====================
   HEAT LAYER (CA-DRIVEN)
===================== */
function HeatLayer({ points, zoom }) {
  const map = useMap();

  useEffect(() => {
    if (!map || zoom >= 9 || points.length === 0) return;

    const logValues = points.map(p =>
  Math.log10((p.ca || 1) + 1)
);

const maxLog = Math.max(...logValues, 1);

    const heatData = points.map((p) => [
      p.lat,
      p.lng,
      Math.min((p.ca || 0) / maxLog, 1),
    ]);

    const heatLayer = L.heatLayer(heatData, {
      radius: zoom < 6 ? 22 : 16,
      blur: zoom < 6 ? 28 : 20,
      maxZoom: 9,

      gradient: {
        0.0: "#FFF3E0", // CA très faible
        0.25: "#FFD8A8",
        0.5: "#FFB74D",
        0.75: "#FB8C00",
        1.0: "#5a0c02ff", // CA très élevé
      },
    });

    heatLayer.addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points, zoom]);

  return null;
}

/* =====================
   LEAFLET ICON FIX
===================== */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

/* =====================
   MAIN MAP
===================== */
export default function MarocMap() {
  const mapRef = useRef(null);

  const [geojsonData, setGeojsonData] = useState(null);
  const [stations, setStations] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [zoom, setZoom] = useState(6);

  /* ---------- LOAD BORDERS ---------- */
  useEffect(() => {
    fetch("/morocco_provinces_simplified.geojson")
      .then((res) => res.json())
      .then(setGeojsonData);
  }, []);

  /* ---------- LOAD STATIONS ---------- */
  useEffect(() => {
    async function loadStations() {
      const result = await request("/api/post/stations/ca-map");
      if (!Array.isArray(result)) return;

      setStations(
        result.map((s) => ({
          stationId: s.stationId,
          stationName: s.stationNom,
          ca: Number(s.ca) || 0,
          caVille: Number(s.ca_ville) || 0,
          latitude: s.stationLatitude,
          longitude: s.stationLongitude,
          ville: s.villeNom,
          villeLatitude: s.villeLatitude,
          villeLongitude: s.villeLongitude,
        }))
      );
    }
    loadStations();
  }, []);

  /* ---------- HEATMAP POINTS ---------- */
  const heatPoints = useMemo(
    () =>
      stations
        .filter(
          (s) =>
            typeof s.latitude === "number" &&
            typeof s.longitude === "number"
        )
        .map((s) => ({
          lat: s.latitude,
          lng: s.longitude,
          ca: s.ca, // 🔥 CA drives heat
        })),
    [stations]
  );

  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Box sx={{ height: 600 }}>
        <MapContainer
          center={[31.7917, -7.0926]}
          zoom={zoom}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom
          whenCreated={(map) => {
            mapRef.current = map;
            map.on("zoomend", () => {
              const z = map.getZoom();
              setZoom(z);
              if (z < 8) setSelectedCity(null);
            });
          }}
        >
          <TileLayer url="https://basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png" />

          {geojsonData && (
            <GeoJSON
              data={geojsonData}
              style={{
                color: "#555",
                weight: 1,
                fillColor: "#e5e5e5",
                fillOpacity: 0.3,
              }}
            />
          )}

          {/* 🔥 HEATMAP (ZOOMED OUT ONLY) */}
          {!selectedCity && zoom < 9 && (
            <HeatLayer
              zoom={zoom}
              points={heatPoints}
            />
          )}

          {/* 🎯 STATIONS (ZOOMED IN) */}
          {stations.map(
            (s) =>
              typeof s.latitude === "number" &&
              typeof s.longitude === "number" && (
                <CircleMarker
                  key={s.stationId}
                  center={[s.latitude, s.longitude]}
                  radius={6}
                  pathOptions={{
                    color: "transparent",
                    fillColor: "transparent",
                    fillOpacity: 0,
                  }}
                  eventHandlers={{
                    click: (e) => {
                      e.target.openPopup();
                    },
                  }}
                >
                  <Popup closeButton autoClose>
                    <strong>{s.stationName}</strong>
                    <br />
                    CA total : {s.ca.toLocaleString("fr-FR")} MAD
                  </Popup>
                </CircleMarker>
              )
          )}
        </MapContainer>
      </Box>
    </Box>
  );
}
