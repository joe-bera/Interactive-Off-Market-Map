'use client';

import { MapContainer as LeafletMapContainer, TileLayer } from 'react-leaflet';
import { Property, PropertyType } from '@/types/property';
import PropertyMarker from './PropertyMarker';
import 'leaflet/dist/leaflet.css';

interface MapContainerProps {
  properties: Property[];
  activeFilters: PropertyType[];
  selectedProperty: Property | null;
  onPropertySelect: (property: Property) => void;
}

// Default center: Redlands/Beaumont area
const DEFAULT_CENTER: [number, number] = [33.95, -117.05];
const DEFAULT_ZOOM = 10;

// Dark map tiles from CartoDB
const DARK_TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

export default function MapContainer({
  properties,
  activeFilters,
  selectedProperty,
  onPropertySelect,
}: MapContainerProps) {
  const filteredProperties = properties.filter((p) => activeFilters.includes(p.propertyType));

  return (
    <LeafletMapContainer
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      className="h-full w-full"
      zoomControl={false}
    >
      <TileLayer url={DARK_TILE_URL} attribution={TILE_ATTRIBUTION} />
      {filteredProperties.map((property) => (
        <PropertyMarker
          key={property.id}
          property={property}
          isSelected={selectedProperty?.id === property.id}
          onClick={() => onPropertySelect(property)}
        />
      ))}
    </LeafletMapContainer>
  );
}
