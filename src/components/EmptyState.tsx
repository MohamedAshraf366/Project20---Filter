import React from 'react';

interface EmptyStateProps {
  onReset: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onReset }) => {
  return (
    <div className="text-center py-16 px-4">
      <div className="mb-6">
        <svg
          className="mx-auto h-48 w-48 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        لا توجد خدمات مطابقة
      </h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        لم نعثر على أي خدمات تطابق معايير البحث الحالية. 
        حاول تغيير خيارات التصفية أو إعادة تعيينها.
      </p>
      <button
        onClick={onReset}
        className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
      >
        🗑️ إعادة تعيين الفلاتر
      </button>
    </div>
  );
};

export default EmptyState;