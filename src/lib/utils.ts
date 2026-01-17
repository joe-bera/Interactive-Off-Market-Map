import { PropertyType } from '@/types/property';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatLotSize(sqft: number): string {
  if (sqft >= 43560) {
    const acres = sqft / 43560;
    return `${acres.toFixed(2)} acres`;
  }
  return `${formatNumber(sqft)} sq ft`;
}

export function getPropertyTypeLabel(type: PropertyType): string {
  const labels: Record<PropertyType, string> = {
    retail: 'Retail',
    industrial: 'Industrial',
    land: 'Land',
    office: 'Office',
  };
  return labels[type];
}

export function getPropertyTypeColor(type: PropertyType): string {
  const colors: Record<PropertyType, string> = {
    retail: '#F59E0B',      // amber
    industrial: '#F59E0B',  // amber
    land: '#F59E0B',        // amber
    office: '#F59E0B',      // amber
  };
  return colors[type];
}
