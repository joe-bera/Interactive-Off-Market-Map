'use client';

import { Marker } from 'react-leaflet';
import L from 'leaflet';
import { Property, PropertyType } from '@/types/property';

interface PropertyMarkerProps {
  property: Property;
  isSelected: boolean;
  onClick: () => void;
}

// SVG icons for each property type
const iconSvgs: Record<PropertyType, string> = {
  office: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,
  industrial: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>`,
  retail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>`,
  land: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10v.2A3 3 0 0 1 8.9 16v0H5v0h0a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M10.3 14H20a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-2.6"/><path d="m17 14 3-3"/><path d="m11 19-3-3"/><path d="M18.8 14a3 3 0 0 0 .2-1V10a3 3 0 0 0-6 0v.2"/></svg>`,
};

function createCustomIcon(propertyType: PropertyType, isSelected: boolean) {
  const size = isSelected ? 44 : 36;
  const iconSize = isSelected ? 18 : 14;

  const html = `
    <div style="
      width: ${size}px;
      height: ${size}px;
      background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4), 0 2px 4px rgba(0,0,0,0.3);
      border: 2px solid rgba(255,255,255,0.3);
      ${isSelected ? 'animation: pulse 1.5s ease-in-out infinite;' : ''}
    ">
      <div style="
        transform: rotate(45deg);
        width: ${iconSize}px;
        height: ${iconSize}px;
        color: #000;
      ">
        ${iconSvgs[propertyType]}
      </div>
    </div>
    <style>
      @keyframes pulse {
        0%, 100% { transform: rotate(-45deg) scale(1); box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4); }
        50% { transform: rotate(-45deg) scale(1.1); box-shadow: 0 6px 20px rgba(245, 158, 11, 0.6); }
      }
    </style>
  `;

  return L.divIcon({
    html,
    className: 'custom-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

export default function PropertyMarker({ property, isSelected, onClick }: PropertyMarkerProps) {
  const icon = createCustomIcon(property.propertyType, isSelected);

  return (
    <Marker
      position={[property.lat, property.lng]}
      icon={icon}
      eventHandlers={{
        click: onClick,
      }}
    />
  );
}
