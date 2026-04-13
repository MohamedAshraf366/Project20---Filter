import { useState, useMemo } from 'react';
import { servicesData } from '../data/servicesData';
import type { FilterState, Service } from '../types/service.types';

export const useFilteredServices = () => {
  const [filters, setFilters] = useState<FilterState>({
    type: 'all',
    priceRange: 'all',
    category: 'all'
  });

  const filteredServices = useMemo(() => {
    return servicesData.filter((service: Service) => {
      // فلترة حسب النوع
      if (filters.type !== 'all' && service.type !== filters.type) {
        return false;
      }
      
      // فلترة حسب السعر
      if (filters.priceRange !== 'all' && service.priceRange !== filters.priceRange) {
        return false;
      }
      
      // فلترة حسب التصنيف
      if (filters.category !== 'all' && service.category !== filters.category) {
        return false;
      }
      
      return true;
    });
  }, [filters]);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      type: 'all',
      priceRange: 'all',
      category: 'all'
    });
  };

  const hasActiveFilters = () => {
    return filters.type !== 'all' || 
           filters.priceRange !== 'all' || 
           filters.category !== 'all';
  };

  return {
    filters,
    filteredServices,
    updateFilter,
    resetFilters,
    hasActiveFilters: hasActiveFilters()
  };
};