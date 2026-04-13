import React from 'react';
import type { Category, FilterState, PriceRange, ServiceType } from '../types/service.types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex flex-wrap gap-6 items-end">
        {/* فلتر النوع */}
        <div className="flex-1 min-w-45">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            نوع الخدمة
          </label>
          <select
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value as ServiceType | 'all')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">الكل</option>
            <option value="design">تصميم</option>
            <option value="development">تطوير</option>
            <option value="marketing">تسويق</option>
          </select>
        </div>

        {/* فلتر السعر */}
        <div className="flex-1 min-w-45">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            نطاق السعر
          </label>
          <select
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value as PriceRange | 'all')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">الكل</option>
            <option value="low">أقل من 500$</option>
            <option value="medium">500$ - 1500$</option>
            <option value="high">أكثر من 1500$</option>
          </select>
        </div>

        {/* فلتر التصنيف */}
        <div className="flex-1 min-w-45">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            التصنيف
          </label>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value as Category | 'all')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">الكل</option>
            <option value="business">أعمال</option>
            <option value="creative">إبداعي</option>
            <option value="technical">تقني</option>
          </select>
        </div>

        {/* زر إعادة تعيين */}
        <div className="min-w-30">
          <button
            onClick={onReset}
            disabled={!hasActiveFilters}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
              hasActiveFilters
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            🗑️ مسح الكل
          </button>
        </div>
      </div>

      {/* عرض الفلاتر النشطة */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-600">الفلاتر النشطة:</span>
          {filters.type !== 'all' && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-sm">
              النوع: {filters.type === 'design' ? 'تصميم' : filters.type === 'development' ? 'تطوير' : 'تسويق'}
            </span>
          )}
          {filters.priceRange !== 'all' && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-sm">
              السعر: {filters.priceRange === 'low' ? 'أقل من 500$' : filters.priceRange === 'medium' ? '500-1500$' : 'أكثر من 1500$'}
            </span>
          )}
          {filters.category !== 'all' && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-sm">
              التصنيف: {filters.category === 'business' ? 'أعمال' : filters.category === 'creative' ? 'إبداعي' : 'تقني'}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;