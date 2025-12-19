// MiniMap.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";

export default function MiniMap({ coords, location, id }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Wait until the component is REALLY mounted in the DOM
    const timer = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted)
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "8px",
          background: "rgba(0,0,0,0.06)",
        }}
      />
    );

  return (
    <div id={`minimap-${id}`} style={{ width: "100%", height: "100%" }}>
      <MapContainer
        key={`map-${id}`}     
        center={coords}
        zoom={12}
        attributionControl={false}
        dragging={false}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
      <TileLayer url="https://basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png" />

        <Marker position={coords}>
          <Popup>{location}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
