'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Property, PropertyType } from '@/types/property';
import { properties } from '@/data/properties';
import FilterPanel from '@/components/FilterPanel';
import PropertyDossier from '@/components/PropertyDossier';
import { Map } from 'lucide-react';

// Dynamic import to prevent SSR issues with Leaflet
const MapContainer = dynamic(() => import('@/components/MapContainer'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Map className="w-12 h-12 text-amber-500 animate-pulse" />
        <span className="text-white/60 text-sm">Loading Map...</span>
      </div>
    </div>
  ),
});

const ALL_PROPERTY_TYPES: PropertyType[] = ['retail', 'industrial', 'land', 'office'];

export default function Home() {
  const [activeFilters, setActiveFilters] = useState<PropertyType[]>(ALL_PROPERTY_TYPES);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isDossierOpen, setIsDossierOpen] = useState(false);

  const handlePropertySelect = (property: Property) => {
    setSelectedProperty(property);
    setIsDossierOpen(true);
  };

  const handleCloseDossier = () => {
    setIsDossierOpen(false);
  };

  return (
    <main className="h-screen w-screen relative overflow-hidden bg-gray-900">
      {/* Header Banner */}
      <div className="absolute top-0 left-0 right-0 z-[999] pointer-events-none">
        <div className="flex justify-center pt-4">
          <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-xl px-6 py-3 pointer-events-auto">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <Map className="w-5 h-5 text-black" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg tracking-wide">
                  APEX OFF-MARKET VAULT
                </h1>
                <p className="text-white/50 text-xs tracking-wider">
                  EXCLUSIVE COMMERCIAL PROPERTIES
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="absolute inset-0">
        <MapContainer
          properties={properties}
          activeFilters={activeFilters}
          selectedProperty={selectedProperty}
          onPropertySelect={handlePropertySelect}
        />
      </div>

      {/* Filter Panel */}
      <FilterPanel activeFilters={activeFilters} onFilterChange={setActiveFilters} />

      {/* Property Count Badge */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-black/60 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2">
        <span className="text-white/60 text-sm">
          Showing{' '}
          <span className="text-amber-500 font-semibold">
            {properties.filter((p) => activeFilters.includes(p.propertyType)).length}
          </span>{' '}
          of{' '}
          <span className="text-white font-semibold">{properties.length}</span>{' '}
          properties
        </span>
      </div>

      {/* Property Dossier Sidebar */}
      <PropertyDossier
        property={selectedProperty}
        isOpen={isDossierOpen}
        onClose={handleCloseDossier}
      />
    </main>
  );
}
