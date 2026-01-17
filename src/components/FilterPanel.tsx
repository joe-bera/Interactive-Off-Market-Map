'use client';

import { Building2, Factory, Store, TreePine, Filter } from 'lucide-react';
import { PropertyType } from '@/types/property';

interface FilterPanelProps {
  activeFilters: PropertyType[];
  onFilterChange: (filters: PropertyType[]) => void;
}

const filterOptions: { type: PropertyType; label: string; icon: React.ReactNode }[] = [
  { type: 'office', label: 'Office', icon: <Building2 className="w-4 h-4" /> },
  { type: 'industrial', label: 'Industrial', icon: <Factory className="w-4 h-4" /> },
  { type: 'retail', label: 'Retail', icon: <Store className="w-4 h-4" /> },
  { type: 'land', label: 'Land', icon: <TreePine className="w-4 h-4" /> },
];

export default function FilterPanel({ activeFilters, onFilterChange }: FilterPanelProps) {
  const toggleFilter = (type: PropertyType) => {
    if (activeFilters.includes(type)) {
      onFilterChange(activeFilters.filter((f) => f !== type));
    } else {
      onFilterChange([...activeFilters, type]);
    }
  };

  const isAllActive = activeFilters.length === filterOptions.length;

  const toggleAll = () => {
    if (isAllActive) {
      onFilterChange([]);
    } else {
      onFilterChange(filterOptions.map((f) => f.type));
    }
  };

  return (
    <div className="absolute top-4 left-4 z-[1000] bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl">
      <div className="flex items-center gap-2 mb-3 text-white/80">
        <Filter className="w-4 h-4 text-amber-500" />
        <span className="text-sm font-medium tracking-wide uppercase">Filter Properties</span>
      </div>

      <div className="flex flex-col gap-2">
        <button
          onClick={toggleAll}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            isAllActive
              ? 'bg-amber-500/20 border border-amber-500 text-amber-400'
              : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80'
          }`}
        >
          <span className="w-4 h-4 flex items-center justify-center text-xs">✓</span>
          <span>All Types</span>
        </button>

        {filterOptions.map(({ type, label, icon }) => {
          const isActive = activeFilters.includes(type);
          return (
            <button
              key={type}
              onClick={() => toggleFilter(type)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-amber-500/20 border border-amber-500 text-amber-400'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80'
              }`}
            >
              {icon}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
