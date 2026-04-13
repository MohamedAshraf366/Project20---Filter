import { useFilteredServices } from './hooks/useFilteredServices';
import FilterBar from './components/FilterBar';
import ServicesGrid from './components/ServicesGrid';
import type { Service } from './types/service.types';

function App() {
  const {
    filters,
    filteredServices,
    updateFilter,
    resetFilters,
    hasActiveFilters
  } = useFilteredServices();

  const handleServiceSelect = (service: Service) => {
    console.log('تم اختيار الخدمة:', service);
    // هنا يمكن إضافة منطق التنقل أو فتح مودال
    alert(`تم اختيار خدمة: ${service.title}`);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            خدماتنا
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            اختر الخدمة المناسبة لاحتياجاتك واستمتع بجودة عالية وأسعار تنافسية
          </p>
        </header>

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={updateFilter}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-gray-600">
            عرض <span className="font-bold text-blue-600">{filteredServices.length}</span> 
            {' '}خدمة من أصل {useFilteredServices().filteredServices.length === filteredServices.length ? 
              filteredServices.length : 
              `${filteredServices.length} (تمت التصفية)`}
          </p>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-sm text-red-600 hover:text-red-700 font-medium"
            >
              إلغاء جميع الفلاتر
            </button>
          )}
        </div>

        {/* Services Grid */}
        <ServicesGrid
          services={filteredServices}
          onReset={resetFilters}
          onServiceSelect={handleServiceSelect}
        />
      </div>
    </div>
  );
}

export default App;