export type PropertyType = 'retail' | 'industrial' | 'land' | 'office';

export interface Property {
  id: string;
  lat: number;
  lng: number;
  title: string;
  address: string;
  price: number;
  buildingSize: number;      // sq ft
  lotSize: number;           // sq ft or acres
  propertyType: PropertyType;
  privateNotes: string;      // Exclusive broker intel
  yearBuilt?: number;
  capRate?: number;
}
