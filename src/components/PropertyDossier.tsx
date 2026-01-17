'use client';

import { X, Phone, Lock, Building2, Factory, Store, TreePine, MapPin } from 'lucide-react';
import { Property, PropertyType } from '@/types/property';
import { formatCurrency, formatNumber, formatLotSize, getPropertyTypeLabel } from '@/lib/utils';

interface PropertyDossierProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

const typeIcons: Record<PropertyType, React.ReactNode> = {
  office: <Building2 className="w-4 h-4" />,
  industrial: <Factory className="w-4 h-4" />,
  retail: <Store className="w-4 h-4" />,
  land: <TreePine className="w-4 h-4" />,
};

export default function PropertyDossier({ property, isOpen, onClose }: PropertyDossierProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-[1001] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-black/80 backdrop-blur-xl border-l border-white/10 z-[1002] transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {property && (
          <div className="h-full flex flex-col overflow-y-auto">
            {/* Header */}
            <div className="relative">
              {/* Placeholder Image with gradient */}
              <div className="h-48 bg-gradient-to-br from-amber-500/30 via-amber-600/20 to-black relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-sm rounded-full text-white/80 hover:text-white hover:bg-black/60 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Property Type Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 backdrop-blur-sm border border-amber-500/50 rounded-full">
                  <span className="text-amber-400">{typeIcons[property.propertyType]}</span>
                  <span className="text-amber-400 text-sm font-medium">
                    {getPropertyTypeLabel(property.propertyType)}
                  </span>
                </div>
              </div>

              {/* Title Section */}
              <div className="p-6 pb-4">
                <h2 className="text-2xl font-bold text-white mb-2">{property.title}</h2>
                <div className="flex items-center gap-2 text-white/60">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{property.address}</span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="px-6 pb-4">
              <div className="text-3xl font-bold text-amber-500">
                {formatCurrency(property.price)}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="px-6 pb-6">
              <div className="grid grid-cols-2 gap-3">
                {property.buildingSize > 0 && (
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <div className="text-white/50 text-xs uppercase tracking-wider mb-1">
                      Building Size
                    </div>
                    <div className="text-white font-semibold">
                      {formatNumber(property.buildingSize)} sq ft
                    </div>
                  </div>
                )}

                <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                  <div className="text-white/50 text-xs uppercase tracking-wider mb-1">
                    Lot Size
                  </div>
                  <div className="text-white font-semibold">
                    {formatLotSize(property.lotSize)}
                  </div>
                </div>

                {property.yearBuilt && (
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <div className="text-white/50 text-xs uppercase tracking-wider mb-1">
                      Year Built
                    </div>
                    <div className="text-white font-semibold">{property.yearBuilt}</div>
                  </div>
                )}

                {property.capRate && (
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <div className="text-white/50 text-xs uppercase tracking-wider mb-1">
                      Cap Rate
                    </div>
                    <div className="text-white font-semibold">{property.capRate}%</div>
                  </div>
                )}
              </div>
            </div>

            {/* Private Notes - Highlighted Section */}
            <div className="px-6 pb-6">
              <div className="bg-amber-500/10 border-l-4 border-amber-500 rounded-r-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-4 h-4 text-amber-500" />
                  <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
                    Private Intel
                  </span>
                </div>
                <p className="text-white/90 text-sm leading-relaxed">
                  {property.privateNotes}
                </p>
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Contact Button */}
            <div className="p-6 border-t border-white/10">
              <button className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                <Phone className="w-5 h-5" />
                <span>Contact Broker</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
